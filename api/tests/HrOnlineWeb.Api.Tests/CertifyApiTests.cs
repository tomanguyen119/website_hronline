using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using HrOnlineWeb.Api.Certify;
using Dapper;
using Microsoft.Extensions.DependencyInjection;

namespace HrOnlineWeb.Api.Tests;

[Collection("api")]
public sealed class CertifyApiTests(ApiFactory f)
{
    private static async Task<JsonElement> Json(HttpResponseMessage r) => (await r.Content.ReadFromJsonAsync<JsonElement>())!;

    private sealed record Started(Guid Id, string Token, JsonElement Questions);

    private async Task<Started> Start(HttpClient c, string exam = "pit", string locale = "vi")
    {
        var res = await c.PostAsJsonAsync($"/api/certify/exams/{exam}/start", new { locale });
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var d = (await Json(res)).GetProperty("data");
        return new Started(d.GetProperty("attemptId").GetGuid(), d.GetProperty("token").GetString()!, d.GetProperty("questions"));
    }

    /// <summary>Correct displayed index for each question of an attempt, read from the server's bank and the stored option order.</summary>
    private async Task<int[]> CorrectAnswers(Guid id)
    {
        await using var c = f.Sql();
        var row = await c.QuerySingleAsync("SELECT ExamKey, QuestionsJson FROM web.CertifyAttempt WHERE Id = @id", new { id });
        var bank = f.Services.GetRequiredService<CertifyBank>().Exams[(string)row.ExamKey].Questions.ToDictionary(q => q.Id);
        return JsonDocument.Parse((string)row.QuestionsJson).RootElement.EnumerateArray()
            .Select(s => Array.IndexOf(s.GetProperty("Order").EnumerateArray().Select(x => x.GetInt32()).ToArray(), bank[s.GetProperty("Id").GetString()!].Answer)).ToArray();
    }

    private static object Submit(Started s, int?[] answers, string email, bool cert = true, bool marketing = false, string website = "", string name = "Nguyễn Kiểm Thử") =>
        new { token = s.Token, answers, fullName = name, email, consentCertificate = cert, consentMarketing = marketing, website };

    private static string NewEmail() => $"cert.{Guid.NewGuid():N}@example.test";

    [Fact]
    public async Task Exams_are_listed_with_five_banks_of_at_least_forty_questions()
    {
        var res = await f.Https().GetAsync("/api/certify/exams");
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var keys = (await Json(res)).GetProperty("data").EnumerateArray().Select(e => e.GetProperty("key").GetString()).ToList();
        Assert.Equal(["labour-law", "insurance", "pit", "cb", "recruitment"], keys);
        Assert.All(f.Services.GetRequiredService<CertifyBank>().Exams.Values, b => Assert.True(b.Questions.Length >= 40, b.Key));
    }

    [Fact]
    public async Task Start_returns_twenty_questions_without_answers()
    {
        var res = await f.Https().PostAsJsonAsync("/api/certify/exams/labour-law/start", new { locale = "en" });
        var raw = await res.Content.ReadAsStringAsync();
        var d = JsonDocument.Parse(raw).RootElement.GetProperty("data");
        Assert.Equal(20, d.GetProperty("questions").GetArrayLength());
        Assert.All(d.GetProperty("questions").EnumerateArray(), q => Assert.Equal(4, q.GetProperty("options").GetArrayLength()));
        Assert.DoesNotContain("\"answer\"", raw);
        Assert.DoesNotContain("explain", raw);
        Assert.Equal(20, d.GetProperty("questions").EnumerateArray().Select(q => q.GetProperty("id").GetString()).Distinct().Count());
        Assert.True(d.GetProperty("expiresAt").GetDateTime().ToUniversalTime() > DateTime.UtcNow.AddMinutes(29));
        Assert.Equal(HttpStatusCode.NotFound, (await f.Https().PostAsJsonAsync("/api/certify/exams/nope/start", new { locale = "vi" })).StatusCode);
        await using var sql = f.Sql();
        await sql.ExecuteAsync("DELETE FROM web.CertifyAttempt WHERE Id = @id", new { id = d.GetProperty("attemptId").GetGuid() });
    }

