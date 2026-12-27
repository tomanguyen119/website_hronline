using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Dapper;

namespace HrOnlineWeb.Api.Tests;

[Collection("api")]
public sealed class PartnerApiTests(ApiFactory f)
{
    public static Dictionary<string, object?> ValidApplication(string? marker = null, string type = "COLLABORATOR") => new()
    {
        ["type"] = type, ["fullName"] = marker ?? "Trần Thị Đối Tác", ["phone"] = "0912 345 678", ["email"] = "Partner.Test@Example.test",
        ["province"] = "TP. Hồ Chí Minh", ["companyName"] = null, ["taxCode"] = null, ["occupation"] = "HR", ["experience"] = "Y1_3",
        ["expectedCustomers"] = "6-20", ["targets"] = "Sản xuất, bán lẻ", ["source"] = "SEARCH", ["note"] = "Đang tư vấn nhân sự cho vài doanh nghiệp.",
        ["consent"] = true, ["consentVersion"] = "2026-12-hr1", ["locale"] = "vi", ["sourcePage"] = "/doi-tac", ["website"] = "", ["elapsedMs"] = 15000,
        ["utmSource"] = "facebook", ["landingPage"] = "/doi-tac",
    };

    private static async Task<JsonElement> Json(HttpResponseMessage r) => (await r.Content.ReadFromJsonAsync<JsonElement>())!;

    private HttpClient Admin()
    {
        var c = f.Https(cookies: true);
        c.DefaultRequestHeaders.Add("X-Requested-With", "hronline-admin");
        return c;
    }
    private async Task<HttpClient> LoggedIn()
    {
        var c = Admin();
        var res = await c.PostAsJsonAsync("/api/admin/auth/login", new { email = ApiFactory.AdminEmail, password = ApiFactory.AdminPassword });
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        return c;
    }

    [Fact]
    public async Task Valid_application_is_saved_with_hashed_ip_and_a_partner_lead()
    {
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", ValidApplication());
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        var data = (await Json(res)).GetProperty("data");
        var code = data.GetProperty("code").GetString()!;
        Assert.Matches(@"^DT-\d{4}-\d{6}$", code);

        await using var c = f.Sql();
        var a = await c.QuerySingleAsync("SELECT * FROM web.PartnerApplication WHERE Code = @code", new { code });
        Assert.Equal("NEW", (string)a.Status);
        Assert.Equal("COLLABORATOR", (string)a.Type);
        Assert.Equal("partner.test@example.test", (string)a.Email);
        Assert.Equal(64, ((string)a.IpHash).Length); // hashed, never the raw IP
        Assert.NotNull(a.ConsentAt);
        var lead = await c.QuerySingleAsync("SELECT Code, Type, LeadSource, Status, Requirements FROM web.Lead WHERE Id = @LeadId", new { a.LeadId });
        Assert.Equal("PARTNER", (string)lead.LeadSource);
        Assert.Equal("NEW", (string)lead.Status);
        Assert.Equal(data.GetProperty("leadCode").GetString(), (string)lead.Code);
        Assert.Contains("COLLABORATOR", (string)lead.Requirements);
        Assert.Equal(["SALES"], (await c.QueryAsync<string>("SELECT Kind FROM web.EmailOutbox WHERE LeadId = @LeadId", new { a.LeadId })).ToList());
    }

    [Fact]
    public async Task Reseller_needs_company_name_and_a_valid_tax_code()
    {
        var body = ValidApplication("Đại lý thiếu MST", "RESELLER");
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal(HttpStatusCode.BadRequest, res.StatusCode);
        var errors = (await Json(res)).GetProperty("errors");
        Assert.Equal("required", errors.GetProperty("companyName").GetString());
        Assert.Equal("required", errors.GetProperty("taxCode").GetString());

        body["companyName"] = "Công ty Đối tác Demo"; body["taxCode"] = "12345";
        res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal("invalid", (await Json(res)).GetProperty("errors").GetProperty("taxCode").GetString());

        body["taxCode"] = "0312345678-001";
        res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
    }

    [Theory]
    [InlineData("type", "AGENT", "invalid")]
    [InlineData("fullName", "", "required")]
    [InlineData("email", "not-an-email", "invalid")]
    [InlineData("phone", "12ab", "invalid")]
    [InlineData("province", "", "required")]
    [InlineData("occupation", "ASTRONAUT", "invalid")]
    [InlineData("source", "TV", "invalid")]
    [InlineData("locale", "fr", "invalid")]
    public async Task Invalid_fields_are_rejected(string field, string value, string error)
    {
        var body = ValidApplication(); body[field] = value;
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal(HttpStatusCode.BadRequest, res.StatusCode);
        Assert.Equal(error, (await Json(res)).GetProperty("errors").GetProperty(field).GetString());
    }

