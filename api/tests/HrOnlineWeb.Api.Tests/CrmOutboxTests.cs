using System.Net;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using HrOnlineWeb.Api.Crm;
using HrOnlineWeb.Api.Security;
using Dapper;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace HrOnlineWeb.Api.Tests;

/// <summary>Records CRM requests and answers from a script; no real network.</summary>
public sealed class FakeCrmHandler : HttpMessageHandler
{
    public sealed record Seen(HttpMethod Method, string Path, Dictionary<string, string> Headers, byte[] Body);
    public readonly List<Seen> Requests = [];
    public Func<Seen, HttpResponseMessage> Respond = _ => Json(201, """{"requestId":1287,"leadCode":"LD0001287","status":"accepted","duplicate":false,"idempotentReplay":false}""");

    public static HttpResponseMessage Json(int status, string body) =>
        new((HttpStatusCode)status) { Content = new StringContent(body, Encoding.UTF8, "application/json") };

    protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
    {
        var body = request.Content is null ? [] : await request.Content.ReadAsByteArrayAsync(ct);
        var headers = request.Headers.ToDictionary(h => h.Key, h => string.Join(",", h.Value));
        var seen = new Seen(request.Method, request.RequestUri!.AbsolutePath, headers, body);
        lock (Requests) Requests.Add(seen);
        return Respond(seen);
    }

    protected override void Dispose(bool disposing) { } // shared across handler rotations of IHttpClientFactory
}

[Collection("api")]
public sealed class CrmOutboxTests(ApiFactory f)
{
    // Test-only placeholders: the secret is the public test vector from the CRM guide.
    private const string TestKey = "xfk_testtest_fake-key-for-tests";
    private const string TestSecret = "xfs_test_secret_do_not_use";

    private static async Task<JsonElement> Json(HttpResponseMessage r) => (await r.Content.ReadFromJsonAsync<JsonElement>())!;

    private WebApplicationFactory<Program> CrmHost(FakeCrmHandler fake, bool enabled = true, bool withSecret = true, bool withKey = true) => f.WithWebHostBuilder(b =>
    {
        b.UseSetting("Database:RunMigrations", "false");
        b.UseSetting("XFLOW_CRM_ENABLED", enabled ? "true" : "false");
        b.UseSetting("XFLOW_CRM_BASE_URL", "https://crm.example.test");
        b.UseSetting("XFLOW_CRM_API_KEY", withKey ? TestKey : "");
        b.UseSetting("XFLOW_CRM_HMAC_SECRET", withSecret ? TestSecret : "");
        b.UseSetting("XFlowCrm:PollSeconds", "3600"); // tests drive the worker explicitly
        b.ConfigureServices(s => s.AddHttpClient(CrmOutboxWorker.HttpClientName).ConfigurePrimaryHttpMessageHandler(() => fake));
    });

    private async Task<long> PostLead(Dictionary<string, object?> body)
    {
        var res = await f.Https().PostAsJsonAsync("/api/leads", body);
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var code = (await Json(res)).GetProperty("data").GetProperty("code").GetString()!;
        await using var c = f.Sql();
        return await c.ExecuteScalarAsync<long>("SELECT Id FROM web.Lead WHERE Code = @code", new { code });
    }

    private sealed record OutRow(long Id, string SourceKind, string SourceId, long? LeadId, string Endpoint, string ExternalRef, string PayloadJson,
        Guid IdempotencyKey, string Status, int Attempts, DateTime NextAttemptAt, int? LastHttpStatus, string? LastError, long? CrmRequestId, string? CrmLeadCode);
    private const string Cols = "Id, SourceKind, SourceId, LeadId, Endpoint, ExternalRef, PayloadJson, IdempotencyKey, Status, Attempts, NextAttemptAt, LastHttpStatus, LastError, CrmRequestId, CrmLeadCode";

    private async Task<OutRow> Outbox(string sourceKind, string sourceId)
    {
        await using var c = f.Sql();
        return await c.QuerySingleAsync<OutRow>($"SELECT {Cols} FROM web.CrmOutbox WHERE SourceKind = @sourceKind AND SourceId = @sourceId", new { sourceKind, sourceId });
    }
    private async Task<OutRow> Outbox(long id)
    {
        await using var c = f.Sql();
        return await c.QuerySingleAsync<OutRow>($"SELECT {Cols} FROM web.CrmOutbox WHERE Id = @id", new { id });
    }

