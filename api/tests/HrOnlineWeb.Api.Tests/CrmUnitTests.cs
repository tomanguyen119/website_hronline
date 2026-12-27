using Microsoft.Extensions.Configuration;
using System.Text;
using System.Text.Json;
using HrOnlineWeb.Api.Crm;

namespace HrOnlineWeb.Api.Tests;

/// <summary>Pure CRM rules: request signing, mapping, consent and retry classes. No database, no network.</summary>
public sealed class CrmUnitTests
{
    private const string Site = "https://hronline.vn";

    [Fact]
    public void Signature_matches_the_published_test_vector()
    {
        var body = Encoding.UTF8.GetBytes("{\"fullName\":\"Nguyễn Văn An\",\"phone\":\"0912345678\",\"email\":\"an@example.vn\"}");
        Assert.Equal("c62b90910446a72408766c909b1111661c67d4a01ebb5c2c1f375381cb3c56ba", XFlowCrmClient.Sha256Hex(body));
        Assert.Equal("ea5569bce82fd6d0ceae7cdd377b2be8b27f913b77a161de3659038fdb6c03c6",
            XFlowCrmClient.Sign("xfs_test_secret_do_not_use", "1767225600", "POST", "/api/integration/v1/leads", body));
    }

    public static CrmLeadInput Lead(string type, string? consentVersion = "2026-12-hr1", string locale = "vi") => new(
        42, "LD-2026-000042", type, "Nguyễn Văn An", "Công ty Minh Phát", "Giám đốc", "0912345678", "an@example.vn", "MANUFACTURING", "201-500",
        "PAYROLL,ATTENDANCE", "Cần tính lương 3 ca", "MORNING", null, locale, "/dang-ky-tu-van", "/bang-gia", "https://www.google.com/",
        "google", "cpc", "hr-q1", null, null, consentVersion, new DateTime(2026, 12, 18, 2, 15, 0, DateTimeKind.Utc),
        type == "QUOTE" ? "ONPREM_ENTERPRISE" : null, type == "QUOTE" ? "2-3" : null, "WEBSITE", type == "RESOURCE" ? "payroll-compliance-checklist" : null,
        "2-5", type == "QUOTE" ? "ONPREM" : null, null);

    [Theory]
    [InlineData("CONSULTATION", "leads", "[Website · Tư vấn]")]
    [InlineData("DEMO", "demo-requests", "[Website · Demo]")]
    [InlineData("QUOTE", "pricing-requests", "[Website · Báo giá]")]
    [InlineData("CALLBACK", "contact-requests", "[Website · Gọi lại]")]
    [InlineData("RESOURCE", "leads", "[Website · Tài liệu]")]
    public void Lead_types_map_to_endpoint_external_ref_and_form_label(string type, string endpoint, string label)
    {
        var item = CrmMapper.FromLead(Lead(type), Site);
        Assert.Equal(endpoint, item.Endpoint);
        Assert.Equal("web-42", item.ExternalRef);
        Assert.Equal("web-42", item.Payload.ExternalRef);
        Assert.StartsWith(label, item.Payload.Needs);
        Assert.Equal("Sản xuất", item.Payload.Industry);
        Assert.Equal("201-500", item.Payload.CompanySize);
        Assert.Equal("Cần tính lương 3 ca", item.Payload.Message);
        Assert.Equal("https://hronline.vn/bang-gia", item.Payload.LandingPage);
        Assert.Equal("google", item.Payload.Utm!.Source);
        Assert.Equal("2026-12-18T09:15:00+07:00", item.Payload.RegisteredAt);
    }

    [Fact]
    public void Quote_needs_carry_deployment_package_and_legal_entities_and_resource_needs_the_resource_name()
    {
        var quote = CrmMapper.FromLead(Lead("QUOTE"), Site).Payload.Needs!;
        Assert.Contains("Triển khai: On Premise", quote);
        Assert.Contains("Gói: On Premise · Doanh nghiệp (ONPREM_ENTERPRISE)", quote);
        Assert.Contains("Số pháp nhân: 2-3", quote);
        var res = CrmMapper.FromLead(Lead("RESOURCE"), Site).Payload.Needs!;
        Assert.Contains("Tài liệu: Checklist tuân thủ tiền lương – BHXH – thuế TNCN", res);
    }