    [Fact]
    public async Task Consent_is_required()
    {
        var body = ValidApplication(); body["consent"] = false;
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal("required", (await Json(res)).GetProperty("errors").GetProperty("consent").GetString());
    }

    [Theory]
    [InlineData("http://spam.example", 15000)]
    [InlineData("", 300)]
    public async Task Honeypot_and_too_fast_submissions_are_rejected_and_not_stored(string website, long elapsed)
    {
        var marker = "Bot đối tác " + Guid.NewGuid().ToString("N")[..8];
        var body = ValidApplication(marker); body["website"] = website; body["elapsedMs"] = elapsed;
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", body);
        Assert.Equal(HttpStatusCode.BadRequest, res.StatusCode);
        await using var c = f.Sql();
        Assert.Equal(0, await c.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.PartnerApplication WHERE FullName = @marker", new { marker }));
    }

    [Theory]
    [InlineData("GET", "/api/admin/partners")]
    [InlineData("POST", "/api/admin/partners/1/status")]
    public async Task Admin_partner_endpoints_require_sign_in(string method, string url)
    {
        var req = new HttpRequestMessage(new HttpMethod(method), url);
        req.Headers.Add("X-Requested-With", "hronline-admin");
        if (method == "POST") req.Content = JsonContent.Create(new { status = "CONTACTED" });
        var res = await f.Https().SendAsync(req);
        Assert.Equal(HttpStatusCode.Unauthorized, res.StatusCode);
    }

    [Fact]
    public async Task Admin_lists_filters_and_changes_status_with_note()
    {
        var marker = "Đối tác lọc " + Guid.NewGuid().ToString("N")[..6];
        var res = await f.Https().PostAsJsonAsync("/api/partners/apply", ValidApplication(marker, "REFERRAL"));
        var code = (await Json(res)).GetProperty("data").GetProperty("code").GetString()!;
        var admin = await LoggedIn();

        var list = (await Json(await admin.GetAsync("/api/admin/partners?type=REFERRAL&status=NEW&pageSize=100"))).GetProperty("data");
        var item = list.GetProperty("items").EnumerateArray().Single(x => x.GetProperty("code").GetString() == code);
        Assert.All(list.GetProperty("items").EnumerateArray(), x => Assert.Equal("REFERRAL", x.GetProperty("type").GetString()));
        var id = item.GetProperty("id").GetInt64();
        Assert.Equal(HttpStatusCode.BadRequest, (await admin.GetAsync("/api/admin/partners?status=WON")).StatusCode);

        var bad = await admin.PostAsJsonAsync($"/api/admin/partners/{id}/status", new { status = "WON" });
        Assert.Equal(HttpStatusCode.BadRequest, bad.StatusCode);
        var ok = await admin.PostAsJsonAsync($"/api/admin/partners/{id}/status", new { status = "APPROVED", note = "Đã ký thỏa thuận giới thiệu" });
        Assert.Equal(HttpStatusCode.OK, ok.StatusCode);
        Assert.Equal("APPROVED", (await Json(ok)).GetProperty("data").GetProperty("status").GetString());
        Assert.Equal(HttpStatusCode.NotFound, (await admin.PostAsJsonAsync("/api/admin/partners/999999999/status", new { status = "CONTACTED" })).StatusCode);

        await using var c = f.Sql();
        var row = await c.QuerySingleAsync("SELECT Status, StatusNote, StatusChangedById, LeadId FROM web.PartnerApplication WHERE Id = @id", new { id });
        Assert.Equal("APPROVED", (string)row.Status);
        Assert.Equal("Đã ký thỏa thuận giới thiệu", (string)row.StatusNote);
        Assert.NotNull(row.StatusChangedById);
        Assert.Equal(1, await c.ExecuteScalarAsync<int>("SELECT COUNT(*) FROM web.LeadActivity WHERE LeadId = @LeadId AND Type = 'NOTE' AND Note LIKE N'%APPROVED%'", new { row.LeadId }));
    }

    [Fact]
    public async Task Admin_status_change_needs_the_csrf_header()
    {
        var c = f.Https(cookies: true);
        var login = new HttpRequestMessage(HttpMethod.Post, "/api/admin/auth/login") { Content = JsonContent.Create(new { email = ApiFactory.AdminEmail, password = ApiFactory.AdminPassword }) };
        login.Headers.Add("X-Requested-With", "hronline-admin");
        Assert.Equal(HttpStatusCode.OK, (await c.SendAsync(login)).StatusCode);
        var res = await c.PostAsJsonAsync("/api/admin/partners/1/status", new { status = "CONTACTED" });
        Assert.Equal(HttpStatusCode.Forbidden, res.StatusCode);
    }
}
