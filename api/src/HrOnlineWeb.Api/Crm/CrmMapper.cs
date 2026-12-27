using System.Globalization;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;

namespace HrOnlineWeb.Api.Crm;

public sealed record CrmUtm(string? Source, string? Medium, string? Campaign, string? Content, string? Term);

/// <summary>Body of POST /api/integration/v1/{endpoint} (docs/INTEGRATION_GUIDE.md §4), serialised camelCase, nulls omitted.</summary>
public sealed record CrmPayload(
    string? FullName, string? Phone, string? Email, string? JobTitle, string? CompanyName, string? TaxCode, string? Industry,
    int? EmployeeCount, string? Address, string? Province, string? Website, string? CompanySize,
    string? Needs, string? Message, decimal? Budget,
    string? LandingPage, string? Referrer, CrmUtm? Utm,
    bool MarketingConsent, string? ConsentText, string RegisteredAt, string ExternalRef, string[]? Tags = null);

/// <summary>One item to queue: CRM endpoint (path segment), externalRef and the payload.</summary>
public sealed record CrmItem(string Endpoint, string ExternalRef, CrmPayload Payload)
{
    public bool HasContact => !string.IsNullOrWhiteSpace(Payload.Phone) || !string.IsNullOrWhiteSpace(Payload.Email);
}

/// <summary>A web.Lead row as saved by POST /api/leads.</summary>
public sealed record CrmLeadInput(
    long Id, string Code, string Type, string? FullName, string? CompanyName, string? JobTitle, string? Phone, string? Email,
    string? Industry, string? CompanySize, string? Modules, string? Requirements, string? ContactTime, string? PreferredDate,
    string Locale, string? SourcePage, string? LandingPage, string? Referrer,
    string? UtmSource, string? UtmMedium, string? UtmCampaign, string? UtmTerm, string? UtmContent,
    string? ConsentVersion, DateTime CreatedAtUtc,
    string? Package, string? LegalEntities, string? LeadSource, string? Resource, string? Branches, string? Deployment, string? ActiveProjects,
    string? Campaign = null);

/// <summary>A web.PartnerApplication row as saved by POST /api/partners/apply.</summary>
public sealed record CrmPartnerInput(
    long Id, string Code, string Type, string? FullName, string? Phone, string? Email, string? Province, string? CompanyName, string? TaxCode,
    string? Occupation, string? Experience, string? ExpectedCustomers, string? Targets, string? Source, string? Note,
    string Locale, string? SourcePage, string? LandingPage, string? Referrer,
    string? UtmSource, string? UtmMedium, string? UtmCampaign, string? UtmTerm, string? UtmContent,
    string? ConsentVersion, DateTime CreatedAtUtc);

/// <summary>A submitted certification attempt (name and e-mail are asked when the exam is submitted).</summary>
public sealed record CrmCertifyInput(
    Guid AttemptId, string ExamKey, string ExamTitle, string FullName, string Email, string Locale, int Percent, bool Passed,
    bool MarketingConsent, string SourcePage, DateTime CreatedAtUtc);

