using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using HrOnlineWeb.Api.Crm;
using HrOnlineWeb.Api.Data;
using HrOnlineWeb.Api.Email;
using HrOnlineWeb.Api.Leads;
using HrOnlineWeb.Api.Security;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Options;

namespace HrOnlineWeb.Api.Certify;

public sealed record StartRequest(string? Locale);
public sealed record SubmitRequest(string? Token, int?[]? Answers, string? FullName, string? Email, bool ConsentCertificate, bool ConsentMarketing, string? Website);
public sealed record RevokeRequest(string? Reason);

/// <summary>
/// Certification exams. Public: list exams, start an attempt (20 random questions, shuffled options, no answers), submit for
/// server-side grading, look up a certificate. Admin: list and revoke certificates. E-mail addresses are never returned and
/// are stored only as a keyed hash (attempt limits); the address itself goes only to the e-mail outbox and, with marketing
/// consent, to a lead.
/// </summary>
public static class CertifyEndpoints
{
    private sealed record Slot(string Id, int[] Order);
    private sealed record AttemptRow(Guid Id, string ExamKey, string Locale, string TokenHash, string QuestionsJson, DateTime ExpiresAt, DateTime? SubmittedAt);

    public static void MapCertifyEndpoints(this WebApplication app)
    {
        var g = app.MapGroup("/api/certify").DisableAntiforgery();
        g.MapGet("/exams", (CertifyBank bank) => Results.Ok(new
        {
            success = true,
            data = bank.Ordered.Select(b => new { key = b.Key, version = b.Version, title = b.Title, questions = b.QuestionsPerAttempt, minutes = b.Minutes, passPercent = b.PassPercent }),
        }));
        g.MapPost("/exams/{key}/start", StartAsync).RequireRateLimiting("certify-start");
        g.MapPost("/attempts/{id:guid}/submit", SubmitAsync).RequireRateLimiting("certify-submit");
        g.MapGet("/certificates/{code}", LookupAsync).RequireRateLimiting("certify-lookup");

        var admin = app.MapGroup("/api/admin/certificates").RequireAuthorization();
        admin.MapGet("", ListAsync);
        admin.MapPost("/{code}/revoke", RevokeAsync).RequireAuthorization(p => p.RequireRole("ADMIN"));
    }

    private static IResult Error(int status, string error) => Results.Json(new { success = false, error }, statusCode: status);

    private static async Task<IResult> StartAsync(string key, StartRequest? r, HttpContext http, CertifyBank bank, Db db, IpHasher ipHasher, CancellationToken ct)
    {
        if (!bank.Exams.TryGetValue(key, out var exam)) return Error(404, "exam_not_found");
        var locale = r?.Locale is "en" ? "en" : "vi";
        var ipHash = ipHasher.Hash(http.Connection.RemoteIpAddress?.ToString());
        await using var c = await db.OpenAsync(ct);
        if (ipHash is not null && await c.ExecuteScalarAsync<int>(
                "SELECT COUNT(*) FROM web.CertifyAttempt WHERE ExamKey = @key AND IpHash = @ipHash AND StartedAt > DATEADD(HOUR, -24, SYSUTCDATETIME())",
                new { key, ipHash }) >= CertifyRules.MaxAttemptsPerIpPerDay)
            return Error(429, "attempt_limit");

        var picked = exam.Questions.ToList();
        CertifyRules.Shuffle(picked);
        picked = picked.Take(exam.QuestionsPerAttempt).ToList();
        var slots = picked.Select(q => { var o = new List<int> { 0, 1, 2, 3 }; CertifyRules.Shuffle(o); return new Slot(q.Id, o.ToArray()); }).ToList();
        var token = CertifyRules.NewToken();
        var id = Guid.NewGuid();
        var now = DateTime.UtcNow;
        now = now.AddTicks(-(now.Ticks % TimeSpan.TicksPerSecond));
        var expires = now.AddMinutes(exam.Minutes);
        await c.ExecuteAsync("""
            INSERT INTO web.CertifyAttempt (Id, ExamKey, BankVersion, Locale, TokenHash, QuestionsJson, IpHash, StartedAt, ExpiresAt)
            VALUES (@id, @key, @Version, @locale, @tokenHash, @json, @ipHash, @now, @expires)
            """, new { id, key, exam.Version, locale, tokenHash = CertifyRules.TokenHash(token), json = JsonSerializer.Serialize(slots), ipHash, now, expires });
        var byId = exam.Questions.ToDictionary(q => q.Id);
        return Results.Ok(new
        {
            success = true,
            data = new
            {
                attemptId = id, token, expiresAt = DateTime.SpecifyKind(expires, DateTimeKind.Utc), minutes = exam.Minutes, passPercent = exam.PassPercent,
                exam = new { key, title = exam.Title.For(locale), version = exam.Version },
                questions = slots.Select(s => { var t = byId[s.Id].For(locale); return new { id = s.Id, q = t.Q, options = s.Order.Select(i => t.Options[i]) }; }),
            },
        });
    }