    /// <summary>Only this item is due, so a worker run touches nothing queued by other tests.</summary>
    private async Task OnlyDue(long id)
    {
        await using var c = f.Sql();
        await c.ExecuteAsync("UPDATE web.CrmOutbox SET NextAttemptAt = DATEADD(DAY, 1, SYSUTCDATETIME()) WHERE Status = 'PENDING' AND Id <> @id", new { id });
        await c.ExecuteAsync("UPDATE web.CrmOutbox SET NextAttemptAt = DATEADD(SECOND, -5, SYSUTCDATETIME()) WHERE Id = @id", new { id });
    }

    private static void AssertSigned(FakeCrmHandler.Seen r, Guid key)
    {
        Assert.Equal(TestKey, r.Headers["X-Api-Key"]);
        Assert.Equal(key.ToString("D"), r.Headers["Idempotency-Key"]);
        var ts = r.Headers["X-Timestamp"];
        Assert.InRange(long.Parse(ts), DateTimeOffset.UtcNow.ToUnixTimeSeconds() - 300, DateTimeOffset.UtcNow.ToUnixTimeSeconds() + 5);
        Assert.Equal(XFlowCrmClient.Sign(TestSecret, ts, r.Method.Method, r.Path, r.Body), r.Headers["X-Signature"]);
    }

    [Fact]
    public async Task Data_migration_campaign_lead_is_stored_and_queued_with_the_campaign_tag_and_needs_line()
    {
        var body = LeadApiTests.ValidLead("CRM chiến dịch chuyển đổi");
        body["consentVersion"] = "2026-12-hr1"; body["campaign"] = "data-migration"; body["sourcePage"] = "/chuyen-doi-du-lieu-mien-phi";
        var id = await PostLead(body);
        await using (var c = f.Sql())
            Assert.Equal("data-migration", await c.ExecuteScalarAsync<string>("SELECT Campaign FROM web.Lead WHERE Id = @id", new { id }));
        var p = JsonDocument.Parse((await Outbox(CrmOutbox.Lead, id.ToString())).PayloadJson).RootElement;
        Assert.Equal(["web-tu-van", "web-chuyen-doi-du-lieu"], p.GetProperty("tags").EnumerateArray().Select(t => t.GetString()!).ToArray());
        Assert.Contains("Chiến dịch: Chuyển đổi dữ liệu miễn phí", p.GetProperty("needs").GetString());
    }

    [Theory]
    [InlineData("CONSULTATION", "leads", "[Website · Tư vấn]", "web-tu-van")]
    [InlineData("DEMO", "demo-requests", "[Website · Demo]", "web-demo")]
    [InlineData("QUOTE", "pricing-requests", "[Website · Báo giá]", "web-bao-gia")]
    [InlineData("CALLBACK", "contact-requests", "[Website · Gọi lại]", "web-goi-lai")]
    [InlineData("RESOURCE", "leads", "[Website · Tài liệu]", "web-tai-lieu")]
    public async Task Each_lead_type_is_queued_with_the_lead(string type, string endpoint, string label, string tag)
    {
        var body = LeadApiTests.ValidLead("CRM " + type);
        body["type"] = type; body["consentVersion"] = "2026-12-hr1";
        if (type == "QUOTE") { body["package"] = "CLOUD_PROFESSIONAL"; body["deployment"] = "SAAS"; body["legalEntities"] = "4-10"; }
        if (type == "CALLBACK") { body["email"] = null; body["companyName"] = null; }
        if (type == "RESOURCE") { body["resource"] = "hr-digital-checklist"; body["phone"] = null; }
        var id = await PostLead(body);

        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        Assert.Equal(id, row.LeadId);
        Assert.Equal(endpoint, row.Endpoint);
        Assert.Equal($"web-{id}", row.ExternalRef);
        Assert.Equal("PENDING", row.Status); // the shared host has the integration off: nothing is sent
        Assert.Equal(0, row.Attempts);
        Assert.NotEqual(Guid.Empty, row.IdempotencyKey);
        var p = JsonDocument.Parse(row.PayloadJson).RootElement;
        Assert.StartsWith(label, p.GetProperty("needs").GetString());
        Assert.Equal([tag], p.GetProperty("tags").EnumerateArray().Select(t => t.GetString()!).ToArray());
        Assert.Equal($"web-{id}", p.GetProperty("externalRef").GetString());
        Assert.False(p.GetProperty("marketingConsent").GetBoolean());
        Assert.False(string.IsNullOrEmpty(p.GetProperty("consentText").GetString()));
        Assert.Matches(@"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+07:00$", p.GetProperty("registeredAt").GetString());
        if (type == "QUOTE")
        {
            var needs = p.GetProperty("needs").GetString()!;
            Assert.Contains("Triển khai: On Cloud", needs); Assert.Contains("CLOUD_PROFESSIONAL", needs); Assert.Contains("Số pháp nhân: 4-10", needs);
        }
        if (type == "RESOURCE") Assert.Contains("Checklist chuyển đổi số quản trị nhân sự", p.GetProperty("needs").GetString());
        Assert.Equal("51-200", p.GetProperty("companySize").GetString());
    }

