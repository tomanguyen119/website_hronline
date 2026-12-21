import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, CalendarDays, Check, Cloud, Flame, HeartHandshake, Lightbulb, Mail, MapPin, Phone, Scale, Sparkles, Target } from 'lucide-react';
import { agentKeys, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { site, telHref } from '../config/site';
import { Container, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { ShotFrame } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TocDesktop, TocMobile } from '../components/content/ReadingKit';
import { editorial, headingIds } from '../components/content/strings';

const valueIcons = [Flame, HeartHandshake, Scale, Lightbulb];

/** /gioi-thieu */
export function About({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const a = c.pages.about;
  const t = editorial(locale);
  const { phone, email } = site.contact;
  const facts = [
    { icon: CalendarDays, value: site.legalEntity.foundingDate, label: t.founded },
    { icon: Building2, value: site.legalEntity.short, label: t.developer },
    { icon: Cloud, value: t.deploymentValue, label: t.deployment },
    { icon: Sparkles, value: String(agentKeys.length), label: t.aiAgents },
  ];
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={a.eyebrow} title={a.title} lead={a.lead}
        aside={<ShotFrame id="home" priority sizes="(min-width: 1024px) 640px, 100vw" />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('product')} arrow>{c.ui.nav.productOverview}</LinkButton>
          <LinkButton to={path('customers')} variant="outline">{c.ui.nav.customers}</LinkButton>
        </div>
      </PageHero>

      <section aria-label={t.facts} className="border-b border-slate-200 bg-white">
        <Container>
          <ul className="grid grid-cols-2 divide-slate-200 lg:grid-cols-4 lg:divide-x">
            {facts.map(({ icon: I, value, label }, i) => (
              <li key={label} className={`flex items-center gap-4 py-6 sm:py-8 lg:px-8 lg:first:pl-0 ${i % 2 ? 'pl-4 sm:pl-6' : 'pr-4'} lg:pr-0`}>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand-100 sm:flex"><I className="h-5 w-5" aria-hidden="true" /></span>
                <div className="flex min-w-0 flex-col-reverse">
                  <span className="mt-0.5 text-[13px] text-ink-muted">{label}</span>
                  <span className="font-display text-[20px] font-extrabold leading-tight text-ink sm:text-[24px]">{value}</span>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section labelledBy="h-story">
        <SectionHead title={a.storyTitle} id="h-story" />
        {/* Timeline: vertical on phones, horizontal rail from lg. */}
        <ol className="relative grid gap-0 lg:grid-cols-6 lg:gap-5">
          <span className="absolute bottom-3 left-[11px] top-3 w-px bg-gradient-to-b from-brand-200 via-brand-200 to-accent-300 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[11px] lg:h-px lg:w-auto lg:bg-gradient-to-r" aria-hidden="true" />
          {a.timeline.map((s, i) => {
            const now = i === a.timeline.length - 1;
            return (
              <li key={s.year} className="relative pb-8 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10">
                <span className={`absolute left-0 top-0.5 h-[23px] w-[23px] rounded-full border-[5px] ring-4 ring-white lg:top-0 ${now ? 'border-accent-600 bg-white' : 'border-brand-200 bg-brand'}`} aria-hidden="true" />
                <p className={`font-display text-[26px] font-extrabold leading-none ${now ? 'text-accent-700' : 'text-brand'}`}>{s.year}</p>
                <h3 className="mt-2 font-display text-[16.5px] font-bold leading-snug text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="canvas" labelledBy="h-vision">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
            <div className="relative">
              <Target className="h-7 w-7 text-accent-300" aria-hidden="true" />
              <h2 id="h-vision" className="mt-5 font-display text-[26px] font-bold sm:text-[30px]">{a.visionTitle}</h2>
              <p className="mt-4 font-display text-[19px] font-semibold leading-relaxed text-white/85 sm:text-[21px]">{a.vision}</p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-8 ring-1 ring-slate-200 sm:p-10">
            <Check className="h-7 w-7 text-accent-700" aria-hidden="true" />
            <h2 className="mt-5 font-display text-[26px] font-bold text-ink sm:text-[30px]">{a.missionTitle}</h2>
            <ul className="mt-5 divide-y divide-slate-100">
              {a.mission.map((m, i) => (
                <li key={m} className="flex gap-4 py-3.5 text-[16px] leading-relaxed text-ink">
                  <span className="font-display text-[13px] font-extrabold tabular-nums leading-7 text-accent-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="h-values">
        <SectionHead title={a.valuesTitle} id="h-values" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => {
            const I = valueIcons[i % valueIcons.length];
            return (
              <li key={v.title} className="group h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:shadow-card hover:ring-brand/30">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand-100 transition group-hover:bg-brand group-hover:text-white"><I className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-5 font-display text-[18px] font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{v.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-24" aria-labelledby="h-awards">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="h-awards" className="font-display text-[28px] font-bold sm:text-[36px]">{a.awardsTitle}</h2>
              <ul className="mt-8 space-y-3">
                {a.awards.map(w => (
                  <li key={w} className="flex items-center gap-4 rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10 sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-300"><Award className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="text-[15.5px] font-medium leading-snug">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[28px] font-bold sm:text-[36px]">{a.companyTitle}</h2>
              <p className="mt-8 font-display text-[18px] font-bold">{locale === 'vi' ? site.legalEntity.name : site.legalEntity.nameEn}</p>
              <ul className="mt-5 space-y-3.5">{site.offices.map(o => <li key={o.vi} className="flex gap-3 text-[15px] leading-relaxed text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</li>)}</ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={telHref(phone)} className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-[15px] font-semibold text-navy hover:bg-brand-50"><Phone className="h-4 w-4" aria-hidden="true" />{t.hotline} {phone}</a>
                <a href={`mailto:${email}`} className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[15px] font-semibold text-white ring-1 ring-white/30 hover:bg-white/10"><Mail className="h-4 w-4" aria-hidden="true" />{email}</a>
              </div>
              <p className="mt-8 text-[14px] text-white/60">{c.ui.footer.poweredBy} <span className="font-semibold text-white">{site.developer}</span></p>
            </div>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

/** Legal page: numbered sections, sticky contents on desktop, collapsible on mobile, ~70ch measure. */
export function Privacy({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const l = c.legal;
  const t = editorial(locale);
  const titles = l.sections.map(s => s.title.replace(/^\d+[.)]\s*/, ''));
  const ids = headingIds(titles);
  const toc = titles.map((text, i) => ({ id: ids[i], text }));
  const { phone, email } = site.contact;
  return (
    <>
      <header className="relative overflow-hidden border-b border-slate-200 bg-canvas pb-12 pt-8 sm:pb-16 sm:pt-10">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <h1 className="max-w-[22ch] font-display text-[30px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[44px]">{l.title}</h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-ink-muted sm:text-[18px]">{l.intro}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-muted ring-1 ring-slate-200">
            <CalendarDays className="h-4 w-4 text-ink-soft" aria-hidden="true" />{l.updatedLabel}: <span className="font-mono text-ink">{site.consentVersion}</span>
          </p>
        </Container>
      </header>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28"><TocDesktop items={toc} title={t.contents} /></div>
          </aside>
          <div className="min-w-0 max-w-[720px]">
            <div className="mb-10"><TocMobile items={toc} title={t.contents} count={locale === 'vi' ? `${toc.length} mục` : `${toc.length} sections`} /></div>
            {l.sections.map((s, i) => (
              <section key={s.title} aria-labelledby={ids[i]} className="border-t border-slate-200 py-9 first:border-t-0 first:pt-0">
                <h2 id={ids[i]} className="flex scroll-mt-28 gap-3 font-display text-[21px] font-bold leading-snug text-ink sm:text-[24px]">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-[14px] font-extrabold tabular-nums text-brand ring-1 ring-brand-100" aria-hidden="true">{i + 1}</span>
                  <span>{titles[i]}</span>
                </h2>
                <div className="sm:pl-11">
                  {s.paragraphs?.map(p => <p key={p} className="mt-4 text-[16.5px] leading-[1.8] text-slate-800">{p}</p>)}
                  {s.items && (
                    <ul className="mt-4 space-y-3">
                      {s.items.map(it => <li key={it} className="relative pl-6 text-[16.5px] leading-[1.75] text-slate-800"><span className="absolute left-0.5 top-[0.72em] h-1.5 w-1.5 rounded-full bg-accent-600" aria-hidden="true" />{it}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            <aside className="mt-6 rounded-2xl bg-canvas p-6 ring-1 ring-slate-200 sm:p-8" aria-label={t.legalContact}>
              <p className="font-display text-[18px] font-bold text-ink">{t.legalContact}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{t.legalContactText}</p>
              <p className="mt-1 text-[14px] text-ink-soft">{locale === 'vi' ? site.legalEntity.name : site.legalEntity.nameEn}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={telHref(phone)} className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-[15px] font-semibold text-white hover:bg-brand-700"><Phone className="h-4 w-4" aria-hidden="true" />{t.hotline} {phone}</a>
                <a href={`mailto:${email}`} className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[15px] font-semibold text-ink hover:border-brand hover:text-brand"><Mail className="h-4 w-4" aria-hidden="true" />{email}</a>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </>
  );
}

export function NotFound() {
  const { c, path } = useLocale();
  const links = c.pages.notFoundLinks;
  const label = (id: string) => (id === 'features' ? c.ui.nav.allFeatures : id === 'pricing' ? c.ui.nav.pricing : id === 'insights' ? c.ui.nav.insights : c.ui.nav.contact);
  return (
    <section className="relative overflow-hidden bg-canvas">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
      <Container className="relative py-20 text-center sm:py-28">
        <p className="font-display text-[88px] font-extrabold leading-none tracking-tight text-brand/90 sm:text-[120px]">404</p>
        <h1 className="mt-4 font-display text-[28px] font-bold text-ink sm:text-[36px]">{c.ui.notFound.title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-[17px] text-ink-muted">{c.ui.notFound.text}</p>
        <div className="mt-8"><LinkButton to={path('home')} size="lg">{c.ui.cta.backHome}</LinkButton></div>
        <p className="mt-12 text-[12.5px] font-bold uppercase tracking-[0.14em] text-ink-soft">{c.ui.notFound.suggest}</p>
        <ul className="mx-auto mt-4 grid max-w-2xl gap-3 sm:grid-cols-2">
          {links.map(id => (
            <li key={id}>
              <Link to={path(id)} className="group flex min-h-[56px] items-center justify-between rounded-xl bg-white px-5 text-left text-[15.5px] font-semibold text-ink ring-1 ring-slate-200 transition hover:text-brand hover:ring-brand/40">
                {label(id)}<ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
