using System.Data;
using Dapper;

namespace HrOnlineWeb.Api.Crm;

/// <summary>Queues CRM items in web.CrmOutbox, inside the caller's transaction (the same one that saves the lead).</summary>
public static class CrmOutbox
{
    public const string Lead = "LEAD", Partner = "PARTNER", Certify = "CERTIFY";

    /// <summary>
    /// Inserts one PENDING item with a fresh Idempotency-Key (kept for every retry). An item with neither phone nor e-mail
    /// cannot be accepted by the CRM and is stored as SKIPPED. Payload is serialised once, here, and sent byte-for-byte.
    /// </summary>
    public static Task EnqueueAsync(IDbConnection c, IDbTransaction tx, string sourceKind, string sourceId, long? leadId, CrmItem item)
    {
        var skipped = !item.HasContact;
        return c.ExecuteAsync("""
            INSERT INTO web.CrmOutbox (SourceKind, SourceId, LeadId, Endpoint, ExternalRef, PayloadJson, IdempotencyKey, Status, LastError)
            VALUES (@sourceKind, @sourceId, @leadId, @Endpoint, @ExternalRef, @json, @key, @status, @err)
            """, new
        {
            sourceKind, sourceId, leadId, item.Endpoint, item.ExternalRef, json = CrmMapper.Serialize(item.Payload), key = Guid.NewGuid(),
            status = skipped ? "SKIPPED" : "PENDING", err = skipped ? "Thiếu cả số điện thoại và email: CRM không nhận." : null,
        }, tx);
    }
}

public sealed record CrmDecision(string Status, TimeSpan? Delay, bool Permanent, bool StopBatch);

/// <summary>
/// Retry rules (guide §5–6): 2xx done; 429 retry after Retry-After; 408/5xx/network retry with backoff 1 m, 5 m, 15 m,
/// 1 h, then 6 h; FAILED after MaxAttempts. Any other 4xx (400/401/403/404/409/413/415/422) is permanent: FAILED, no retry.
/// </summary>
public static class CrmRetryPolicy
{
    private static readonly TimeSpan[] Schedule = [TimeSpan.FromMinutes(1), TimeSpan.FromMinutes(5), TimeSpan.FromMinutes(15), TimeSpan.FromHours(1), TimeSpan.FromHours(6)];

    /// <summary>Delay after the n-th failed attempt (n ≥ 1).</summary>
    public static TimeSpan Backoff(int attempts) => Schedule[Math.Clamp(attempts, 1, Schedule.Length) - 1];

    /// <param name="httpStatus">Null for a network error or timeout.</param>
    /// <param name="attempts">Attempts made, including this one.</param>
    public static CrmDecision Decide(int? httpStatus, TimeSpan? retryAfter, int attempts, int maxAttempts)
    {
        if (httpStatus is >= 200 and < 300) return new("SENT", null, false, false);
        var retryable = httpStatus is null or 408 or 429 or >= 500;
        if (!retryable) return new("FAILED", null, true, false);
        if (attempts >= maxAttempts) return new("FAILED", null, false, httpStatus == 429);
        if (httpStatus == 429)
        {
            var wait = retryAfter is { } ra && ra > TimeSpan.Zero ? ra : Backoff(attempts);
            return new("PENDING", wait < TimeSpan.FromSeconds(1) ? TimeSpan.FromSeconds(1) : wait, false, true);
        }
        return new("PENDING", Backoff(attempts), false, false);
    }
}
