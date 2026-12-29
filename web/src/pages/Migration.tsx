import { ArrowRight, Building2, CheckCircle2, FileSpreadsheet, FileText, History, Landmark, Network, RefreshCw, ScrollText, ShieldCheck, Sheet, UserRound, Wallet, CalendarCheck, Handshake, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { campaignActive, campaignUntil, site } from '../config/site';
import { CheckList, Container, FaqList, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';

const forIcons = [RefreshCw, Sheet, History];
const scopeIcons = [UserRound, Network, ScrollText, CalendarCheck, Wallet, Landmark, FileSpreadsheet, FileText];
const commitIcons = [Building2, Handshake, ShieldCheck];

/** /chuyen-doi-du-lieu-mien-phi – campaign landing page (site.campaigns.dataMigration). The CTA opens the consultation form tagged with the campaign. */
export function Migration({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = c.pricing.migration;
  const camp = site.campaigns.dataMigration;
  const until = campaignActive(camp) ? campaignUntil(camp, locale) : '';
  const formHref = `${path('consultation')}?campaign=${camp.key}`;
  // Short labels for the hero visual only (the full wording is in the sections below).
  const v = locale === 'vi'
    ? { from: 'Dữ liệu đang ở', to: 'Sang HROnline', steps: ['Khảo sát', 'Xuất file', 'Ghép & làm sạch', 'Đối chiếu', 'Chuyển hẳn'], sources: ['Phần mềm nhân sự khác', 'Excel / Google Sheets', 'HROnline phiên bản cũ'] }
    : { from: 'Your data today', to: 'Into HROnline', steps: ['Review', 'Export', 'Map & clean', 'Reconcile', 'Go live'], sources: ['Another HR software', 'Excel / Google Sheets', 'Older HROnline version'] };
  const sources = v.sources.map((label, i) => ({ label, I: forIcons[i] ?? RefreshCw }));
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={t.eyebrow} title={t.title} lead={t.lead} accent={t.titleAccent}
        aside={
          <div className="relative rounded-3xl border border-line bg-white p-5 shadow-float sm:p-7" data-testid="migration-visual">
            <h2 className="text-eyebrow font-semibold uppercase text-accent-700">{t.asideTitle}</h2>
            {/* From → to: the three starting points of the programme flow into one HROnline data set. */}
            <div className="mt-5 grid items-center gap-3 sm:grid-cols-[1fr_auto_1.1fr]">
              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-soft">{v.from}</p>
                <ul className="space-y-2">
                  {sources.map(({ I, label }) => (
                    <li key={label} className="flex items-center gap-2.5 rounded-xl border border-line bg-canvas px-3 py-2.5 text-[13.5px] font-medium leading-snug text-ink">
                      <I className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{label}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mx-auto flex h-9 w-9 rotate-90 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow sm:rotate-0" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
              <div className="rounded-2xl bg-navy p-4 text-white">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-accent-300">{v.to}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {t.scope.slice(0, 6).map(x => (
                    <li key={x.title} className="flex items-center gap-2 text-[13.5px] leading-snug text-white/90"><CheckCircle2 className="h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{x.title}</li>
                  ))}
                </ul>
              </div>
            </div>
            {/* The five steps as a rail: every step is confirmed before the next one. */}
            <div className="mt-6 rounded-2xl border border-line bg-tint/60 p-4">
              <p className="text-[13px] font-semibold text-ink">{t.stepsTitle}</p>
              <ol className="relative mt-3 grid grid-cols-5 gap-1">
                <span className="absolute left-[10%] right-[10%] top-[13px] h-[2px] rounded-full bg-gradient-to-r from-brand-600 to-accent-500" aria-hidden="true" />
                {t.steps.map((st, i) => (
                  <li key={st.title} className="relative flex flex-col items-center text-center">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full text-[12.5px] font-bold ring-4 ring-white ${i === t.steps.length - 1 ? 'bg-accent-600 text-white' : 'bg-brand-600 text-white'}`} aria-hidden="true">{i + 1}</span>
                    <span className="mt-2 text-[11.5px] font-medium leading-tight text-ink-muted">{v.steps[i] ?? st.title}</span>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="mt-5 grid gap-2">
              {t.aside.map(a => (
                <li key={a} className="flex gap-2.5 text-[14px] leading-snug text-ink"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{a}</li>
              ))}
            </ul>
            {until && <p className="mt-5 border-t border-line pt-4 text-[14px] text-ink-muted"><span className="font-semibold text-ink">{t.untilLabel}:</span> {until}</p>}
          </div>
        }>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={formHref} size="lg" event="click_campaign_hero" arrow>{t.heroCta}</LinkButton>
          <a href="#h-mig-steps" className="inline-flex h-12 items-center justify-center rounded-xl border border-brand-300 bg-white px-5 text-[15px] font-semibold text-brand-700 transition-colors hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">{t.heroSecondary}</a>
        </div>
      </PageHero>

      <Section tone="canvas" labelledBy="h-mig-for">
        <SectionHead eyebrow={t.forEyebrow} title={t.forTitle} lead={t.forLead} id="h-mig-for" />
        <ul className="grid gap-5 md:grid-cols-3">
          {t.forItems.map((x, i) => { const I = forIcons[i] ?? RefreshCw; return (
            <li key={x.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-brand-700" aria-hidden="true"><I className="h-5 w-5" /></span>
              <h3 className="mt-4 text-h4 font-semibold text-ink">{x.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{x.text}</p>
            </li>
          ); })}
        </ul>
      </Section>

      <Section labelledBy="h-mig-scope">
        <SectionHead eyebrow={t.scopeEyebrow} title={t.scopeTitle} lead={t.scopeLead} id="h-mig-scope" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.scope.map((x, i) => { const I = scopeIcons[i] ?? FileText; return (
            <li key={x.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <I className="h-5 w-5 text-brand-600" aria-hidden="true" />
              <h3 className="mt-3 text-[16px] font-semibold text-ink">{x.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{x.text}</p>
            </li>
          ); })}
        </ul>
      </Section>

      <Section tone="tint" labelledBy="h-mig-steps">
        <SectionHead eyebrow={t.stepsEyebrow} title={t.stepsTitle} lead={t.stepsLead} id="h-mig-steps" />
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {t.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[14px] font-bold text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-3 text-h4 font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
              {i === 2 && (
                <Link to={path('agent:sys.setup')} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-brand-700 underline-offset-4 hover:underline">
                  {t.agentLink}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-navy p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[clamp(1.3rem,1.05rem+0.9vw,1.7rem)] font-semibold leading-snug tracking-[-0.02em]">{t.midTitle}</p>
            <p className="mt-2 text-[15.5px] leading-relaxed text-white/80">{t.midText}</p>
          </div>
          <LinkButton to={formHref} size="lg" variant="light" event="click_campaign_steps" arrow className="shrink-0">{t.heroCta}</LinkButton>
        </div>
      </Section>

      <Section labelledBy="h-mig-commit">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <SectionHead eyebrow={t.commitEyebrow} title={t.commitTitle} id="h-mig-commit" />
            <ul className="space-y-4">
              {t.commits.map((x, i) => { const I = commitIcons[i] ?? ShieldCheck; return (
                <li key={x.title} className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand-700" aria-hidden="true"><I className="h-5 w-5" /></span>
                  <div className="min-w-0"><h3 className="text-[16.5px] font-semibold text-ink">{x.title}</h3><p className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{x.text}</p></div>
                </li>
              ); })}
            </ul>
          </div>
          <aside aria-labelledby="h-mig-terms" className="self-start rounded-2xl border border-accent-200 bg-mint p-6 sm:p-7" data-testid="migration-terms">
            <h2 id="h-mig-terms" className="flex items-center gap-2 text-h4 font-semibold text-ink"><Lock className="h-5 w-5 text-accent-700" aria-hidden="true" />{t.termsTitle}</h2>
            <CheckList items={until ? [...t.terms, `${t.untilLabel}: ${until}`] : t.terms} className="mt-4" />
            <div className="mt-6"><LinkButton to={formHref} event="click_campaign_terms" arrow>{t.heroCta}</LinkButton></div>
          </aside>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-mig-faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="FAQ" title={t.faqTitle} id="h-mig-faq" className="!mb-0" />
          <FaqList faq={t.faq} />
        </div>
      </Section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="h-mig-cta">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-7 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 id="h-mig-cta" className="text-h2 font-bold text-white">{t.ctaTitle}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">{t.ctaText}</p>
            </div>
            <LinkButton to={formHref} size="lg" variant="light" event="click_campaign_footer" arrow className="shrink-0">{t.heroCta}</LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
