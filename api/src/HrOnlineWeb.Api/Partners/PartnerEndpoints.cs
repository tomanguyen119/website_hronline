using System.Security.Claims;
using HrOnlineWeb.Api.Crm;
using HrOnlineWeb.Api.Data;
using HrOnlineWeb.Api.Email;
using HrOnlineWeb.Api.Leads;
using HrOnlineWeb.Api.Security;
using Dapper;
using Microsoft.Extensions.Options;

namespace HrOnlineWeb.Api.Partners;

/// <summary>
/// Partner programme: public application form (POST /api/partners/apply) and the admin list / status change.
/// Each application also creates a web.Lead (Type CONSULTATION, LeadSource PARTNER) so sales see it in the usual lead list.
/// </summary>
public static class PartnerEndpoints
{
    public static void MapPartnerEndpoints(this WebApplication app)
    {
        app.MapPost("/api/partners/apply", ApplyAsync).RequireRateLimiting("lead").DisableAntiforgery();
        // Same access rule as the lead list: any signed-in admin account (ADMIN or SALES).
        var g = app.MapGroup("/api/admin/partners").RequireAuthorization();
        g.MapGet("", ListAsync);
        g.MapPost("/{id:long}/status", SetStatusAsync);
    }

    private static async Task<IResult> ApplyAsync(PartnerRequest? r, HttpContext http, Db db, IpHasher ipHasher, IOptions<EmailOptions> emailOptions, IOptions<CrmOptions> crmOptions, ILogger<PartnerRequest> log, CancellationToken ct)
    {
        if (r is null) return Results.BadRequest(new { success = false, errors = new { form = "invalid" } });
        if (!string.IsNullOrEmpty(r.Website) || r.ElapsedMs < LeadRules.MinFillMs)
        {
            log.LogInformation("Partner application rejected by anti-spam (honeypot: {Hp}, elapsed: {Ms}ms)", !string.IsNullOrEmpty(r.Website), r.ElapsedMs);
            return Results.BadRequest(new { success = false, errors = new { form = "rejected" } });
        }
        var errors = PartnerRules.Validate(r);
        if (errors.Count > 0) return Results.BadRequest(new { success = false, errors });

        var now = DateTime.UtcNow;
        var p = new
        {
            type = r.Type, fullName = LeadRules.Clean(r.FullName, 120), phone = LeadRules.Clean(r.Phone, 30), email = LeadRules.Clean(r.Email, 200)?.ToLowerInvariant(),
            province = LeadRules.Clean(r.Province, 100), companyName = LeadRules.Clean(r.CompanyName, 200), taxCode = LeadRules.Clean(r.TaxCode, 14),
            occupation = r.Occupation, experience = r.Experience, expectedCustomers = r.ExpectedCustomers, targets = LeadRules.Clean(r.Targets, 300),
            source = r.Source, note = LeadRules.Clean(r.Note, 2000), locale = r.Locale, sourcePage = LeadRules.Clean(r.SourcePage, 300),
            landingPage = LeadRules.Clean(r.LandingPage, 300), referrer = LeadRules.Clean(r.Referrer, 500), utmSource = LeadRules.Clean(r.UtmSource, 100),
            utmMedium = LeadRules.Clean(r.UtmMedium, 100), utmCampaign = LeadRules.Clean(r.UtmCampaign, 150), utmTerm = LeadRules.Clean(r.UtmTerm, 150),
            utmContent = LeadRules.Clean(r.UtmContent, 150), consentVersion = r.ConsentVersion!.Trim(), consentAt = now,
            ipHash = ipHasher.Hash(http.Connection.RemoteIpAddress?.ToString()), userAgent = LeadRules.Clean(http.Request.Headers.UserAgent.ToString(), 300), createdAt = now,
        };
        var summary = string.Join("\n", new[]
        {
            $"Đăng ký đối tác: {p.type}", $"Tỉnh/thành: {p.province}", $"Nghề nghiệp: {p.occupation}",
            p.taxCode is null ? null : $"MST: {p.taxCode}", p.experience is null ? null : $"Kinh nghiệm: {p.experience}",
            p.expectedCustomers is null ? null : $"KH dự kiến/năm: {p.expectedCustomers}", p.targets is null ? null : $"Mục tiêu: {p.targets}",
            p.source is null ? null : $"Nguồn: {p.source}", p.note,
        }.Where(x => !string.IsNullOrEmpty(x)));
        if (summary.Length > 2000) summary = summary[..2000];

        await using var c = await db.OpenAsync(ct);
        await using var tx = c.BeginTransaction();
        var leadSeq = await c.ExecuteScalarAsync<int>("SELECT NEXT VALUE FOR web.LeadCodeSeq", transaction: tx);
        var leadCode = $"LD-{now:yyyy}-{leadSeq:D6}";
        var leadId = await c.ExecuteScalarAsync<long>("""
            INSERT INTO web.Lead (Code, Type, FullName, CompanyName, Phone, Email, Requirements, Locale, SourcePage, LandingPage, Referrer,
              UtmSource, UtmMedium, UtmCampaign, UtmTerm, UtmContent, ConsentVersion, ConsentAt, IpHash, UserAgent, CreatedAt, UpdatedAt, LeadSource)
            OUTPUT INSERTED.Id
            VALUES (@leadCode, 'CONSULTATION', @fullName, @companyName, @phone, @email, @summary, @locale, @sourcePage, @landingPage, @referrer,
              @utmSource, @utmMedium, @utmCampaign, @utmTerm, @utmContent, @consentVersion, @consentAt, @ipHash, @userAgent, @createdAt, @createdAt, @leadSource)
            """, new { leadCode, p.fullName, p.companyName, p.phone, p.email, summary, p.locale, p.sourcePage, p.landingPage, p.referrer, p.utmSource, p.utmMedium,
                p.utmCampaign, p.utmTerm, p.utmContent, p.consentVersion, p.consentAt, p.ipHash, p.userAgent, p.createdAt, leadSource = LeadRules.PartnerLeadSource }, tx);

        var seq = await c.ExecuteScalarAsync<int>("SELECT NEXT VALUE FOR web.PartnerCodeSeq", transaction: tx);
        var code = $"DT-{now:yyyy}-{seq:D6}";
        var appId = await c.ExecuteScalarAsync<long>("""
            INSERT INTO web.PartnerApplication (Code, Type, FullName, Phone, Email, Province, CompanyName, TaxCode, Occupation, Experience, ExpectedCustomers,
              Targets, Source, Note, LeadId, Locale, SourcePage, LandingPage, Referrer, UtmSource, UtmMedium, UtmCampaign, ConsentVersion, ConsentAt, IpHash, UserAgent, CreatedAt, UpdatedAt)
            OUTPUT INSERTED.Id
            VALUES (@code, @type, @fullName, @phone, @email, @province, @companyName, @taxCode, @occupation, @experience, @expectedCustomers,
              @targets, @source, @note, @leadId, @locale, @sourcePage, @landingPage, @referrer, @utmSource, @utmMedium, @utmCampaign, @consentVersion, @consentAt, @ipHash, @userAgent, @createdAt, @createdAt)
            """, new { code, p.type, p.fullName, p.phone, p.email, p.province, p.companyName, p.taxCode, p.occupation, p.experience, p.expectedCustomers,
                p.targets, p.source, p.note, leadId, p.locale, p.sourcePage, p.landingPage, p.referrer, p.utmSource, p.utmMedium, p.utmCampaign, p.consentVersion, p.consentAt, p.ipHash, p.userAgent, p.createdAt }, tx);
        await c.ExecuteAsync("INSERT INTO web.LeadActivity (LeadId, Type, ToStatus, Note) VALUES (@leadId, 'CREATED', 'NEW', @note)",
            new { leadId, note = $"PARTNER · {p.type} · {code}" }, tx);

        // One CRM item per application (externalRef partner-<id>), linked to the partner lead so its badge shows the sync status.
        var crm = CrmMapper.FromPartner(new CrmPartnerInput(appId, code, p.type!, p.fullName, p.phone, p.email, p.province, p.companyName, p.taxCode, p.occupation,
            p.experience, p.expectedCustomers, p.targets, p.source, p.note, p.locale!, p.sourcePage, p.landingPage, p.referrer, p.utmSource, p.utmMedium,
            p.utmCampaign, p.utmTerm, p.utmContent, p.consentVersion, now), crmOptions.Value.SiteUrl);
        await CrmOutbox.EnqueueAsync(c, tx, CrmOutbox.Partner, appId.ToString(), leadId, crm);

        // Sales are notified; the applicant gets the on-page confirmation (the customer lead e-mail would not fit a partner).
        var o = emailOptions.Value;
        if (o.Enabled)
        {
            var d = new LeadEmailData(leadCode, "PARTNER", p.fullName!, p.companyName, null, p.phone, p.email, null, null, null, null, summary, null, null,
                p.locale!, p.sourcePage, p.utmSource, p.utmCampaign, now, LeadSource: LeadRules.PartnerLeadSource);
            var sales = EmailTemplates.Sales(d, o.AdminUrl);
            foreach (var to in o.SalesRecipients.Where(x => !string.IsNullOrWhiteSpace(x)))
                await c.ExecuteAsync("INSERT INTO web.EmailOutbox (LeadId, Kind, ToAddress, Subject, BodyHtml) VALUES (@leadId, 'SALES', @to, @Subject, @Html)",
                    new { leadId, to = to.Trim(), sales.Subject, sales.Html }, tx);
        }
        await tx.CommitAsync(ct);
        log.LogInformation("Partner application {Code} created ({Type}), lead {Lead}", code, p.type, leadCode);
        return Results.Ok(new { success = true, data = new { code, leadCode } });
    }