    [Fact]
    public void One_valid_tag_per_form_type_and_the_label_stays_in_needs()
    {
        var expected = new Dictionary<string, string>
        {
            ["CONSULTATION"] = "web-tu-van", ["DEMO"] = "web-demo", ["QUOTE"] = "web-bao-gia", ["CALLBACK"] = "web-goi-lai", ["RESOURCE"] = "web-tai-lieu",
        };
        foreach (var (type, tag) in expected)
        {
            var p = CrmMapper.FromLead(Lead(type), Site).Payload;
            Assert.Equal([tag], p.Tags);
            Assert.StartsWith(CrmMapper.FormLabel(type), p.Needs);
        }
        var partner = CrmMapper.FromPartner(new CrmPartnerInput(1, "DT-1", "REFERRAL", "A", "0912345678", null, "Hà Nội", null, null, "HR", null, null, null, null, null,
            "vi", "/doi-tac", null, null, null, null, null, null, null, "2026-12-hr1", DateTime.UtcNow), Site).Payload;
        Assert.Equal(["web-doi-tac"], partner.Tags);
        var cert = CrmMapper.FromCertify(new CrmCertifyInput(Guid.NewGuid(), "pit", "PIT", "B", "b@example.vn", "vi", 50, false, true, "/trac-nghiem-nhan-su", DateTime.UtcNow), Site)!.Payload;
        Assert.Equal(["web-certify"], cert.Tags);
        foreach (var t in expected.Values.Append("web-doi-tac").Append("web-certify")) Assert.True(CrmMapper.ValidTag(t), t);
        Assert.False(CrmMapper.ValidTag("bad/tag")); Assert.False(CrmMapper.ValidTag("")); Assert.False(CrmMapper.ValidTag(new string('a', 51)));
        Assert.Contains("\"tags\":[\"web-bao-gia\"]", CrmMapper.Serialize(CrmMapper.FromLead(Lead("QUOTE"), Site).Payload));
    }

    [Fact]
    public void Campaign_adds_its_tag_and_a_needs_line_and_no_campaign_adds_neither()
    {
        var p = CrmMapper.FromLead(Lead("CONSULTATION") with { Campaign = "data-migration" }, Site).Payload;
        Assert.Equal(["web-tu-van", "web-chuyen-doi-du-lieu"], p.Tags);
        Assert.Contains("Chiến dịch: Chuyển đổi dữ liệu miễn phí", p.Needs);
        Assert.StartsWith("[Website · Tư vấn]", p.Needs);
        Assert.True(CrmMapper.ValidTag("web-chuyen-doi-du-lieu"));
        var plain = CrmMapper.FromLead(Lead("CONSULTATION"), Site).Payload;
        Assert.Equal(["web-tu-van"], plain.Tags);
        Assert.DoesNotContain("Chiến dịch", plain.Needs);
    }

    [Theory]
    [InlineData("1-50", null)]
    [InlineData("1-10", "1-10")]
    [InlineData("11-50", "11-50")]
    [InlineData("1000+", "1000+")]
    [InlineData("51-200", "51-200")]
    [InlineData("201-500", "201-500")]
    [InlineData("501-1000", "501-1000")]
    [InlineData("1001-3000", "1000+")]
    [InlineData("3000+", "1000+")]
    [InlineData(null, null)]
    public void Website_size_maps_to_crm_company_size(string? website, string? crm) => Assert.Equal(crm, CrmMapper.CompanySize(website));

    [Fact]
    public void Payload_is_camel_case_without_nulls()
    {
        var json = CrmMapper.Serialize(CrmMapper.FromLead(Lead("CALLBACK"), Site).Payload);
        using var doc = JsonDocument.Parse(json);
        var root = doc.RootElement;
        Assert.Equal("Nguyễn Văn An", root.GetProperty("fullName").GetString());
        Assert.Equal("web-42", root.GetProperty("externalRef").GetString());
        Assert.False(root.TryGetProperty("taxCode", out _));
        Assert.False(root.TryGetProperty("budget", out _));
        Assert.Equal("cpc", root.GetProperty("utm").GetProperty("medium").GetString());
        Assert.Contains("Nguyễn", json); // stored readable, sent as these exact UTF-8 bytes
    }

    [Fact]
    public void Partner_needs_start_with_the_partner_label_and_tax_code_is_normalised()
    {
        var a = new CrmPartnerInput(7, "DT-2026-000007", "RESELLER", "Trần Bình", "0987654321", "binh@abc.vn", "Hà Nội", "CTCP ABC", "0101234567001",
            "IT", "GT3", "6-20", "Sản xuất", "SEARCH", "Ghi chú", "vi", "/doi-tac", null, null, null, null, null, null, null, "2026-12-hr1", DateTime.UtcNow);
        var item = CrmMapper.FromPartner(a, Site);
        Assert.Equal("leads", item.Endpoint);
        Assert.Equal("partner-7", item.ExternalRef);
        Assert.StartsWith("Đăng ký đối tác: Đại lý / Đối tác triển khai (RESELLER) · [Website · Đối tác]", item.Payload.Needs);
        Assert.Equal("0101234567-001", item.Payload.TaxCode);
        Assert.Equal("Hà Nội", item.Payload.Province);
        Assert.Equal("https://hronline.vn/doi-tac", item.Payload.LandingPage);
        Assert.False(item.Payload.MarketingConsent);
        Assert.StartsWith("Tôi đồng ý để HROnline xử lý thông tin trên", item.Payload.ConsentText);
    }

