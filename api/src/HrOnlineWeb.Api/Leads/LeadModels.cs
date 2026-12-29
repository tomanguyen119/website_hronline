using System.Text.RegularExpressions;

namespace HrOnlineWeb.Api.Leads;

public sealed record LeadRequest(
    string? Type, string? FullName, string? CompanyName, string? JobTitle, string? Phone, string? Email,
    string? Industry, string? CompanySize, string? ActiveProjects, string[]? Modules, string? Requirements,
    string? ContactTime, string? PreferredDate, bool Consent, string? ConsentVersion, string? Locale, string? SourcePage,
    string? Website, long ElapsedMs,
    string? Package, string? LegalEntities, string? LeadSource, string? Resource,
    string? UtmSource, string? UtmMedium, string? UtmCampaign, string? UtmTerm, string? UtmContent, string? Referrer, string? LandingPage,
    string? Branches = null, string? Deployment = null, string? Campaign = null);

public static partial class LeadRules
{
    public static readonly string[] Types = ["CONSULTATION", "DEMO", "QUOTE", "CALLBACK", "RESOURCE"];
    /// <summary>Full forms ask for company, industry, size and modules; CALLBACK (name + phone) and RESOURCE (name + email + company) are short.</summary>
    public static bool IsFullForm(string? type) => type is "CONSULTATION" or "DEMO" or "QUOTE";
    public static readonly string[] Resources = ["hr-digital-checklist", "payroll-compliance-checklist"];
    /// <summary>
    /// On Cloud (CLOUD_*) and On Premise (ONPREM_*) plans. The pre-split codes STARTER, BUSINESS, PROFESSIONAL and ENTERPRISE stay valid
    /// (old links, stored leads); the website maps them to CLOUD_STARTER, CLOUD_STANDARD, CLOUD_PROFESSIONAL and CLOUD_ENTERPRISE.
    /// </summary>
    public static readonly string[] Packages = ["CLOUD_STARTER", "CLOUD_STANDARD", "CLOUD_PROFESSIONAL", "CLOUD_ENTERPRISE",
        "ONPREM_STANDARD", "ONPREM_PROFESSIONAL", "ONPREM_ENTERPRISE", "ONPREM_CUSTOM", "UNSURE",
        "STARTER", "BUSINESS", "PROFESSIONAL", "ENTERPRISE"];
    public static readonly string[] LegalEntityCounts = ["1", "2-3", "4-10", "10+"];
    public static readonly string[] LeadSources = ["WEBSITE", "PRICING_PAGE"];
    /// <summary>Marketing campaigns a lead can be tagged with (web site.campaigns; landing page passes ?campaign=…). Optional on every form.</summary>
    public static readonly string[] Campaigns = ["data-migration", "free-1-year"];
    /// <summary>Set only by POST /api/partners/apply (never accepted from the public lead form).</summary>
    public const string PartnerLeadSource = "PARTNER";
    public static readonly string[] Statuses = ["NEW", "CONTACTED", "QUALIFIED", "DEMO_SCHEDULED", "PROPOSAL_SENT", "NEGOTIATION", "WON", "LOST"];
    public static readonly string[] Industries = ["FDI", "MANUFACTURING", "CONSTRUCTION", "REAL_ESTATE", "RETAIL", "FNB", "TECHNOLOGY", "EDUCATION", "AGRICULTURE", "HEALTHCARE", "SERVICES", "LOGISTICS", "HOSPITALITY", "MULTI_BRANCH", "GARMENT", "FINANCE", "BPO", "SECURITY", "PHARMA", "TRANSPORT", "SOE", "OTHER"];
    /// <summary>Company size buckets, aligned with the xFlow CRM. Legacy values are still accepted from cached pages.</summary>
    public static readonly string[] Sizes = ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+", "1-50", "1001-3000", "3000+"];
    public static readonly string[] BranchCounts = ["1", "2-5", "6-20", "20+"];
    public static readonly string[] Deployments = ["SAAS", "ONPREM", "UNSURE"];
    public static readonly string[] ProjectCounts = ["1-5", "6-20", "21-50", "50+"];
    public static readonly string[] ContactTimes = ["ANY", "MORNING", "AFTERNOON", "EVENING"];
    public static readonly string[] Modules = ["CORE_HR", "ATTENDANCE", "SHIFTS", "REQUESTS", "PAYROLL", "INSURANCE_TAX", "RECRUITMENT", "TRAINING", "PERFORMANCE", "REWARDS", "WORKFLOW", "DOCUMENTS", "ESIGN", "ASSETS", "TASKS", "WORK_REPORTS", "TEAMS", "COMMS", "CALENDAR", "ANALYTICS", "NOCODE", "MOBILE", "AI"];
    public static readonly string[] ActivityTypes = ["CALL", "EMAIL", "MEETING", "NOTE"];
    public const long MinFillMs = 2000;