    [Fact]
    public async Task Passing_attempt_issues_a_verifiable_certificate_and_queues_the_email()
    {
        var c = f.Https();
        var s = await Start(c);
        var answers = (await CorrectAnswers(s.Id)).Select(x => (int?)x).ToArray();
        var email = NewEmail();
        var res = await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, email.ToUpperInvariant()));
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var raw = await res.Content.ReadAsStringAsync();
        Assert.DoesNotContain(email, raw, StringComparison.OrdinalIgnoreCase);
        var d = JsonDocument.Parse(raw).RootElement.GetProperty("data");
        Assert.Equal(20, d.GetProperty("score").GetInt32());
        Assert.Equal("xuat-sac", d.GetProperty("band").GetString());
        Assert.Equal(20, d.GetProperty("review").GetArrayLength());
        var code = d.GetProperty("certificate").GetProperty("code").GetString()!;
        Assert.Matches(@"^HRO-\d{4}-[0-9A-HJKMNP-TV-Z]{8}$", code);
        Assert.Equal($"/xac-thuc-chung-nhan?ma={code}", d.GetProperty("certificate").GetProperty("verifyPath").GetString());

        // Lookup is case-insensitive and tolerant of O/0 and I/L/1 confusion; it never exposes the e-mail.
        var typed = code[..4].ToLowerInvariant() + code[4..].ToLowerInvariant().Replace("0", "o").Replace("1", "l");
        var look = await c.GetAsync($"/api/certify/certificates/{typed}");
        Assert.Equal(HttpStatusCode.OK, look.StatusCode);
        var lraw = await look.Content.ReadAsStringAsync();
        Assert.DoesNotContain("@", lraw);
        var l = JsonDocument.Parse(lraw).RootElement.GetProperty("data");
        Assert.Equal(code, l.GetProperty("code").GetString());
        Assert.Equal("valid", l.GetProperty("status").GetString());
        Assert.Equal("Nguyễn Kiểm Thử", l.GetProperty("fullName").GetString());
        Assert.Equal("Hệ thống đánh giá HROnline", l.GetProperty("issuer").GetProperty("vi").GetString());
        Assert.Equal("HROnline Assessment System", l.GetProperty("issuer").GetProperty("en").GetString());

        await using var sql = f.Sql();
        var row = await sql.QuerySingleAsync("SELECT EmailHash, LeadId FROM web.Certificate WHERE Code = @code", new { code });
        Assert.Equal(64, ((string)row.EmailHash).Length);
        Assert.Null(row.LeadId); // no marketing consent → no lead
        var mail = await sql.QuerySingleAsync("SELECT Kind, Subject, BodyHtml FROM web.EmailOutbox WHERE ToAddress = @email", new { email });
        Assert.Equal("CERTIFICATE", (string)mail.Kind);
        Assert.Contains(code, (string)mail.BodyHtml);
        Assert.Contains("Hệ thống đánh giá HROnline", (string)mail.BodyHtml);
        Assert.Contains("không phải văn bằng", (string)mail.BodyHtml);

        Assert.Equal(HttpStatusCode.Conflict, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, email))).StatusCode);
    }

    [Fact]
    public async Task Failing_attempt_gets_a_review_but_no_certificate()
    {
        var c = f.Https();
        var s = await Start(c, "insurance");
        var correct = await CorrectAnswers(s.Id);
        var answers = correct.Select((x, i) => (int?)(i < 5 ? (x + 1) % 4 : x)).ToArray(); // 15/20 = 75%
        var d = (await Json(await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail())))).GetProperty("data");
        Assert.Equal(75, d.GetProperty("percent").GetInt32());
        Assert.False(d.GetProperty("passed").GetBoolean());
        Assert.Equal(JsonValueKind.Null, d.GetProperty("certificate").ValueKind);
        var first = d.GetProperty("review")[0];
        Assert.Equal(correct[0], first.GetProperty("correct").GetInt32());
        Assert.False(string.IsNullOrEmpty(first.GetProperty("explain").GetString()));
        Assert.False(string.IsNullOrEmpty(first.GetProperty("ref").GetString()));
    }

    [Fact]
    public async Task Eighty_percent_passes_as_vung_vang_and_marketing_consent_creates_a_certify_lead()
    {
        var c = f.Https();
        var s = await Start(c, "cb", "en");
        var correct = await CorrectAnswers(s.Id);
        var answers = correct.Select((x, i) => (int?)(i < 4 ? (x + 1) % 4 : x)).ToArray(); // 16/20 = 80%
        var d = (await Json(await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail(), marketing: true)))).GetProperty("data");
        Assert.Equal("vung-vang", d.GetProperty("band").GetString());
        var code = d.GetProperty("certificate").GetProperty("code").GetString()!;
        Assert.Equal($"/en/verify-certificate?ma={code}", d.GetProperty("certificate").GetProperty("verifyPath").GetString());
        await using var sql = f.Sql();
        var lead = await sql.QuerySingleAsync("SELECT l.LeadSource, l.Resource FROM web.Lead l JOIN web.Certificate c ON c.LeadId = l.Id WHERE c.Code = @code", new { code });
        Assert.Equal("CERTIFY", (string)lead.LeadSource);
        Assert.Equal("certify-cb", (string)lead.Resource);
    }

    [Fact]
    public async Task Bad_token_honeypot_and_expired_attempts_are_rejected()
    {
        var c = f.Https();
        var s = await Start(c);
        var answers = Enumerable.Repeat<int?>(0, 20).ToArray();
        Assert.Equal(HttpStatusCode.Forbidden, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s with { Token = "wrong" }, answers, NewEmail()))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail(), website: "http://spam"))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers[..5], NewEmail()))).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, "not-an-email"))).StatusCode);

        // 30 minutes + 30 s grace: expired 31 s ago is refused, expired 20 s ago is still graded.
        await using var sql = f.Sql();
        await sql.ExecuteAsync("UPDATE web.CertifyAttempt SET ExpiresAt = DATEADD(SECOND, -31, SYSUTCDATETIME()) WHERE Id = @Id", new { s.Id });
        Assert.Equal(HttpStatusCode.Gone, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail()))).StatusCode);
        await sql.ExecuteAsync("UPDATE web.CertifyAttempt SET ExpiresAt = DATEADD(SECOND, -20, SYSUTCDATETIME()) WHERE Id = @Id", new { s.Id });
        Assert.Equal(HttpStatusCode.OK, (await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail()))).StatusCode);
    }

    [Fact]
    public async Task At_most_three_attempts_per_email_per_exam_per_day()
    {
        var c = f.Https();
        var email = NewEmail();
        var codes = new List<HttpStatusCode>();
        for (var i = 0; i < 4; i++)
        {
            var s = await Start(c, "recruitment");
            codes.Add((await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, Enumerable.Repeat<int?>(1, 20).ToArray(), email))).StatusCode);
        }
        Assert.Equal([HttpStatusCode.OK, HttpStatusCode.OK, HttpStatusCode.OK, HttpStatusCode.TooManyRequests], codes);
        await using var sql = f.Sql();
        Assert.Equal(0, await sql.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.CertifyAttempt WHERE EmailHash LIKE '%@%'"));
    }

    [Fact]
    public async Task At_most_ten_attempts_per_ip_per_exam_per_day()
    {
        await using var sql = f.Sql();
        const string clean = "DELETE FROM web.Certificate WHERE ExamKey = 'labour-law'; DELETE FROM web.CertifyAttempt WHERE ExamKey = 'labour-law'";
        await sql.ExecuteAsync(clean);
        var c = f.Https();
        var codes = new List<HttpStatusCode>();
        for (var i = 0; i < 11; i++) codes.Add((await c.PostAsJsonAsync("/api/certify/exams/labour-law/start", new { locale = "vi" })).StatusCode);
        Assert.Equal(10, codes.Count(x => x == HttpStatusCode.OK));
        Assert.Equal(HttpStatusCode.TooManyRequests, codes[^1]);
        await sql.ExecuteAsync(clean);
    }

    [Fact]
    public async Task Admin_lists_and_revokes_certificates_with_a_reason()
    {
        var c = f.Https();
        var s = await Start(c, "pit", "en");
        var answers = (await CorrectAnswers(s.Id)).Select(x => (int?)x).ToArray();
        var code = (await Json(await c.PostAsJsonAsync($"/api/certify/attempts/{s.Id}/submit", Submit(s, answers, NewEmail(), name: "Revoke Me"))))
            .GetProperty("data").GetProperty("certificate").GetProperty("code").GetString()!;

        Assert.Equal(HttpStatusCode.Unauthorized, (await f.Https().GetAsync("/api/admin/certificates")).StatusCode);
        var admin = f.Https(cookies: true);
        admin.DefaultRequestHeaders.Add("X-Requested-With", "hronline-admin");
        Assert.Equal(HttpStatusCode.OK, (await admin.PostAsJsonAsync("/api/admin/auth/login", new { email = ApiFactory.AdminEmail, password = ApiFactory.AdminPassword })).StatusCode);
        var list = (await Json(await admin.GetAsync($"/api/admin/certificates?q={code}"))).GetProperty("data");
        Assert.Equal(1, list.GetProperty("total").GetInt32());
        Assert.DoesNotContain("@", list.ToString());

        Assert.Equal(HttpStatusCode.BadRequest, (await admin.PostAsJsonAsync($"/api/admin/certificates/{code}/revoke", new { reason = "" })).StatusCode);
        Assert.Equal(HttpStatusCode.OK, (await admin.PostAsJsonAsync($"/api/admin/certificates/{code}/revoke", new { reason = "Duplicate identity" })).StatusCode);
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsJsonAsync($"/api/admin/certificates/{code}/revoke", new { reason = "Again" })).StatusCode);
        var l = (await Json(await c.GetAsync($"/api/certify/certificates/{code}"))).GetProperty("data");
        Assert.Equal("revoked", l.GetProperty("status").GetString());
        Assert.Equal(HttpStatusCode.NotFound, (await c.GetAsync("/api/certify/certificates/HRO-2026-00000000")).StatusCode);
    }

    [Fact]
    public async Task Migration_keeps_existing_lead_sources_and_email_kinds()
    {
        await using var sql = f.Sql();
        var src = await sql.ExecuteScalarAsync<string>("SELECT definition FROM sys.check_constraints WHERE name = 'CK_Lead_LeadSource'");
        foreach (var v in new[] { "WEBSITE", "PRICING_PAGE", "PARTNER", "CERTIFY" }) Assert.Contains(v, src);
        var kind = await sql.ExecuteScalarAsync<string>("SELECT definition FROM sys.check_constraints WHERE name = 'CK_EmailOutbox_Kind'");
        foreach (var v in new[] { "CUSTOMER", "SALES", "CERTIFICATE" }) Assert.Contains(v, kind);
    }

    [Theory]
    [InlineData("hro-2026-nd9ky5r9", "HRO-2026-ND9KY5R9")]
    [InlineData("HR0 2026 ND9KY5R9", "HRO-2026-ND9KY5R9")]
    [InlineData("HRO-2026-ABCDEFGO", "HRO-2026-ABCDEFG0")]
    [InlineData("HRO-2026-ABCDEFIL", "HRO-2026-ABCDEF11")]
    [InlineData("HRO-26-ABC", null)]
    public void Codes_are_normalised(string input, string? expected) => Assert.Equal(expected, CertifyRules.NormaliseCode(input));

    [Fact]
    public void New_codes_use_crockford_base32_and_bands()
    {
        for (var i = 0; i < 200; i++) Assert.Matches(@"^HRO-2026-[0-9A-HJKMNP-TV-Z]{8}$", CertifyRules.NewCode(new DateTime(2026, 12, 27)));
        Assert.Equal("xuat-sac", CertifyRules.Band(90));
        Assert.Equal("vung-vang", CertifyRules.Band(80));
        Assert.Null(CertifyRules.Band(79));
    }
}