    private static async Task<IResult> SubmitAsync(Guid id, SubmitRequest? r, HttpContext http, CertifyBank bank, Db db, EmailHasher emailHasher, IpHasher ipHasher,
        IOptions<EmailOptions> emailOptions, IOptions<CrmOptions> crmOptions, IConfiguration cfg, ILogger<CertifyBank> log, CancellationToken ct)
    {
        if (r is null) return Results.BadRequest(new { success = false, errors = new { form = "invalid" } });
        if (!string.IsNullOrEmpty(r.Website)) { log.LogInformation("Certify submit rejected by honeypot"); return Results.BadRequest(new { success = false, errors = new { form = "rejected" } }); }
        var errors = new Dictionary<string, string>();
        var fullName = LeadRules.Clean(r.FullName, 200);
        if (fullName is null) errors["fullName"] = "required"; else if (fullName.Length > 120) errors["fullName"] = "too_long";
        var email = LeadRules.Clean(r.Email, 250)?.ToLowerInvariant();
        if (email is null) errors["email"] = "required"; else if (email.Length > 200 || !LeadRules.EmailRx().IsMatch(email)) errors["email"] = "invalid";
        if (string.IsNullOrEmpty(r.Token) || r.Token.Length > 100) errors["token"] = "required";
        if (errors.Count > 0) return Results.BadRequest(new { success = false, errors });

        await using var c = await db.OpenAsync(ct);
        var a = await c.QuerySingleOrDefaultAsync<AttemptRow>("SELECT Id, ExamKey, Locale, TokenHash, QuestionsJson, ExpiresAt, SubmittedAt FROM web.CertifyAttempt WHERE Id = @id", new { id });
        if (a is null) return Error(404, "attempt_not_found");
        if (!CryptographicOperations.FixedTimeEquals(Encoding.ASCII.GetBytes(CertifyRules.TokenHash(r.Token!)), Encoding.ASCII.GetBytes(a.TokenHash))) return Error(403, "invalid_token");
        if (a.SubmittedAt is not null) return Error(409, "already_submitted");
        if (DateTime.UtcNow > DateTime.SpecifyKind(a.ExpiresAt, DateTimeKind.Utc).AddSeconds(CertifyRules.GraceSeconds)) return Error(410, "expired");
        if (!bank.Exams.TryGetValue(a.ExamKey, out var exam)) return Error(404, "exam_not_found");
        var slots = JsonSerializer.Deserialize<List<Slot>>(a.QuestionsJson)!;
        if (r.Answers is null || r.Answers.Length != slots.Count || r.Answers.Any(x => x is < 0 or > 3)) return Results.BadRequest(new { success = false, errors = new { answers = "invalid" } });

        var emailHash = emailHasher.Hash(email!);
        if (await c.ExecuteScalarAsync<int>(
                "SELECT COUNT(*) FROM web.CertifyAttempt WHERE ExamKey = @ExamKey AND EmailHash = @emailHash AND SubmittedAt > DATEADD(HOUR, -24, SYSUTCDATETIME())",
                new { a.ExamKey, emailHash }) >= CertifyRules.MaxAttemptsPerEmailPerDay)
            return Error(429, "attempt_limit");

        // Grade: the browser answers with the displayed option index; Order[displayed] is the index in the bank.
        var byId = exam.Questions.ToDictionary(q => q.Id);
        var locale = a.Locale;
        var review = new List<object>();
        var score = 0;
        for (var i = 0; i < slots.Count; i++)
        {
            var s = slots[i];
            var q = byId.TryGetValue(s.Id, out var found) ? found : null;
            if (q is null) continue; // question removed from the bank since the attempt started: not counted
            var correct = Array.IndexOf(s.Order, q.Answer);
            var chosen = r.Answers[i];
            if (chosen == correct) score++;
            var t = q.For(locale);
            review.Add(new { id = s.Id, chosen, correct, explain = t.Explain, @ref = t.Ref });
        }
        var total = review.Count;
        var percent = total == 0 ? 0 : score * 100 / total;
        var band = CertifyRules.Band(percent);
        var passed = band is not null;

        await using var tx = c.BeginTransaction();
        var updated = await c.ExecuteAsync("""
            UPDATE web.CertifyAttempt SET SubmittedAt = SYSUTCDATETIME(), EmailHash = @emailHash, Score = @score, Total = @total, [Percent] = @percent, Passed = @passed, Band = @band
            WHERE Id = @id AND SubmittedAt IS NULL
            """, new { id, emailHash, score, total, percent, passed, band }, tx);
        if (updated == 0) { await tx.RollbackAsync(ct); return Error(409, "already_submitted"); }

        long? leadId = null;
        if (r.ConsentMarketing)
        {
            var seq = await c.ExecuteScalarAsync<int>("SELECT NEXT VALUE FOR web.LeadCodeSeq", transaction: tx);
            var now = DateTime.UtcNow;
            leadId = await c.ExecuteScalarAsync<long>("""
                INSERT INTO web.Lead (Code, Type, FullName, Email, Locale, SourcePage, ConsentVersion, ConsentAt, IpHash, UserAgent, CreatedAt, UpdatedAt, LeadSource, Resource)
                OUTPUT INSERTED.Id
                VALUES (@code, 'RESOURCE', @fullName, @email, @locale, @sourcePage, @consent, @now, @ipHash, @ua, @now, @now, 'CERTIFY', @resource)
                """, new
            {
                code = $"LD-{now:yyyy}-{seq:D6}", fullName, email, locale, sourcePage = locale == "en" ? "/en/hr-quizzes" : "/trac-nghiem-nhan-su", consent = CertifyRules.ConsentVersion, now,
                ipHash = ipHasher.Hash(http.Connection.RemoteIpAddress?.ToString()), ua = LeadRules.Clean(http.Request.Headers.UserAgent.ToString(), 300), resource = $"certify-{a.ExamKey}",
            }, tx);
            await c.ExecuteAsync("INSERT INTO web.LeadActivity (LeadId, Type, ToStatus, Note) VALUES (@leadId, 'CREATED', 'NEW', @note)",
                new { leadId, note = $"CERTIFY · {a.ExamKey} · {percent}%" }, tx);
            // CRM only with the optional marketing checkbox ticked (this branch); externalRef certify-<attempt id>.
            var crm = CrmMapper.FromCertify(new CrmCertifyInput(a.Id, a.ExamKey, exam.Title.For(locale), fullName!, email!, locale, percent, passed, r.ConsentMarketing,
                locale == "en" ? "/en/hr-quizzes" : "/trac-nghiem-nhan-su", now), crmOptions.Value.SiteUrl);
            if (crm is not null) await CrmOutbox.EnqueueAsync(c, tx, CrmOutbox.Certify, a.Id.ToString("D"), leadId, crm);
        }

        object? certificate = null;
        if (passed && r.ConsentCertificate)
        {
            string code = "";
            for (var tries = 0; ; tries++)
            {
                code = CertifyRules.NewCode(DateTime.UtcNow);
                try
                {
                    await c.ExecuteAsync("""
                        INSERT INTO web.Certificate (Code, AttemptId, ExamKey, BankVersion, FullName, Locale, Score, Total, [Percent], Band, EmailHash, LeadId)
                        SELECT @code, Id, ExamKey, BankVersion, @fullName, Locale, @score, @total, @percent, @band, @emailHash, @leadId FROM web.CertifyAttempt WHERE Id = @id
                        """, new { code, id, fullName, score, total, percent, band, emailHash, leadId }, tx);
                    break;
                }
                catch (SqlException e) when (e.Number is 2627 or 2601 && tries < 5) { /* code collision: try another */ }
            }
            var o = emailOptions.Value;
            if (o.Enabled && await c.ExecuteScalarAsync<int>(
                    "SELECT COUNT(*) FROM web.EmailOutbox WHERE ToAddress = @email AND Kind = 'CERTIFICATE' AND CreatedAt > DATEADD(HOUR, -24, SYSUTCDATETIME())",
                    new { email }, tx) < o.CustomerPerAddressPerDay)
            {
                var site = (cfg["Certify:SiteUrl"] is { Length: > 0 } u ? u : "https://hronline.vn").TrimEnd('/');
                var mail = CertifyEmail.Build(locale, fullName!, exam.Title.For(locale), score, total, percent, band!, code,
                    site + CertifyRules.CertificatePath(code, locale), site + CertifyRules.VerifyPath(code, locale));
                await c.ExecuteAsync("INSERT INTO web.EmailOutbox (LeadId, Kind, ToAddress, Subject, BodyHtml) VALUES (@leadId, 'CERTIFICATE', @email, @Subject, @Html)",
                    new { leadId, email, mail.Subject, mail.Html }, tx);
            }
            certificate = new { code, verifyPath = CertifyRules.VerifyPath(code, locale), certificatePath = CertifyRules.CertificatePath(code, locale) };
            log.LogInformation("Certificate {Code} issued for {Exam} ({Percent}%)", code, a.ExamKey, percent);
        }
        await tx.CommitAsync(ct);
        return Results.Ok(new { success = true, data = new { score, total, percent, passed, band, passPercent = exam.PassPercent, review = Array.Empty<object>(), certificate } });
    }