    private static async Task<IResult> ListAsync(Db db, string? type, string? status, int page = 1, int pageSize = 25)
    {
        if (type is not null && !PartnerRules.Types.Contains(type)) return Results.BadRequest(new { success = false, error = "invalid_type" });
        if (status is not null && !PartnerRules.Statuses.Contains(status)) return Results.BadRequest(new { success = false, error = "invalid_status" });
        page = Math.Max(1, page); pageSize = Math.Clamp(pageSize, 1, 100);
        await using var c = await db.OpenAsync();
        const string where = "WHERE (@type IS NULL OR a.Type = @type) AND (@status IS NULL OR a.Status = @status)";
        var args = new { type, status, skip = (page - 1) * pageSize, take = pageSize };
        var total = await c.ExecuteScalarAsync<int>($"SELECT COUNT(*) FROM web.PartnerApplication a {where}", args);
        var items = await c.QueryAsync($"""
            SELECT a.Id AS id, a.Code AS code, a.Type AS type, a.Status AS status, a.FullName AS fullName, a.Phone AS phone, a.Email AS email,
                   a.Province AS province, a.CompanyName AS companyName, a.TaxCode AS taxCode, a.Occupation AS occupation, a.Experience AS experience,
                   a.ExpectedCustomers AS expectedCustomers, a.Targets AS targets, a.Source AS source, a.Note AS note, a.StatusNote AS statusNote,
                   a.Locale AS locale, a.CreatedAt AS createdAt, a.StatusChangedAt AS statusChangedAt, u.DisplayName AS statusChangedBy,
                   l.Id AS leadId, l.Code AS leadCode
            FROM web.PartnerApplication a LEFT JOIN web.Lead l ON l.Id = a.LeadId LEFT JOIN web.AdminUser u ON u.Id = a.StatusChangedById {where}
            ORDER BY a.CreatedAt DESC, a.Id DESC OFFSET @skip ROWS FETCH NEXT @take ROWS ONLY
            """, args);
        var counts = await c.QueryAsync("SELECT Status AS status, COUNT(*) AS count FROM web.PartnerApplication GROUP BY Status");
        return Results.Ok(new { success = true, data = new { total, page, pageSize, items, counts } });
    }