    [GeneratedRegex(@"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")] public static partial Regex EmailRx();
    [GeneratedRegex(@"[\s().+\-]")] private static partial Regex PhoneStrip();
    [GeneratedRegex(@"^\d{9,15}$")] private static partial Regex PhoneDigits();
    [GeneratedRegex(@"[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]")] private static partial Regex ControlChars();

    /// <summary>Trims, removes control characters and caps length. Output is still treated as untrusted (HTML-encoded on display).</summary>
    public static string? Clean(string? s, int max)
    {
        if (s is null) return null;
        var t = ControlChars().Replace(s, "").Trim();
        if (t.Length == 0) return null;
        return t.Length > max ? t[..max] : t;
    }

    public static Dictionary<string, string> Validate(LeadRequest r)
    {
        var e = new Dictionary<string, string>();
        void Req(string field, string? v) { if (string.IsNullOrWhiteSpace(v)) e[field] = "required"; }
        void Max(string field, string? v, int n) { if (v is not null && v.Trim().Length > n) e[field] = "too_long"; }
        void OneOf(string field, string? v, string[] allowed, bool required)
        {
            if (string.IsNullOrWhiteSpace(v)) { if (required) e[field] = "required"; }
            else if (!allowed.Contains(v)) e[field] = "invalid";
        }

        OneOf("type", r.Type, Types, true);
        var full = IsFullForm(r.Type);
        var callback = r.Type == "CALLBACK";
        var resource = r.Type == "RESOURCE";
        Req("fullName", r.FullName); Max("fullName", r.FullName, 120);
        if (!callback) Req("companyName", r.CompanyName);
        Max("companyName", r.CompanyName, 200);
        Max("jobTitle", r.JobTitle, 120);
        if (!resource) Req("phone", r.Phone);
        if (!string.IsNullOrWhiteSpace(r.Phone) && (r.Phone.Length > 30 || !PhoneDigits().IsMatch(PhoneStrip().Replace(r.Phone, "")))) e["phone"] = "invalid";
        if (!callback) Req("email", r.Email);
        if (!string.IsNullOrWhiteSpace(r.Email) && (r.Email.Trim().Length > 200 || !EmailRx().IsMatch(r.Email.Trim()))) e["email"] = "invalid";
        OneOf("industry", r.Industry, Industries, full);
        OneOf("companySize", r.CompanySize, Sizes, full);
        OneOf("activeProjects", r.ActiveProjects, ProjectCounts, false);
        OneOf("contactTime", r.ContactTime, ContactTimes, false);
        OneOf("package", r.Package, Packages, r.Type == "QUOTE");
        OneOf("legalEntities", r.LegalEntities, LegalEntityCounts, false);
        OneOf("branches", r.Branches, BranchCounts, false);
        OneOf("deployment", r.Deployment, Deployments, r.Type == "QUOTE");
        OneOf("leadSource", r.LeadSource, LeadSources, false);
        OneOf("resource", r.Resource, Resources, resource);
        OneOf("campaign", r.Campaign, Campaigns, false);
        if (r.Modules is null || r.Modules.Length == 0) { if (full) e["modules"] = "required"; }
        else if (r.Modules.Length > Modules.Length || r.Modules.Any(m => !Modules.Contains(m))) e["modules"] = "invalid";
        Max("requirements", r.Requirements, 2000);
        if (!string.IsNullOrWhiteSpace(r.PreferredDate) && !DateOnly.TryParseExact(r.PreferredDate, "yyyy-MM-dd", out _)) e["preferredDate"] = "invalid";
        if (!r.Consent) e["consent"] = "required";
        if (string.IsNullOrWhiteSpace(r.ConsentVersion) || r.ConsentVersion.Length > 30) e["consentVersion"] = "required";
        if (r.Locale is not ("vi" or "en")) e["locale"] = "invalid";
        return e;
    }
}