    private sealed record CertRow(string Code, string ExamKey, string FullName, string Locale, int Score, int Total, int Percent, string Band, string Status, DateTime IssuedAt, DateTime? RevokedAt);

    private static async Task<IResult> LookupAsync(string code, CertifyBank bank, Db db, CancellationToken ct)
    {
        var norm = CertifyRules.NormaliseCode(code);
        if (norm is null) return Error(404, "not_found");
        await using var c = await db.OpenAsync(ct);
        var x = await c.QuerySingleOrDefaultAsync<CertRow>(
            "SELECT Code, ExamKey, FullName, Locale, Score, Total, [Percent] AS [Percent], Band, Status, IssuedAt, RevokedAt FROM web.Certificate WHERE Code = @norm", new { norm });
        if (x is null) return Error(404, "not_found");
        var title = bank.Exams.TryGetValue(x.ExamKey, out var b) ? b.Title : new LocalText(x.ExamKey, x.ExamKey);
        return Results.Ok(new
        {
            success = true,
            data = new
            {
                code = x.Code, fullName = x.FullName, exam = new { key = x.ExamKey, title }, score = x.Score, total = x.Total, percent = x.Percent, band = x.Band,
                issuedAt = DateTime.SpecifyKind(x.IssuedAt, DateTimeKind.Utc), status = x.Status == "VALID" ? "valid" : "revoked",
                revokedAt = x.RevokedAt is null ? (DateTime?)null : DateTime.SpecifyKind(x.RevokedAt.Value, DateTimeKind.Utc),
                locale = x.Locale, issuer = CertifyRules.Issuer,
                verifyPath = new { vi = CertifyRules.VerifyPath(x.Code, "vi"), en = CertifyRules.VerifyPath(x.Code, "en") },
            },
        });
    }

