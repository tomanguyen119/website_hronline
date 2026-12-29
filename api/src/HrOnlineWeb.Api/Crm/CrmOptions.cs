namespace HrOnlineWeb.Api.Crm;

/// <summary>
/// xFlow CRM integration settings. Read from the "XFlowCrm" appsettings section, overridden by the flat environment variables
/// XFLOW_CRM_ENABLED, XFLOW_CRM_BASE_URL, XFLOW_CRM_API_KEY and XFLOW_CRM_HMAC_SECRET. The key and secret are never logged,
/// returned by the API or written to the outbox.
/// </summary>
public sealed class CrmOptions
{
    public bool Enabled { get; set; }
    public string? BaseUrl { get; set; }
    public string? ApiKey { get; set; }
    public string? HmacSecret { get; set; }
    /// <summary>Absolute site URL used to turn stored page paths into the full landingPage URL the CRM expects.</summary>
    public string SiteUrl { get; set; } = "https://hronline.vn";
    public int PollSeconds { get; set; } = 15;
    public int BatchSize { get; set; } = 20;
    /// <summary>The CRM allows 60 requests per minute per application by default; the worker stays under it.</summary>
    public int MaxPerMinute { get; set; } = 60;
    /// <summary>An item becomes FAILED after this many attempts that ended in a retryable error.</summary>
    public int MaxAttempts { get; set; } = 8;
    public int TimeoutSeconds { get; set; } = 10;

    /// <summary>Base URL, API key and HMAC secret are all present and the base URL is absolute.</summary>
    public bool Configured => !string.IsNullOrWhiteSpace(ApiKey) && !string.IsNullOrWhiteSpace(HmacSecret)
        && Uri.TryCreate(BaseUrl, UriKind.Absolute, out var u) && (u.Scheme == Uri.UriSchemeHttps || u.Scheme == Uri.UriSchemeHttp);

    public bool Active => Enabled && Configured;

    /// <summary>Why nothing is being sent, for the log and the admin screen. Never contains a key.</summary>
    public string? InactiveReason => !Enabled ? "disabled" : !Configured ? "not_configured" : null;

    public static void Bind(CrmOptions o, IConfiguration cfg)
    {
        cfg.GetSection("XFlowCrm").Bind(o);
        if (cfg["XFLOW_CRM_ENABLED"] is { Length: > 0 } en) o.Enabled = en.Trim().ToLowerInvariant() is "true" or "1" or "yes" or "on";
        if (cfg["XFLOW_CRM_BASE_URL"] is { Length: > 0 } url) o.BaseUrl = url.Trim();
        if (cfg["XFLOW_CRM_API_KEY"] is { Length: > 0 } key) o.ApiKey = key.Trim();
        if (cfg["XFLOW_CRM_HMAC_SECRET"] is { Length: > 0 } secret) o.HmacSecret = secret.Trim();
        if (string.IsNullOrWhiteSpace(cfg["XFlowCrm:SiteUrl"]) && cfg["Certify:SiteUrl"] is { Length: > 0 } site) o.SiteUrl = site;
        o.SiteUrl = o.SiteUrl.TrimEnd('/');
    }
}