    [Fact]
    public async Task Partner_application_is_queued_as_a_lead_with_partner_ref()
    {
        var app = PartnerApiTests.ValidApplication("CRM đối tác", "RESELLER");
        app["companyName"] = "CTCP Đối Tác"; app["taxCode"] = "0101234567";
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", app);
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var code = (await Json(res)).GetProperty("data").GetProperty("code").GetString()!;
        await using var c = f.Sql();
        var (appId, leadId) = await c.QuerySingleAsync<(long, long)>("SELECT Id, LeadId FROM web.PartnerApplication WHERE Code = @code", new { code });
        var row = await Outbox(CrmOutbox.Partner, appId.ToString());
        Assert.Equal(leadId, row.LeadId);
        Assert.Equal("leads", row.Endpoint);
        Assert.Equal($"partner-{appId}", row.ExternalRef);
        var p = JsonDocument.Parse(row.PayloadJson).RootElement;
        Assert.StartsWith("Đăng ký đối tác: ", p.GetProperty("needs").GetString());
        Assert.Contains("[Website · Đối tác]", p.GetProperty("needs").GetString());
        Assert.Equal("web-doi-tac", p.GetProperty("tags")[0].GetString());
        Assert.Equal("0101234567", p.GetProperty("taxCode").GetString());
        Assert.Equal("TP. Hồ Chí Minh", p.GetProperty("province").GetString());
        // The partner lead is not queued a second time as a plain lead.
        Assert.Equal(1, await c.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.CrmOutbox WHERE LeadId = @leadId", new { leadId }));
    }

    [Fact]
    public async Task Certify_is_queued_only_with_marketing_consent()
    {
        var c = f.Https();
        async Task<Guid> Run(bool marketing)
        {
            var start = (await Json(await c.PostAsJsonAsync("/api/certify/exams/labour-law/start", new { locale = "vi" }))).GetProperty("data");
            var id = start.GetProperty("attemptId").GetGuid();
            var n = start.GetProperty("questions").GetArrayLength();
            var res = await c.PostAsJsonAsync($"/api/certify/attempts/{id}/submit", new
            {
                token = start.GetProperty("token").GetString(), answers = Enumerable.Repeat<int?>(0, n).ToArray(), fullName = "Thí Sinh CRM",
                email = $"crm.{Guid.NewGuid():N}@example.test", consentCertificate = false, consentMarketing = marketing, website = "",
            });
            Assert.Equal(HttpStatusCode.OK, res.StatusCode);
            return id;
        }
        var without = await Run(false);
        var with = await Run(true);
        await using var sql = f.Sql();
        Assert.Equal(0, await sql.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.CrmOutbox WHERE SourceKind = 'CERTIFY' AND SourceId = @s", new { s = without.ToString("D") }));
        var row = await Outbox(CrmOutbox.Certify, with.ToString("D"));
        Assert.Equal("leads", row.Endpoint);
        Assert.Equal($"certify-{with:D}", row.ExternalRef);
        Assert.NotNull(row.LeadId);
        var p = JsonDocument.Parse(row.PayloadJson).RootElement;
        Assert.True(p.GetProperty("marketingConsent").GetBoolean());
        Assert.Equal("Tôi muốn nhận thông tin, tài liệu nhân sự từ HROnline qua e-mail (không bắt buộc).", p.GetProperty("consentText").GetString());
        Assert.StartsWith("[Website · Trắc nghiệm]", p.GetProperty("needs").GetString());
        Assert.Equal("web-certify", p.GetProperty("tags")[0].GetString());
    }

    [Fact]
    public async Task Disabled_or_unconfigured_sends_nothing_and_items_stay_pending()
    {
        var id = await PostLead(LeadApiTests.ValidLead("CRM disabled"));
        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        await OnlyDue(row.Id);
        var fake = new FakeCrmHandler();
        // Shared host: integration off by default.
        Assert.Equal(0, await f.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());
        await using (var off = CrmHost(fake, enabled: false)) Assert.Equal(0, await off.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());
        await using (var noKey = CrmHost(fake, withKey: false)) Assert.Equal(0, await noKey.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());
        await using (var noSecret = CrmHost(fake, withSecret: false)) Assert.Equal(0, await noSecret.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());
        Assert.Empty(fake.Requests);
        var after = await Outbox(row.Id);
        Assert.Equal(("PENDING", 0), (after.Status, after.Attempts));
    }

    [Fact]
    public async Task Success_marks_sent_with_crm_ids_and_signed_exact_body()
    {
        var id = await PostLead(LeadApiTests.ValidLead("CRM success"));
        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        await OnlyDue(row.Id);
        var fake = new FakeCrmHandler();
        await using var host = CrmHost(fake);
        Assert.Equal(1, await host.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());

        var r = Assert.Single(fake.Requests);
        Assert.Equal(HttpMethod.Post, r.Method);
        Assert.Equal("/api/integration/v1/leads", r.Path);
        Assert.Equal(row.PayloadJson, Encoding.UTF8.GetString(r.Body));
        AssertSigned(r, row.IdempotencyKey);
        var after = await Outbox(row.Id);
        Assert.Equal(("SENT", 1, 201, 1287L, "LD0001287"), (after.Status, after.Attempts, after.LastHttpStatus!.Value, after.CrmRequestId!.Value, after.CrmLeadCode!));
        Assert.Null(after.LastError);
        Assert.Equal(0, await host.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync()); // not sent again
    }

    [Fact]
    public async Task Bad_request_is_permanent_and_the_error_never_keeps_the_key()
    {
        var id = await PostLead(LeadApiTests.ValidLead("CRM 400"));
        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        await OnlyDue(row.Id);
        var fake = new FakeCrmHandler
        {
            Respond = _ => FakeCrmHandler.Json(400, "{\"status\":400,\"title\":\"One or more fields are invalid.\",\"code\":\"validation_failed\",\"errors\":{\"phone\":[\"invalid phone " + TestKey + "\"]}}"),
        };
        await using var host = CrmHost(fake);
        var worker = host.Services.GetRequiredService<CrmOutboxWorker>();
        await worker.ProcessBatchAsync();
        var after = await Outbox(row.Id);
        Assert.Equal(("FAILED", 1, 400), (after.Status, after.Attempts, after.LastHttpStatus!.Value));
        Assert.Contains("validation_failed", after.LastError);
        Assert.DoesNotContain(TestKey, after.LastError);
        await OnlyDue(row.Id);
        Assert.Equal(0, await worker.ProcessBatchAsync()); // FAILED is never picked up again by itself
        Assert.Single(fake.Requests);
    }

    [Fact]
    public async Task Server_error_retries_with_backoff_and_the_same_idempotency_key()
    {
        var id = await PostLead(LeadApiTests.ValidLead("CRM 500"));
        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        await OnlyDue(row.Id);
        var calls = 0;
        var fake = new FakeCrmHandler();
        fake.Respond = _ => ++calls switch
        {
            1 => FakeCrmHandler.Json(500, """{"status":500,"code":"server_error"}"""),
            2 => throw new HttpRequestException("connection refused"),
            _ => FakeCrmHandler.Json(200, """{"requestId":99,"leadCode":"LD0000099","status":"accepted","idempotentReplay":true}"""),
        };
        await using var host = CrmHost(fake);
        var worker = host.Services.GetRequiredService<CrmOutboxWorker>();

        await worker.ProcessBatchAsync();
        var a1 = await Outbox(row.Id);
        Assert.Equal(("PENDING", 1, 500), (a1.Status, a1.Attempts, a1.LastHttpStatus!.Value));
        Assert.InRange((a1.NextAttemptAt - DateTime.UtcNow).TotalSeconds, 50, 70); // 1 minute
        Assert.Equal(0, await worker.ProcessBatchAsync()); // not due yet

        await OnlyDue(row.Id);
        await worker.ProcessBatchAsync();
        var a2 = await Outbox(row.Id);
        Assert.Equal(("PENDING", 2), (a2.Status, a2.Attempts));
        Assert.Null(a2.LastHttpStatus);
        Assert.Contains("connection refused", a2.LastError);
        Assert.InRange((a2.NextAttemptAt - DateTime.UtcNow).TotalSeconds, 280, 320); // 5 minutes

        await OnlyDue(row.Id);
        await worker.ProcessBatchAsync();
        var a3 = await Outbox(row.Id);
        Assert.Equal(("SENT", 3, 99L), (a3.Status, a3.Attempts, a3.CrmRequestId!.Value));

        Assert.Equal(3, fake.Requests.Count);
        Assert.All(fake.Requests, r => AssertSigned(r, row.IdempotencyKey)); // re-signed each time, same key
        Assert.Single(fake.Requests.Select(r => Convert.ToBase64String(r.Body)).Distinct()); // same bytes every attempt
        Assert.Equal(row.IdempotencyKey, a3.IdempotencyKey);
    }

    [Fact]
    public async Task Rate_limited_waits_for_retry_after_and_stops_the_batch()
    {
        var id1 = await PostLead(LeadApiTests.ValidLead("CRM 429 a"));
        var id2 = await PostLead(LeadApiTests.ValidLead("CRM 429 b"));
        var r1 = await Outbox(CrmOutbox.Lead, id1.ToString());
        var r2 = await Outbox(CrmOutbox.Lead, id2.ToString());
        await OnlyDue(r1.Id);
        await using (var sql = f.Sql()) await sql.ExecuteAsync("UPDATE web.CrmOutbox SET NextAttemptAt = DATEADD(SECOND, -5, SYSUTCDATETIME()) WHERE Id = @Id", new { r2.Id });
        var fake = new FakeCrmHandler
        {
            Respond = _ =>
            {
                var m = FakeCrmHandler.Json(429, """{"status":429,"code":"rate_limited"}""");
                m.Headers.RetryAfter = new System.Net.Http.Headers.RetryConditionHeaderValue(TimeSpan.FromSeconds(120));
                return m;
            },
        };
        await using var host = CrmHost(fake);
        Assert.Equal(1, await host.Services.GetRequiredService<CrmOutboxWorker>().ProcessBatchAsync());
        Assert.Single(fake.Requests);
        var a = await Outbox(r1.Id);
        Assert.Equal(("PENDING", 1, 429), (a.Status, a.Attempts, a.LastHttpStatus!.Value));
        Assert.InRange((a.NextAttemptAt - DateTime.UtcNow).TotalSeconds, 110, 130);
        var b = await Outbox(r2.Id); // not attempted, not counted, pushed back
        Assert.Equal(("PENDING", 0), (b.Status, b.Attempts));
        Assert.True(b.NextAttemptAt > DateTime.UtcNow.AddSeconds(100));
    }

    private static async Task<HttpClient> Admin(WebApplicationFactory<Program> app, string email, string password)
    {
        var c = app.CreateClient(new WebApplicationFactoryClientOptions { BaseAddress = new Uri("https://localhost"), HandleCookies = true });
        c.DefaultRequestHeaders.Add("X-Requested-With", "hronline-admin");
        Assert.Equal(HttpStatusCode.OK, (await c.PostAsJsonAsync("/api/admin/auth/login", new { email, password })).StatusCode);
        return c;
    }

    [Fact]
    public async Task Admin_lists_retries_and_pings_and_sales_is_refused()
    {
        var id = await PostLead(LeadApiTests.ValidLead("CRM admin"));
        var row = await Outbox(CrmOutbox.Lead, id.ToString());
        await using (var sql = f.Sql())
            await sql.ExecuteAsync("UPDATE web.CrmOutbox SET Status = 'FAILED', Attempts = 8, LastError = N'HTTP 500 server_error' WHERE Id = @Id", new { row.Id });

        var admin = await Admin(f, ApiFactory.AdminEmail, ApiFactory.AdminPassword);
        var list = (await Json(await admin.GetAsync("/api/admin/crm/outbox?status=FAILED&source=LEAD"))).GetProperty("data");
        var item = list.GetProperty("items").EnumerateArray().Single(x => x.GetProperty("id").GetInt64() == row.Id);
        Assert.Equal("HTTP 500 server_error", item.GetProperty("lastError").GetString());
        Assert.False(list.GetProperty("config").GetProperty("active").GetBoolean());
        Assert.DoesNotContain("payloadJson", list.GetRawText(), StringComparison.OrdinalIgnoreCase);
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("/api/admin/crm/outbox?status=NOPE")).StatusCode);

        // The lead list and detail show the sync status of each lead.
        var leads = (await Json(await admin.GetAsync("/api/admin/leads?q=CRM%20admin"))).GetProperty("data").GetProperty("items");
        Assert.Equal("FAILED", leads.EnumerateArray().Single(l => l.GetProperty("id").GetInt64() == id).GetProperty("crmStatus").GetString());
        var detail = (await Json(await admin.GetAsync($"/api/admin/leads/{id}"))).GetProperty("data");
        Assert.Equal("FAILED", detail.GetProperty("crm")[0].GetProperty("status").GetString());

        Assert.Equal(HttpStatusCode.OK, (await admin.PostAsync($"/api/admin/crm/outbox/{row.Id}/retry", null)).StatusCode);
        var retried = await Outbox(row.Id);
        Assert.Equal(("PENDING", 0, row.IdempotencyKey), (retried.Status, retried.Attempts, retried.IdempotencyKey));
        Assert.Equal(HttpStatusCode.Conflict, (await admin.PostAsync($"/api/admin/crm/outbox/{row.Id}/retry", null)).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await admin.PostAsync("/api/admin/crm/outbox/999999999/retry", null)).StatusCode);