/// <summary>
/// Maps website submissions to xFlow CRM requests (owner-approved mapping, docs/deploy/CRM_INTEGRATION.md). Pure functions:
/// no I/O, so the mapping is unit-tested directly.
/// </summary>
public static partial class CrmMapper
{
    public static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        // Keep Vietnamese readable in the stored payload; the CRM receives exactly these UTF-8 bytes (signed as sent).
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
    };

    public static string Serialize(CrmPayload p) => JsonSerializer.Serialize(p, Json);

    public static readonly string[] Endpoints = ["leads", "demo-requests", "pricing-requests", "contact-requests", "trial-requests", "support-requests"];

    public static string EndpointFor(string leadType) => leadType switch
    {
        "DEMO" => "demo-requests",
        "QUOTE" => "pricing-requests",
        "CALLBACK" => "contact-requests",
        _ => "leads", // CONSULTATION, RESOURCE
    };

    /// <summary>One CRM tag per form type (CRM rule: ≤ 10 tags, 1–50 chars of letters, digits, space, - _ .).</summary>
    public static string Tag(string kind) => kind switch
    {
        "CONSULTATION" => "web-tu-van",
        "DEMO" => "web-demo",
        "QUOTE" => "web-bao-gia",
        "CALLBACK" => "web-goi-lai",
        "RESOURCE" => "web-tai-lieu",
        "PARTNER" => "web-doi-tac",
        "CERTIFY" => "web-certify",
        _ => "web",
    };

    /// <summary>Extra CRM tag per campaign (LeadRules.Campaigns), next to the form-type tag.</summary>
    public static string? CampaignTag(string? campaign) => campaign switch
    {
        "data-migration" => "web-chuyen-doi-du-lieu",
        "free-1-year" => "web-mien-phi-1-nam",
        _ => null,
    };
    public static string? CampaignLabel(string? campaign) => campaign switch
    {
        null or "" => null,
        "data-migration" => "Chuyển đổi dữ liệu miễn phí",
        "free-1-year" => "Miễn phí 1 năm cho doanh nghiệp dưới 100 nhân sự",
        _ => campaign,
    };

    [GeneratedRegex(@"^[\p{L}\p{N} ._-]{1,50}$")] private static partial Regex TagRx();
    public static bool ValidTag(string t) => TagRx().IsMatch(t);

    public static string FormLabel(string kind) => kind switch
    {
        "CONSULTATION" => "[Website · Tư vấn]",
        "DEMO" => "[Website · Demo]",
        "QUOTE" => "[Website · Báo giá]",
        "CALLBACK" => "[Website · Gọi lại]",
        "RESOURCE" => "[Website · Tài liệu]",
        "PARTNER" => "[Website · Đối tác]",
        "CERTIFY" => "[Website · Trắc nghiệm]",
        _ => "[Website]",
    };

    /// <summary>
    /// Website size buckets → CRM companySize. "1-50" spans two CRM buckets (1-10, 11-50) and is not sent; both
    /// "1001-3000" and "3000+" become "1000+". The website bucket is always repeated in needs.
    /// </summary>
    public static string? CompanySize(string? websiteSize) => websiteSize switch
    {
        "1-10" => "1-10",
        "11-50" => "11-50",
        "1000+" => "1000+",
        "51-200" => "51-200",
        "201-500" => "201-500",
        "501-1000" => "501-1000",
        "1001-3000" or "3000+" => "1000+",
        _ => null,
    };

    /// <summary>ISO-8601 with the Vietnam offset (+07:00, no daylight saving).</summary>
    public static string RegisteredAt(DateTime utc) =>
        new DateTimeOffset(DateTime.SpecifyKind(utc, DateTimeKind.Utc)).ToOffset(TimeSpan.FromHours(7)).ToString("yyyy-MM-dd'T'HH:mm:sszzz", CultureInfo.InvariantCulture);

    public static CrmItem FromLead(CrmLeadInput l, string siteUrl)
    {
        var lines = new List<string?> { $"{FormLabel(l.Type)} {l.Code}" };
        if (l.Type == "QUOTE")
            lines.Add(Join(" · ", Pair("Triển khai", DeploymentLabel(l.Deployment)), Pair("Gói", PackageLabel(l.Package)), Pair("Số pháp nhân", l.LegalEntities)));
        if (l.Type == "RESOURCE") lines.Add(Pair("Tài liệu", ResourceLabel(l.Resource)));
        if (l.LeadSource == "PRICING_PAGE") lines.Add("Nguồn: trang bảng giá");
        lines.Add(Pair("Chiến dịch", CampaignLabel(l.Campaign)));
        lines.Add(Pair("Quy mô", l.CompanySize is null ? null : l.CompanySize + " nhân sự"));
        lines.Add(Pair("Số chi nhánh", l.Branches));
        lines.Add(Pair("Số dự án", l.ActiveProjects));
        lines.Add(Pair("Phân hệ quan tâm", l.Modules?.Replace(",", ", ")));
        lines.Add(Pair("Thời gian liên hệ", ContactTimeLabel(l.ContactTime)));
        lines.Add(Pair("Ngày demo mong muốn", l.PreferredDate));
        var form = l.Type switch { "CALLBACK" => ConsentForm.Callback, "RESOURCE" => ConsentForm.Resource, _ => ConsentForm.Lead };
        var payload = new CrmPayload(
            l.FullName, l.Phone, l.Email, l.JobTitle, l.CompanyName, null, IndustryLabel(l.Industry), null, null, null, null, CompanySize(l.CompanySize),
            Cap(Join("\n", lines.ToArray()), 2000), Cap(l.Requirements, 4000), null,
            AbsoluteUrl(siteUrl, l.LandingPage ?? l.SourcePage), Cap(l.Referrer, 1000), Utm(l.UtmSource, l.UtmMedium, l.UtmCampaign, l.UtmContent, l.UtmTerm),
            // The lead forms have one required checkbox: consent to be contacted about this request. There is no
            // marketing opt-in on them, so marketingConsent stays false; the sentence shown is sent as evidence.
            false, ConsentTexts.For(l.ConsentVersion, form, l.Locale),
            RegisteredAt(l.CreatedAtUtc), $"web-{l.Id}", CampaignTag(l.Campaign) is { } ct ? [Tag(l.Type), ct] : [Tag(l.Type)]);
        return new CrmItem(EndpointFor(l.Type), payload.ExternalRef, payload);
    }

    public static CrmItem FromPartner(CrmPartnerInput a, string siteUrl)
    {
        var lines = new List<string?>
        {
            $"Đăng ký đối tác: {PartnerTypeLabel(a.Type)} · {FormLabel("PARTNER")} {a.Code}",
            Pair("Nghề nghiệp", OccupationLabel(a.Occupation)), Pair("Kinh nghiệm", ExperienceLabel(a.Experience)),
            Pair("KH dự kiến/năm", a.ExpectedCustomers), Pair("Mục tiêu", a.Targets), Pair("Biết đến qua", a.Source),
        };
        var payload = new CrmPayload(
            a.FullName, a.Phone, a.Email, null, a.CompanyName, TaxCode(a.TaxCode), null, null, null, a.Province, null, null,
            Cap(Join("\n", lines.ToArray()), 2000), Cap(a.Note, 4000), null,
            AbsoluteUrl(siteUrl, a.LandingPage ?? a.SourcePage), Cap(a.Referrer, 1000), Utm(a.UtmSource, a.UtmMedium, a.UtmCampaign, a.UtmContent, a.UtmTerm),
            false, ConsentTexts.For(a.ConsentVersion, ConsentForm.Partner, a.Locale),
            RegisteredAt(a.CreatedAtUtc), $"partner-{a.Id}", [Tag("PARTNER")]);
        return new CrmItem("leads", payload.ExternalRef, payload);
    }

    /// <summary>Only with the exam form's (optional, unticked by default) marketing checkbox; otherwise nothing is sent.</summary>
    public static CrmItem? FromCertify(CrmCertifyInput x, string siteUrl)
    {
        if (!x.MarketingConsent) return null;
        var needs = $"{FormLabel("CERTIFY")} Bài đánh giá: {x.ExamTitle} · Kết quả: {x.Percent}% ({(x.Passed ? "đạt" : "chưa đạt")})";
        var payload = new CrmPayload(
            x.FullName, null, x.Email, null, null, null, null, null, null, null, null, null,
            Cap(needs, 2000), null, null, AbsoluteUrl(siteUrl, x.SourcePage), null, null,
            true, ConsentTexts.CertifyMarketing(x.Locale), RegisteredAt(x.CreatedAtUtc), $"certify-{x.AttemptId:D}", [Tag("CERTIFY")]);
        return new CrmItem("leads", payload.ExternalRef, payload);
    }

    // ---- helpers -------------------------------------------------------------------------------------------------

    private static string? Pair(string k, string? v) => string.IsNullOrWhiteSpace(v) ? null : $"{k}: {v}";
    private static string? Join(string sep, params string?[] parts)
    {
        var s = string.Join(sep, parts.Where(p => !string.IsNullOrWhiteSpace(p)));
        return s.Length == 0 ? null : s;
    }
    private static string? Cap(string? s, int max) => s is null ? null : s.Length > max ? s[..max] : s;

    private static CrmUtm? Utm(string? source, string? medium, string? campaign, string? content, string? term) =>
        new[] { source, medium, campaign, content, term }.All(string.IsNullOrWhiteSpace) ? null
            : new CrmUtm(Cap(source, 200), Cap(medium, 200), Cap(campaign, 200), Cap(content, 200), Cap(term, 200));

    /// <summary>Stored pages are paths ("/bang-gia"); the CRM wants the full URL.</summary>
    public static string? AbsoluteUrl(string siteUrl, string? pathOrUrl)
    {
        if (string.IsNullOrWhiteSpace(pathOrUrl)) return null;
        if (Uri.TryCreate(pathOrUrl, UriKind.Absolute, out var u) && (u.Scheme == "https" || u.Scheme == "http")) return Cap(pathOrUrl, 1000);
        return Cap(siteUrl.TrimEnd('/') + (pathOrUrl.StartsWith('/') ? "" : "/") + pathOrUrl, 1000);
    }

    [GeneratedRegex(@"^(\d{10})-?(\d{3})$")] private static partial Regex TaxBranch();
    /// <summary>The website accepts 13 digits with or without the hyphen; the CRM expects "10 digits-3 digits".</summary>
    public static string? TaxCode(string? t)
    {
        if (string.IsNullOrWhiteSpace(t)) return null;
        var m = TaxBranch().Match(t.Trim());
        return m.Success ? $"{m.Groups[1].Value}-{m.Groups[2].Value}" : t.Trim();
    }

    private static readonly Dictionary<string, string> Industries = new()
    {
        ["FDI"] = "Doanh nghiệp FDI", ["MANUFACTURING"] = "Sản xuất", ["CONSTRUCTION"] = "Xây dựng", ["REAL_ESTATE"] = "Bất động sản", ["RETAIL"] = "Bán lẻ",
        ["FNB"] = "F&B – Nhà hàng", ["TECHNOLOGY"] = "Công nghệ", ["EDUCATION"] = "Giáo dục", ["AGRICULTURE"] = "Nông nghiệp", ["HEALTHCARE"] = "Y tế",
        ["SERVICES"] = "Dịch vụ", ["LOGISTICS"] = "Logistics", ["HOSPITALITY"] = "Khách sạn", ["MULTI_BRANCH"] = "Chuỗi nhiều chi nhánh",
        ["GARMENT"] = "Dệt may – da giày", ["FINANCE"] = "Tài chính – ngân hàng – bảo hiểm", ["BPO"] = "BPO – tổng đài", ["SECURITY"] = "Dịch vụ bảo vệ",
        ["PHARMA"] = "Dược phẩm", ["TRANSPORT"] = "Vận tải", ["SOE"] = "Doanh nghiệp nhà nước", ["OTHER"] = "Khác",
    };
    public static string? IndustryLabel(string? code) => code is null ? null : Industries.GetValueOrDefault(code, code);

    private static readonly Dictionary<string, string> Packages = new()
    {
        ["CLOUD_STARTER"] = "On Cloud · Khởi đầu", ["CLOUD_STANDARD"] = "On Cloud · Tiêu chuẩn", ["CLOUD_PROFESSIONAL"] = "On Cloud · Chuyên nghiệp",
        ["CLOUD_ENTERPRISE"] = "On Cloud · Doanh nghiệp", ["ONPREM_STANDARD"] = "On Premise · Tiêu chuẩn", ["ONPREM_PROFESSIONAL"] = "On Premise · Chuyên nghiệp",
        ["ONPREM_ENTERPRISE"] = "On Premise · Doanh nghiệp", ["ONPREM_CUSTOM"] = "On Premise · Tuỳ chỉnh", ["UNSURE"] = "Chưa chắc",
        ["STARTER"] = "On Cloud · Khởi đầu", ["BUSINESS"] = "On Cloud · Tiêu chuẩn", ["PROFESSIONAL"] = "On Cloud · Chuyên nghiệp", ["ENTERPRISE"] = "On Cloud · Doanh nghiệp",
    };
    public static string? PackageLabel(string? code) => code is null ? null : $"{Packages.GetValueOrDefault(code, code)} ({code})";
    public static string? DeploymentLabel(string? d) => d switch { "SAAS" => "On Cloud", "ONPREM" => "On Premise", "UNSURE" => "Cần tư vấn", _ => d };
    public static string? ContactTimeLabel(string? t) => t switch { "ANY" => "Bất kỳ lúc nào", "MORNING" => "Buổi sáng", "AFTERNOON" => "Buổi chiều", "EVENING" => "Buổi tối", _ => t };
    public static string? ResourceLabel(string? r) => r switch
    {
        "hr-digital-checklist" => "Checklist chuyển đổi số quản trị nhân sự (hr-digital-checklist)",
        "payroll-compliance-checklist" => "Checklist tuân thủ tiền lương – BHXH – thuế TNCN (payroll-compliance-checklist)",
        _ => r,
    };
    public static string PartnerTypeLabel(string t) => t switch
    {
        "REFERRAL" => "Giới thiệu khách hàng (REFERRAL)", "COLLABORATOR" => "Cộng tác viên (COLLABORATOR)", "RESELLER" => "Đại lý / Đối tác triển khai (RESELLER)", _ => t,
    };
    public static string? OccupationLabel(string? o) => o switch { "HR" => "Nhân sự", "ACCOUNTING" => "Kế toán", "CONSULTING" => "Tư vấn", "IT" => "Phần mềm / IT", "OTHER" => "Khác", _ => o };
    public static string? ExperienceLabel(string? e) => e switch { "NONE" => "Chưa có", "LT1" => "Dưới 1 năm", "Y1_3" => "1–3 năm", "GT3" => "Trên 3 năm", _ => e };
}