    [Fact]
    public void Consent_rule_lead_forms_send_no_marketing_consent_certify_only_with_its_checkbox()
    {
        // Lead forms: the required checkbox is consent to be contacted, not a marketing opt-in.
        var lead = CrmMapper.FromLead(Lead("DEMO"), Site).Payload;
        Assert.False(lead.MarketingConsent);
        Assert.Equal("Tôi đồng ý để xFlow lưu và sử dụng thông tin trên để liên hệ tư vấn theo Chính sách bảo mật.", lead.ConsentText);
        Assert.Equal("I agree that xFlow may use this information to call me back, under the Privacy policy.",
            CrmMapper.FromLead(Lead("CALLBACK", locale: "en"), Site).Payload.ConsentText);
        // Unknown consent version: no sentence rather than one the visitor did not see.
        Assert.Null(CrmMapper.FromLead(Lead("DEMO", "1999-01"), Site).Payload.ConsentText);

        var cert = new CrmCertifyInput(Guid.NewGuid(), "pit", "Thuế TNCN cho HR", "Lê Cường", "cuong@example.vn", "vi", 85, true, false, "/trac-nghiem-nhan-su", DateTime.UtcNow);
        Assert.Null(CrmMapper.FromCertify(cert, Site));
        var sent = CrmMapper.FromCertify(cert with { MarketingConsent = true }, Site)!;
        Assert.Equal("leads", sent.Endpoint);
        Assert.Equal($"certify-{cert.AttemptId:D}", sent.ExternalRef);
        Assert.True(sent.Payload.MarketingConsent);
        Assert.Equal("Tôi muốn nhận thông tin, tài liệu nhân sự từ HROnline qua e-mail (không bắt buộc).", sent.Payload.ConsentText);
        Assert.StartsWith("[Website · Trắc nghiệm]", sent.Payload.Needs);
        // Every payload that claims marketing consent carries the sentence.
        Assert.False(string.IsNullOrWhiteSpace(sent.Payload.ConsentText));
    }

    [Fact]
    public void Retry_policy_classes()
    {
        Assert.Equal("SENT", CrmRetryPolicy.Decide(201, null, 1, 8).Status);
        Assert.Equal("SENT", CrmRetryPolicy.Decide(200, null, 3, 8).Status);
        foreach (var permanent in new[] { 400, 401, 403, 404, 409, 413, 415, 422 })
        {
            var d = CrmRetryPolicy.Decide(permanent, null, 1, 8);
            Assert.Equal("FAILED", d.Status); Assert.True(d.Permanent); Assert.Null(d.Delay);
        }
        var limited = CrmRetryPolicy.Decide(429, TimeSpan.FromSeconds(42), 1, 8);
        Assert.Equal(("PENDING", TimeSpan.FromSeconds(42), true), (limited.Status, limited.Delay!.Value, limited.StopBatch));
        Assert.Equal(TimeSpan.FromMinutes(1), CrmRetryPolicy.Decide(429, null, 1, 8).Delay);
        Assert.Equal(TimeSpan.FromMinutes(1), CrmRetryPolicy.Decide(500, null, 1, 8).Delay);
        Assert.Equal(TimeSpan.FromMinutes(5), CrmRetryPolicy.Decide(503, null, 2, 8).Delay);
        Assert.Equal(TimeSpan.FromMinutes(15), CrmRetryPolicy.Decide(null, null, 3, 8).Delay); // network error / timeout
        Assert.Equal(TimeSpan.FromHours(1), CrmRetryPolicy.Decide(502, null, 4, 8).Delay);
        Assert.Equal(TimeSpan.FromHours(6), CrmRetryPolicy.Decide(500, null, 7, 8).Delay);
        var last = CrmRetryPolicy.Decide(500, null, 8, 8);
        Assert.Equal("FAILED", last.Status); Assert.False(last.Permanent);
    }

    [Fact]
    public void Errors_never_keep_the_key_or_secret()
    {
        var o = new CrmOptions { ApiKey = "xfk_abcdef12_secretpart", HmacSecret = "xfs_hidden" };
        var s = CrmOutboxWorker.Sanitize("bad key xfk_abcdef12_secretpart / xfs_hidden " + new string('x', 2000), o);
        Assert.DoesNotContain("secretpart", s);
        Assert.DoesNotContain("xfs_hidden", s);
        Assert.Equal(1000, s.Length);
        Assert.Equal("HTTP 400 validation_failed: One or more fields are invalid. · phone: invalid",
            CrmOutboxWorker.DescribeHttpError(400, """{"status":400,"title":"One or more fields are invalid.","code":"validation_failed","errors":{"phone":["invalid"]}}"""));
    }

    [Fact]
    public void Options_read_flat_environment_variables_and_need_all_three_values()
    {
        var cfg = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>
        {
            ["XFLOW_CRM_ENABLED"] = "true", ["XFLOW_CRM_BASE_URL"] = "https://crm.example.test", ["XFLOW_CRM_API_KEY"] = "k",
        }).Build();
        var o = new CrmOptions();
        CrmOptions.Bind(o, cfg);
        Assert.True(o.Enabled);
        Assert.False(o.Active);
        Assert.Equal("not_configured", o.InactiveReason);
        o.HmacSecret = "s";
        Assert.True(o.Active);
    }
}