        var offPing = (await Json(await admin.PostAsync("/api/admin/crm/ping", null))).GetProperty("data");
        Assert.False(offPing.GetProperty("ok").GetBoolean());
        Assert.False(offPing.GetProperty("configured").GetBoolean());

        var fake = new FakeCrmHandler { Respond = _ => FakeCrmHandler.Json(200, """{"status":"ok","application":"hronline","serverTime":"2026-12-27T00:00:00Z"}""") };
        await using var host = CrmHost(fake);
        var hostAdmin = await Admin(host, ApiFactory.AdminEmail, ApiFactory.AdminPassword);
        var pingRes = await hostAdmin.PostAsync("/api/admin/crm/ping", null);
        var pingText = await pingRes.Content.ReadAsStringAsync();
        var ping = JsonDocument.Parse(pingText).RootElement.GetProperty("data");
        Assert.True(ping.GetProperty("ok").GetBoolean());
        Assert.Equal("hronline", ping.GetProperty("response").GetProperty("application").GetString());
        var r = Assert.Single(fake.Requests);
        Assert.Equal(("/api/integration/v1/ping", HttpMethod.Get), (r.Path, r.Method));
        Assert.Equal(XFlowCrmClient.Sign(TestSecret, r.Headers["X-Timestamp"], "GET", r.Path, []), r.Headers["X-Signature"]);
        Assert.DoesNotContain(TestKey, pingText);
        Assert.DoesNotContain(TestSecret, pingText);

        // ADMIN only.
        var email = $"sales-{Guid.NewGuid():N}"[..20] + "@example.test";
        await using (var sql = f.Sql())
            await sql.ExecuteAsync("INSERT INTO web.AdminUser (Email, DisplayName, PasswordHash, Role) VALUES (@email, N'Sales CRM', @h, 'SALES')", new { email, h = Passwords.Hash("Sales#Passw0rd!x") });
        var sales = await Admin(f, email, "Sales#Passw0rd!x");
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.GetAsync("/api/admin/crm/outbox")).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsync($"/api/admin/crm/outbox/{row.Id}/retry", null)).StatusCode);
        Assert.Equal(HttpStatusCode.Forbidden, (await sales.PostAsync("/api/admin/crm/ping", null)).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await f.Https().GetAsync("/api/admin/crm/outbox")).StatusCode);
    }
}
