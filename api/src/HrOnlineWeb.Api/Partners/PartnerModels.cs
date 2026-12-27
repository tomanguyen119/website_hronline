using System.Text.RegularExpressions;
using HrOnlineWeb.Api.Leads;

namespace HrOnlineWeb.Api.Partners;

public sealed record PartnerRequest(
    string? Type, string? FullName, string? Phone, string? Email, string? Province, string? CompanyName, string? TaxCode,
    string? Occupation, string? Experience, string? ExpectedCustomers, string? Targets, string? Source, string? Note,
    bool Consent, string? ConsentVersion, string? Locale, string? SourcePage, string? Website, long ElapsedMs,
    string? UtmSource = null, string? UtmMedium = null, string? UtmCampaign = null, string? UtmTerm = null, string? UtmContent = null,
    string? Referrer = null, string? LandingPage = null);

public sealed record PartnerStatusRequest(string? Status, string? Note);

public static partial class PartnerRules
{
    public static readonly string[] Types = ["REFERRAL", "COLLABORATOR", "RESELLER"];
    public static readonly string[] Statuses = ["NEW", "CONTACTED", "APPROVED", "REJECTED"];
    public static readonly string[] Occupations = ["HR", "ACCOUNTING", "CONSULTING", "IT", "OTHER"];
    public static readonly string[] Experiences = ["NONE", "LT1", "Y1_3", "GT3"];
    public static readonly string[] ExpectedCustomers = ["1-5", "6-20", "21-50", "50+", "UNSURE"];
    public static readonly string[] Sources = ["SEARCH", "SOCIAL", "FRIEND", "EVENT", "CUSTOMER", "OTHER"];

    /// <summary>Vietnamese tax code: 10 digits, or 10 + 3 for a dependent unit (with or without a hyphen).</summary>
    [GeneratedRegex(@"^\d{10}(-?\d{3})?$")] public static partial Regex TaxCode();
    [GeneratedRegex(@"[\s().+\-]")] private static partial Regex PhoneStrip();
    [GeneratedRegex(@"^\d{9,15}$")] private static partial Regex PhoneDigits();

    public static Dictionary<string, string> Validate(PartnerRequest r)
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
        var reseller = r.Type == "RESELLER";
        Req("fullName", r.FullName); Max("fullName", r.FullName, 120);
        Req("phone", r.Phone);
        if (!string.IsNullOrWhiteSpace(r.Phone) && (r.Phone.Length > 30 || !PhoneDigits().IsMatch(PhoneStrip().Replace(r.Phone, "")))) e["phone"] = "invalid";
        Req("email", r.Email);
        if (!string.IsNullOrWhiteSpace(r.Email) && (r.Email.Trim().Length > 200 || !LeadRules.EmailRx().IsMatch(r.Email.Trim()))) e["email"] = "invalid";
        Req("province", r.Province); Max("province", r.Province, 100);
        // A reseller signs as a company: legal name and tax code are required; individuals may leave both empty.
        if (reseller) { Req("companyName", r.CompanyName); Req("taxCode", r.TaxCode); }
        Max("companyName", r.CompanyName, 200);
        if (!string.IsNullOrWhiteSpace(r.TaxCode) && !TaxCode().IsMatch(r.TaxCode.Trim())) e["taxCode"] = "invalid";
        OneOf("occupation", r.Occupation, Occupations, true);
        OneOf("experience", r.Experience, Experiences, false);
        OneOf("expectedCustomers", r.ExpectedCustomers, ExpectedCustomers, false);
        OneOf("source", r.Source, Sources, false);
        Max("targets", r.Targets, 300);
        Max("note", r.Note, 2000);
        if (!r.Consent) e["consent"] = "required";
        if (string.IsNullOrWhiteSpace(r.ConsentVersion) || r.ConsentVersion.Length > 30) e["consentVersion"] = "required";
        if (r.Locale is not ("vi" or "en")) e["locale"] = "invalid";
        return e;
    }
}
