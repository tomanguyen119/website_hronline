using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json;
using HrOnlineWeb.Api.Data;
using Dapper;
using Microsoft.Extensions.Options;

namespace HrOnlineWeb.Api.Crm;

/// <summary>
/// Pushes queued items from web.CrmOutbox to the xFlow CRM integration API, modelled on EmailOutboxWorker. Items are
/// claimed with a lease (NextAttemptAt moved forward) so two instances never send the same item at once; a crash leaves the
/// item to be retried later with the same Idempotency-Key, which the CRM answers with an idempotent replay.
/// When the integration is disabled or not configured nothing is sent and items stay PENDING.
/// </summary>
public sealed class CrmOutboxWorker(Db db, IOptions<CrmOptions> options, IHttpClientFactory httpFactory, ILogger<CrmOutboxWorker> log) : BackgroundService
{
    public const string HttpClientName = "xflow-crm";
    private const int LeaseSeconds = 300;
    private sealed record Row(long Id, string Endpoint, string PayloadJson, Guid IdempotencyKey, int Attempts);

    private readonly Queue<DateTime> _recent = new(); // send times in the last minute (rate limit)
    private readonly object _gate = new();
    private int _inactiveLogged;

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var o = options.Value;
        if (!o.Active) { LogInactiveOnce(o); return; }
        log.LogInformation("xFlow CRM sync enabled ({Host}); polling every {Seconds}s.", new Uri(o.BaseUrl!).Host, o.PollSeconds);
        while (!ct.IsCancellationRequested)
        {
            try { await Task.Delay(TimeSpan.FromSeconds(Math.Max(1, o.PollSeconds)), ct); } catch (OperationCanceledException) { break; }
            try { while (await ProcessBatchAsync(ct) > 0 && !ct.IsCancellationRequested) { } }
            catch (Exception ex) when (ex is not OperationCanceledException) { log.LogError(ex, "CRM outbox batch failed"); }
        }
    }

    private void LogInactiveOnce(CrmOptions o)
    {
        if (Interlocked.Exchange(ref _inactiveLogged, 1) == 0)
            log.LogWarning("xFlow CRM sync is off ({Reason}): leads are saved and queued as PENDING, nothing is sent. Set XFLOW_CRM_ENABLED, XFLOW_CRM_BASE_URL, XFLOW_CRM_API_KEY and XFLOW_CRM_HMAC_SECRET.", o.InactiveReason);
    }

    private XFlowCrmClient Client(CrmOptions o)
    {
        var http = httpFactory.CreateClient(HttpClientName);
        http.BaseAddress = new Uri(o.BaseUrl!.TrimEnd('/') + "/");
        http.Timeout = TimeSpan.FromSeconds(Math.Max(1, o.TimeoutSeconds));
        return new XFlowCrmClient(http, new XFlowCrmOptions { ApiKey = o.ApiKey!, HmacSecret = o.HmacSecret!, MaxRetries = 0 });
    }

    /// <summary>Requests still allowed in the current minute.</summary>
    private int Budget(CrmOptions o)
    {
        lock (_gate)
        {
            var cutoff = DateTime.UtcNow.AddMinutes(-1);
            while (_recent.Count > 0 && _recent.Peek() < cutoff) _recent.Dequeue();
            return Math.Max(0, o.MaxPerMinute - _recent.Count);
        }
    }
    private void Count() { lock (_gate) _recent.Enqueue(DateTime.UtcNow); }

    /// <summary>Sends the due items (at most BatchSize, within the per-minute limit). Returns how many were attempted.</summary>
    public async Task<int> ProcessBatchAsync(CancellationToken ct = default)
    {
        var o = options.Value;
        if (!o.Active) { LogInactiveOnce(o); return 0; }
        var take = Math.Min(Math.Max(1, o.BatchSize), Budget(o));
        if (take == 0) return 0;
        await using var c = await db.OpenAsync(ct);
        var rows = (await c.QueryAsync<Row>("""
            SET TRANSACTION ISOLATION LEVEL READ COMMITTED; -- READPAST requires it; pooled sessions may carry another level
            WITH due AS (
              SELECT TOP (@take) Id, Endpoint, PayloadJson, IdempotencyKey, Attempts, NextAttemptAt, UpdatedAt FROM web.CrmOutbox WITH (READPAST, UPDLOCK, ROWLOCK)
              WHERE Status = 'PENDING' AND NextAttemptAt <= DATEADD(SECOND, 1, SYSUTCDATETIME()) ORDER BY NextAttemptAt, Id)
            UPDATE due SET NextAttemptAt = DATEADD(SECOND, @lease, SYSUTCDATETIME()), UpdatedAt = SYSUTCDATETIME()
            OUTPUT INSERTED.Id, INSERTED.Endpoint, INSERTED.PayloadJson, INSERTED.IdempotencyKey, INSERTED.Attempts
            """, new { take, lease = LeaseSeconds })).OrderBy(r => r.Id).ToList();
        if (rows.Count == 0) return 0;

        var client = Client(o);
        for (var i = 0; i < rows.Count; i++)
        {
            var r = rows[i];
            int? status = null; string? body = null; TimeSpan? retryAfter = null; string? error = null;
            try
            {
                Count();
                var res = await client.SendOnceAsync(HttpMethod.Post, $"/api/integration/v1/{r.Endpoint}", Encoding.UTF8.GetBytes(r.PayloadJson), r.IdempotencyKey.ToString("D"), ct);
                status = (int)res.Status; body = res.Body; retryAfter = res.RetryAfter;
                if (status is < 200 or >= 300) error = DescribeHttpError(status.Value, body);
            }
            catch (Exception ex) when (ex is HttpRequestException || (ex is TaskCanceledException && !ct.IsCancellationRequested))
            {
                error = ex is TaskCanceledException ? $"Timeout sau {o.TimeoutSeconds}s" : $"Lỗi mạng: {ex.Message}";
            }

            var attempts = r.Attempts + 1;
            var d = CrmRetryPolicy.Decide(status, retryAfter, attempts, o.MaxAttempts);
            if (d.Status == "SENT")
            {
                var (requestId, leadCode) = ParseAccepted(body);
                await c.ExecuteAsync("""
                    UPDATE web.CrmOutbox SET Status = 'SENT', Attempts = @attempts, LastHttpStatus = @httpStatus, LastError = NULL, CrmRequestId = @requestId,
                      CrmLeadCode = @leadCode, SentAt = SYSUTCDATETIME(), UpdatedAt = SYSUTCDATETIME() WHERE Id = @Id
                    """, new { r.Id, attempts, httpStatus = status, requestId, leadCode });
                log.LogInformation("CRM item {Id} sent to {Endpoint} (HTTP {Status}, CRM request {RequestId})", r.Id, r.Endpoint, status, requestId);
            }
            else
            {
                var err = Sanitize(error ?? "Lỗi không xác định", o);
                await c.ExecuteAsync("""
                    UPDATE web.CrmOutbox SET Status = @newStatus, Attempts = @attempts, LastHttpStatus = @httpStatus, LastError = @err,
                      NextAttemptAt = CASE WHEN @delay IS NULL THEN SYSUTCDATETIME() ELSE DATEADD(SECOND, @delay, SYSUTCDATETIME()) END, UpdatedAt = SYSUTCDATETIME()
                    WHERE Id = @Id
                    """, new { r.Id, newStatus = d.Status, attempts, httpStatus = status, err, delay = d.Delay is { } t ? (int?)Math.Ceiling(t.TotalSeconds) : null });
                if (d.Status == "FAILED")
                    log.LogError("CRM item {Id} FAILED after {Attempts} attempt(s){Kind}: {Error}", r.Id, attempts, d.Permanent ? " (permanent)" : "", err);
                else
                    log.LogWarning("CRM item {Id} attempt {Attempts} failed, retry in {Delay}: {Error}", r.Id, attempts, d.Delay, err);
            }
            if (d.StopBatch)
            {
                // Rate limited: put the rest of this batch back without counting an attempt.
                var rest = rows.Skip(i + 1).Select(x => x.Id).ToArray();
                if (rest.Length > 0)
                    await c.ExecuteAsync("UPDATE web.CrmOutbox SET NextAttemptAt = DATEADD(SECOND, @delay, SYSUTCDATETIME()), UpdatedAt = SYSUTCDATETIME() WHERE Id IN @rest AND Status = 'PENDING'",
                        new { rest, delay = (int)Math.Ceiling((d.Delay ?? TimeSpan.FromMinutes(1)).TotalSeconds) });
                return i + 1;
            }
        }
        return rows.Count;
    }

    /// <summary>GET /api/integration/v1/ping: checks key, signature and clock. Never returns or logs the key.</summary>
    public async Task<object> PingAsync(CancellationToken ct = default)
    {
        var o = options.Value;
        if (!o.Configured) return new { ok = false, enabled = o.Enabled, configured = false, error = "XFLOW_CRM_BASE_URL / XFLOW_CRM_API_KEY / XFLOW_CRM_HMAC_SECRET chưa được cấu hình." };
        var sw = Stopwatch.StartNew();
        try
        {
            Count();
            var res = await Client(o).SendOnceAsync(HttpMethod.Get, "/api/integration/v1/ping", null, null, ct);
            var ok = (int)res.Status is >= 200 and < 300;
            JsonElement? response = null;
            if (ok) try { response = JsonSerializer.Deserialize<JsonElement>(res.Body); } catch (JsonException) { }
            return new
            {
                ok, enabled = o.Enabled, configured = true, httpStatus = (int)res.Status, latencyMs = sw.ElapsedMilliseconds, response,
                error = ok ? null : Sanitize(DescribeHttpError((int)res.Status, res.Body), o),
            };
        }
        catch (Exception ex) when (ex is HttpRequestException || (ex is TaskCanceledException && !ct.IsCancellationRequested))
        {
            return new { ok = false, enabled = o.Enabled, configured = true, latencyMs = sw.ElapsedMilliseconds, error = Sanitize(ex is TaskCanceledException ? "Timeout" : "Lỗi mạng: " + ex.Message, o) };
        }
    }

    private static (long? RequestId, string? LeadCode) ParseAccepted(string? body)
    {
        try
        {
            using var doc = JsonDocument.Parse(body ?? "");
            var root = doc.RootElement;
            long? id = root.TryGetProperty("requestId", out var x) && x.ValueKind == JsonValueKind.Number && x.TryGetInt64(out var n) ? n : null;
            var code = root.TryGetProperty("leadCode", out var y) && y.ValueKind == JsonValueKind.String ? y.GetString() : null;
            return (id, code is { Length: > 50 } ? code[..50] : code);
        }
        catch (JsonException) { return (null, null); }
    }

    /// <summary>"HTTP 400 validation_failed: title · phone: …" from an RFC 7807 body, or the start of the raw body.</summary>
    public static string DescribeHttpError(int status, string? body)
    {
        var sb = new StringBuilder($"HTTP {status}");
        try
        {
            using var doc = JsonDocument.Parse(body ?? "");
            var root = doc.RootElement;
            if (root.ValueKind == JsonValueKind.Object)
            {
                if (root.TryGetProperty("code", out var code) && code.ValueKind == JsonValueKind.String) sb.Append(' ').Append(code.GetString());
                if (root.TryGetProperty("title", out var title) && title.ValueKind == JsonValueKind.String) sb.Append(": ").Append(title.GetString());
                if (root.TryGetProperty("errors", out var errs) && errs.ValueKind == JsonValueKind.Object)
                    foreach (var e in errs.EnumerateObject())
                        sb.Append(" · ").Append(e.Name).Append(": ").Append(e.Value.ValueKind == JsonValueKind.Array ? string.Join(" ", e.Value.EnumerateArray().Select(v => v.ToString())) : e.Value.ToString());
                return sb.ToString();
            }
        }
        catch (JsonException) { }
        if (!string.IsNullOrWhiteSpace(body)) sb.Append(": ").Append(body.Length > 300 ? body[..300] : body);
        return sb.ToString();
    }

    /// <summary>Removes the key and secret should they ever be echoed, and caps the length for LastError.</summary>
    public static string Sanitize(string s, CrmOptions o)
    {
        foreach (var secret in new[] { o.ApiKey, o.HmacSecret })
            if (!string.IsNullOrEmpty(secret)) s = s.Replace(secret, "***", StringComparison.Ordinal);
        return s.Length > 1000 ? s[..1000] : s;
    }
}