    private static async Task<IResult> ListAsync(Db db, string? q, string? status, string? exam, int page = 1, int pageSize = 25)
    {
        if (status is not null && status is not ("VALID" or "REVOKED")) return Error(400, "invalid_status");
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        var like = string.IsNullOrWhiteSpace(q) ? null : "%" + q.Trim().Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]") + "%";
        var args = new { like, status, exam, skip = (page - 1) * pageSize, take = pageSize };
        const string where = "WHERE (@status IS NULL OR c.Status = @status) AND (@exam IS NULL OR c.ExamKey = @exam) AND (@like IS NULL OR c.Code LIKE @like OR c.FullName LIKE @like)";
        await using var c = await db.OpenAsync();
        var total = await c.ExecuteScalarAsync<int>($"SELECT COUNT(*) FROM web.Certificate c {where}", args);
        var items = await c.QueryAsync($"""
            SELECT c.Code AS code, c.FullName AS fullName, c.ExamKey AS examKey, c.Score AS score, c.Total AS total, c.[Percent] AS [percent], c.Band AS band, c.Locale AS locale,
                   c.Status AS status, c.IssuedAt AS issuedAt, c.RevokedAt AS revokedAt, c.RevokedReason AS revokedReason, u.DisplayName AS revokedBy, CAST(CASE WHEN c.LeadId IS NULL THEN 0 ELSE 1 END AS bit) AS hasLead
            FROM web.Certificate c LEFT JOIN web.AdminUser u ON u.Id = c.RevokedById {where}
            ORDER BY c.IssuedAt DESC, c.Id DESC OFFSET @skip ROWS FETCH NEXT @take ROWS ONLY
            """, args);
        return Results.Ok(new { success = true, data = new { total, page, pageSize, items } });
    }

    private static async Task<IResult> RevokeAsync(string code, RevokeRequest? r, ClaimsPrincipal user, Db db, ILogger<CertifyBank> log)
    {
        var norm = CertifyRules.NormaliseCode(code);
        if (norm is null) return Error(404, "not_found");
        var reason = LeadRules.Clean(r?.Reason, 400);
        if (reason is null || reason.Length < 3) return Results.BadRequest(new { success = false, errors = new { reason = "required" } });
        if (reason.Length > 300) return Results.BadRequest(new { success = false, errors = new { reason = "too_long" } });
        var actor = int.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
        await using var c = await db.OpenAsync();
        var n = await c.ExecuteAsync("UPDATE web.Certificate SET Status = 'REVOKED', RevokedAt = SYSUTCDATETIME(), RevokedReason = @reason, RevokedById = @actor WHERE Code = @norm AND Status = 'VALID'",
            new { norm, reason, actor });
        if (n == 0)
        {
            var exists = await c.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.Certificate WHERE Code = @norm", new { norm });
            return exists == 0 ? Error(404, "not_found") : Error(409, "already_revoked");
        }
        log.LogInformation("Certificate {Code} revoked by admin {Actor}", norm, actor);
        return Results.Ok(new { success = true, data = new { code = norm, status = "REVOKED" } });
    }
}
