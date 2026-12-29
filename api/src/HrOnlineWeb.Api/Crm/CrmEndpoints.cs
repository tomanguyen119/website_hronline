using System.Security.Claims;
using HrOnlineWeb.Api.Data;
using Dapper;
using Microsoft.Extensions.Options;

namespace HrOnlineWeb.Api.Crm;

/// <summary>Admin (ADMIN role only): CRM outbox list with filters, retry of FAILED items, and a connection check.</summary>
public static class CrmEndpoints
{
    public static readonly string[] Statuses = ["PENDING", "SENT", "FAILED", "SKIPPED"];
    private static readonly string[] Sources = [CrmOutbox.Lead, CrmOutbox.Partner, CrmOutbox.Certify];

    public static void MapCrmEndpoints(this WebApplication app)
    {
        var g = app.MapGroup("/api/admin/crm").RequireAuthorization(p => p.RequireRole("ADMIN"));
        g.MapGet("/outbox", ListAsync);
        g.MapPost("/outbox/{id:long}/retry", RetryAsync);
        g.MapPost("/ping", async (CrmOutboxWorker worker, CancellationToken ct) => Results.Ok(new { success = true, data = await worker.PingAsync(ct) }));
    }

    private static object Config(CrmOptions o) => new
    {
        enabled = o.Enabled, configured = o.Configured, active = o.Active, reason = o.InactiveReason,
        host = Uri.TryCreate(o.BaseUrl, UriKind.Absolute, out var u) ? u.Host : null,
    };

    private static async Task<IResult> ListAsync(Db db, IOptions<CrmOptions> options, string? status, string? source, string? endpoint, string? q, int page = 1, int pageSize = 25)
    {
        if (status is not null && !Statuses.Contains(status)) return Results.BadRequest(new { success = false, error = "invalid_status" });
        if (source is not null && !Sources.Contains(source)) return Results.BadRequest(new { success = false, error = "invalid_source" });
        if (endpoint is not null && !CrmMapper.Endpoints.Contains(endpoint)) return Results.BadRequest(new { success = false, error = "invalid_endpoint" });
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var like = string.IsNullOrWhiteSpace(q) ? null : "%" + q.Trim().Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]") + "%";
        var args = new { status, source, endpoint, like, skip = (page - 1) * pageSize, take = pageSize };
        const string where = """
            WHERE (@status IS NULL OR o.Status = @status) AND (@source IS NULL OR o.SourceKind = @source) AND (@endpoint IS NULL OR o.Endpoint = @endpoint)
              AND (@like IS NULL OR o.ExternalRef LIKE @like OR l.Code LIKE @like OR l.FullName LIKE @like OR o.CrmLeadCode LIKE @like)
            """;
        await using var c = await db.OpenAsync();
        var total = await c.ExecuteScalarAsync<int>($"SELECT COUNT(*) FROM web.CrmOutbox o LEFT JOIN web.Lead l ON l.Id = o.LeadId {where}", args);
        var items = await c.QueryAsync($"""
            SELECT o.Id AS id, o.SourceKind AS sourceKind, o.SourceId AS sourceId, o.LeadId AS leadId, l.Code AS leadCode, l.FullName AS fullName,
                   o.Endpoint AS endpoint, o.ExternalRef AS externalRef, o.Status AS status, o.Attempts AS attempts, o.NextAttemptAt AS nextAttemptAt,
                   o.LastHttpStatus AS lastHttpStatus, o.LastError AS lastError, o.CrmRequestId AS crmRequestId, o.CrmLeadCode AS crmLeadCode,
                   o.CreatedAt AS createdAt, o.UpdatedAt AS updatedAt, o.SentAt AS sentAt
            FROM web.CrmOutbox o LEFT JOIN web.Lead l ON l.Id = o.LeadId {where}
            ORDER BY o.Id DESC OFFSET @skip ROWS FETCH NEXT @take ROWS ONLY
            """, args);
        var counts = await c.QueryAsync("SELECT Status AS status, COUNT(*) AS count FROM web.CrmOutbox GROUP BY Status");
        return Results.Ok(new { success = true, data = new { total, page, pageSize, items, counts, config = Config(options.Value) } });
    }

    /// <summary>FAILED → PENDING, due now, attempt counter reset; the Idempotency-Key and payload stay the same.</summary>
    private static async Task<IResult> RetryAsync(long id, ClaimsPrincipal user, Db db, ILogger<CrmOutboxWorker> log)
    {
        await using var c = await db.OpenAsync();
        var n = await c.ExecuteAsync("""
            UPDATE web.CrmOutbox SET Status = 'PENDING', Attempts = 0, NextAttemptAt = SYSUTCDATETIME(), UpdatedAt = SYSUTCDATETIME()
            WHERE Id = @id AND Status = 'FAILED'
            """, new { id });
        if (n == 0)
        {
            var exists = await c.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.CrmOutbox WHERE Id = @id", new { id });
            return exists == 0 ? Results.NotFound(new { success = false, error = "not_found" }) : Results.Conflict(new { success = false, error = "not_failed" });
        }
        log.LogInformation("CRM item {Id} queued for retry by admin {Actor}", id, user.FindFirstValue(ClaimTypes.NameIdentifier));
        var row = await c.QuerySingleAsync("SELECT Id AS id, Status AS status, Attempts AS attempts, NextAttemptAt AS nextAttemptAt FROM web.CrmOutbox WHERE Id = @id", new { id });
        return Results.Ok(new { success = true, data = row });
    }
}