public enum ConsentForm { Lead, Callback, Resource, Partner }

/// <summary>
/// The exact consent sentences shown on the website forms (web/src/content/{vi,en}: pages.form.fields.consent + consentLink,
/// ui.callback.consent, ui.resourceForm.consent, partner form consent; knowledge/quizStrings.ts consentMarketing), keyed by the
/// ConsentVersion stored with the lead. Add a new entry whenever the wording changes and site.consentVersion is bumped.
/// </summary>
public static class ConsentTexts
{
    private static readonly Dictionary<(string Version, ConsentForm Form, string Locale), string> Texts = new()
    {
        [("2026-12-hr1", ConsentForm.Lead, "vi")] = "Tôi đồng ý để xFlow lưu và sử dụng thông tin trên để liên hệ tư vấn theo Chính sách bảo mật.",
        [("2026-12-hr1", ConsentForm.Lead, "en")] = "I agree that xFlow may store and use this information to contact me, under the Privacy policy.",
        [("2026-12-hr1", ConsentForm.Callback, "vi")] = "Tôi đồng ý để xFlow dùng thông tin này để gọi lại tư vấn theo Chính sách bảo mật.",
        [("2026-12-hr1", ConsentForm.Callback, "en")] = "I agree that xFlow may use this information to call me back, under the Privacy policy.",
        [("2026-12-hr1", ConsentForm.Resource, "vi")] = "Tôi đồng ý để xFlow lưu thông tin trên để gửi tài liệu và có thể liên hệ tư vấn theo Chính sách bảo mật.",
        [("2026-12-hr1", ConsentForm.Resource, "en")] = "I agree that xFlow may store this information to send the resource and may contact me, under the Privacy policy.",
        [("2026-12-hr1", ConsentForm.Partner, "vi")] = "Tôi đồng ý để HROnline xử lý thông tin trên nhằm liên hệ về chương trình đối tác, theo chính sách bảo mật.",
        [("2026-12-hr1", ConsentForm.Partner, "en")] = "I agree that HROnline may process the information above to contact me about the partner programme, under the privacy policy.",
    };

    /// <summary>Null for an unknown version: better no text than a sentence the visitor did not see.</summary>
    public static string? For(string? version, ConsentForm form, string? locale) =>
        version is null ? null : Texts.GetValueOrDefault((version.Trim(), form, locale == "en" ? "en" : "vi"));

    /// <summary>Exam form, optional marketing checkbox (Certify ConsentVersion "certify-2026-12").</summary>
    public static string CertifyMarketing(string? locale) => locale == "en"
        ? "Send me HR news and resources from HROnline by e-mail (optional)."
        : "Tôi muốn nhận thông tin, tài liệu nhân sự từ HROnline qua e-mail (không bắt buộc).";
}