    private static async Task<IResult> SetStatusAsync(long id, PartnerStatusRequest r, ClaimsPrincipal user, Db db)
    {
        if (r.Status is null || !PartnerRules.Statuses.Contains(r.Status)) return Results.BadRequest(new { success = false, errors = new { status = "invalid" } });
        var note = LeadRules.Clean(r.Note, 2000);
        var actor = int.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!);
        await using var c = await db.OpenAsync();
        await using var tx = c.BeginTransaction();
        var cur = await c.QuerySingleOrDefaultAsync<(string Status, long? LeadId)>("SELECT Status, LeadId FROM web.PartnerApplication WITH (UPDLOCK) WHERE Id = @id", new { id }, tx);
        if (cur == default) return Results.NotFound(new { success = false, error = "not_found" });
        await c.ExecuteAsync("""
            UPDATE web.PartnerApplication SET Status = @s, StatusNote = COALESCE(@note, StatusNote), StatusChangedById = @actor, StatusChangedAt = SYSUTCDATETIME(), UpdatedAt = SYSUTCDATETIME()
            WHERE Id = @id
            """, new { s = r.Status, note, actor, id }, tx);
        // Keep the partner history on the linked lead, where sales already look.
        if (cur.LeadId is long leadId)
            await c.ExecuteAsync("INSERT INTO web.LeadActivity (LeadId, Type, Note, ActorId) VALUES (@leadId, 'NOTE', @n, @actor)",
                new { leadId, n = $"Đối tác: {cur.Status} → {r.Status}{(note is null ? "" : " · " + note)}", actor }, tx);
        await tx.CommitAsync();
        var row = await c.QuerySingleAsync("SELECT Id AS id, Code AS code, Status AS status, StatusNote AS statusNote, StatusChangedAt AS statusChangedAt FROM web.PartnerApplication WHERE Id = @id", new { id });
        return Results.Ok(new { success = true, data = row });
    }
}
