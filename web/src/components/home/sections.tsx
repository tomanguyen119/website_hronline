import { Link } from 'react-router-dom';
import { ArrowRight, Award, Check, CheckCircle2, Clock, ListChecks, Wallet } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { campaignActive, site } from '../../config/site';
import type { SolutionKey } from '../../i18n/routes';
import { Container, Eyebrow, LinkButton, Section, TextLink } from '../ui';
import { SolutionIcon } from '../icons';
import { BrandWaves } from '../brand/Wave';
import { StoryCard } from '../cards';
import { ModuleScene } from '../moduleScenes';
import { BrowserShot, ShotNote, type Zoom } from '../shots/RealShot';
import { Composition, FileChips, type Comp } from '../shots/Stage';
import { appTrio, dashboardsComp, gpsComp, payrollComp } from '../shots/heroComps';

const h2 = 'text-[clamp(1.9rem,1.35rem+2.1vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em]';

/* ── Pains → what changes: four short pairs ──────────────────────────────────── */
export function PainsBand() {
  const h = useLocale().c.pages.home.pains;
  return (
    <Section tone="tint" labelledBy="h-pains">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-pains" className={`${h2} text-ink`}>{h.title}</h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
        </div>
        <FileChips files={h.files} className="max-sm:[&_li:nth-child(n+4)]:hidden" />
      </div>
      <ol className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5">
        {h.items.map((it, i) => (
          <li key={it.title} className="flex flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
            <span className="text-[13px] font-semibold tabular-nums text-brand-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 text-[17.5px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:mt-3 sm:text-[18.5px]">{it.title}</h3>
            {/* Phones: title + what changes only; the longer description is for wider screens. */}
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted max-sm:hidden">{it.text}</p>
            <p className="mt-3 flex gap-2.5 border-t border-line pt-3 sm:mt-5 sm:pt-4 text-[14.5px] font-medium leading-snug text-ink">
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-mint text-accent-700"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>
              <span><span className="sr-only">{h.fixLabel}: </span>{it.fix}</span>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ── Modules: four groups, each with a real screen zoomed to its legible part ── */
const groupShot: Record<string, { shot: string; zoom: Zoom; span: string }> = {
  time: { shot: 'shifts/schedule/01-xep-lich-tuan', zoom: { x: 0.07, y: 0.095, w: 0.56, h: 0.6 }, span: 'lg:col-span-7' },
  core: { shot: 'core-hr/employee-360/01-toan-canh', zoom: { x: 0.238, y: 0.155, w: 0.46, h: 0.62 }, span: 'lg:col-span-5' },
  talent: { shot: 'recruitment/pipeline/01-kanban', zoom: { x: 0.06, y: 0.06, w: 0.46, h: 0.62 }, span: 'lg:col-span-5' },
  work: { shot: 'nocode/workflow/01-quy-trinh', zoom: { x: 0.09, y: 0.15, w: 0.56, h: 0.62 }, span: 'lg:col-span-7' },
};

export function ModulesShowcase() {
  const { c, path } = useLocale();
  const h = c.pages.home.modules;
  const byKey = new Map(h.items.map(m => [m.key, m]));
  const name = (k: SolutionKey) => byKey.get(k)?.title ?? c.solutions[k]?.name ?? k;
  return (
    <Section labelledBy="h-modules" size="lg" className="!pt-14 sm:!pt-20 lg:!pt-24">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-modules" className={`${h2} text-ink`}>{h.title}</h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
        </div>
        <div className="shrink-0 lg:pb-2"><LinkButton to={path('features')} variant="outline" arrow>{c.ui.nav.allFeatures}</LinkButton></div>
      </div>
      <div className="mt-10 grid gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-12">
        {h.groups.map(g => {
          const v = groupShot[g.id];
          return (
            <article key={g.id} aria-labelledby={`mg-${g.id}`} className={`flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-[linear-gradient(180deg,#F3F8FD_0%,#FFFFFF_70%)] ${v?.span ?? 'lg:col-span-6'}`}>
              <div className="p-5 sm:p-8 sm:pb-6">
                <h3 id={`mg-${g.id}`} className="text-[21px] font-bold tracking-[-0.025em] text-ink sm:text-[26px]">{g.title}</h3>
                <p className="mt-2 max-w-xl text-[15.5px] leading-relaxed text-ink-muted max-sm:hidden">{g.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                  {g.keys.map(k => (
                    <li key={k}>
                      <Link to={path(`solution:${k}`)} className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2 pr-3.5 text-[14px] font-semibold text-ink transition-colors hover:border-brand-300 hover:text-brand-700">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700" aria-hidden="true"><SolutionIcon k={k} className="h-3.5 w-3.5" /></span>{name(k)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {v && (
                // lg: the screen fills the rest of the card (cards in a row share one height), its lower part is clipped.
                <div className="relative mt-auto pl-6 max-sm:hidden sm:pl-8 lg:min-h-[280px] lg:flex-1">
                  <BrowserShot shot={v.shot} zoom={v.zoom} className="max-lg:max-h-[340px] !rounded-b-none !rounded-r-none lg:absolute lg:inset-y-0 lg:left-8 lg:right-0" />
                </div>
              )}
            </article>
          );
        })}
      </div>
      <ShotNote className="mt-8 max-sm:hidden" />
    </Section>
  );
}

/* ── Spotlights: three catalog-style rows (one idea each), alternating sides, then a CTA ── */
const spotComp: Record<string, Comp> = { attendance: gpsComp, payroll: payrollComp, analytics: dashboardsComp };

export function Spotlights() {
  const { c, path } = useLocale();
  const h = c.pages.home.spotlight;
  return (
    <Section labelledBy="h-spot" size="lg" className="!pb-6 sm:!pb-10 lg:!pb-12">
      <div className="max-w-3xl">
        <Eyebrow>{h.eyebrow}</Eyebrow>
        <h2 id="h-spot" className={`${h2} text-ink`}>{h.title}</h2>
      </div>
      <div className="mt-10 grid gap-14 sm:gap-20 lg:mt-16 lg:gap-28">
        {h.items.map((it, i) => (
          <article key={it.key} aria-labelledby={`sp-${it.key}`} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <p className="text-eyebrow font-semibold uppercase text-accent-700">{it.eyebrow}</p>
              <h3 id={`sp-${it.key}`} className="mt-3 text-[clamp(1.65rem,1.25rem+1.5vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">{it.title}</h3>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-muted max-sm:hidden">{it.text}</p>
              <ul className="mt-5 grid gap-3 sm:mt-6">
                {it.points.map(p => <li key={p} className="flex gap-3 text-[15.5px] leading-snug text-ink"><span className="mt-0.5 flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-mint text-accent-700"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}
              </ul>
              <p className="mt-5 sm:mt-7"><TextLink to={path(`solution:${it.key}`)}>{h.more}: {c.solutions[it.key]?.name}</TextLink></p>
            </div>
            <Composition comp={spotComp[it.key]} boxed className={`min-w-0 lg:col-span-7 ${i % 2 ? 'lg:order-1' : ''}`} />
          </article>
        ))}
      </div>
      <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-6 text-white sm:mt-20 sm:p-10 lg:mt-24 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h3 className="text-[22px] font-bold leading-snug tracking-[-0.02em] sm:text-[26px]">{h.ctaTitle}</h3>
          <p className="mt-2 text-[15.5px] leading-relaxed text-white/80">{h.ctaText}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3 max-[359px]:[&>a]:w-full">
          <LinkButton to={path('consultation')} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={path('demo')} variant="white" size="lg" event="click_demo" className="!border-white/60">{c.ui.cta.demo}</LinkButton>
        </div>
      </div>
    </Section>
  );
}

/* ── Mobile app: text + icon bullets beside three real app screens ───────────── */
const appIcons = [ListChecks, Clock, Wallet];
export function MobileAppBand() {
  const { c, path } = useLocale();
  const h = c.pages.home.app;
  return (
    <section aria-labelledby="h-app" className="relative overflow-hidden bg-[linear-gradient(180deg,#E8F5FC_0%,#FFFFFF_100%)] py-16 sm:py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-app" className={`${h2} text-ink`}>{h.title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
          <ul className="mt-7 grid gap-4 sm:mt-8 sm:gap-5">
            {h.points.map((p, i) => {
              const I = appIcons[i % appIcons.length];
              return (
                <li key={p.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-card ring-1 ring-brand-100" aria-hidden="true"><I className="h-5 w-5" /></span>
                  <span><span className="block text-[16.5px] font-semibold text-ink">{p.title}</span><span className="mt-0.5 block text-[15px] leading-relaxed text-ink-muted">{p.text}</span></span>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 sm:mt-9"><LinkButton to={path('solution:mobile')} variant="outline" arrow>{h.cta}</LinkButton></p>
        </div>
        <Composition comp={appTrio} className="min-w-0 lg:col-span-7" />
      </Container>
    </section>
  );
}

/* ── Getting started: three steps, free data migration in the middle ──────────── */
export function StartSteps() {
  const { c, path } = useLocale();
  const h = c.pages.home.start;
  const mig = c.pages.home.migration;
  const camp = site.campaigns.dataMigration;
  const live = campaignActive(camp);
  // Below lg the buttons follow the steps (read the plan, then act); on wide screens they sit under the heading.
  const ctas = (cls: string) => (
    <div className={`flex flex-wrap gap-3 max-[359px]:[&>a]:w-full ${cls}`}>
      <LinkButton to={path('consultation')} size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
      <LinkButton to={path('demo')} size="lg" variant="outline" event="click_demo">{c.ui.cta.demo}</LinkButton>
    </div>
  );
  return (
    <Section labelledBy="h-start" className="!pt-4 sm:!pt-8 lg:!pt-10">
      <div className="overflow-hidden rounded-[2rem] border border-brand-100 bg-tint">
        <div className="grid gap-7 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-14">
          <div>
            <Eyebrow>{h.eyebrow}</Eyebrow>
            <h2 id="h-start" className={`${h2} text-ink`}>{h.title}</h2>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
            {ctas('mt-8 max-lg:hidden')}
          </div>
          <div>
          <ol className="relative grid gap-2.5 sm:gap-3">
            {h.steps.map((s, i) => {
              const migration = i === 2;
              return (
                <li key={s.title} className={`relative flex items-start gap-4 rounded-2xl bg-white p-4 shadow-card sm:gap-5 sm:p-5 ${migration ? 'ring-2 ring-accent-500/60' : 'ring-1 ring-brand-100'}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[15px] sm:h-10 sm:w-10 font-bold tabular-nums ${migration ? 'bg-accent-700 text-white' : 'bg-brand-100 text-brand-700'}`} aria-hidden="true">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="pt-1.5 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:pt-0 sm:text-[18px]">{s.title}</h3>
                    <p className={`mt-1.5 text-[15px] leading-relaxed text-ink-muted ${migration ? '' : 'max-sm:hidden'}`}>{s.text}</p>
                    {migration && live && <Link to={path('migration')} className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-accent-700 hover:underline">{mig.more}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                  </div>
                </li>
              );
            })}
          </ol>
          {ctas('mt-7 lg:hidden')}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── AI Agents: the one dark band in the middle of the page (drawn scene, AI has no real screens) ── */
export function AiBand() {
  const { c, path } = useLocale();
  const h = c.pages.home.ai;
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28" aria-labelledby="h-ai">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.22),transparent)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <Eyebrow light>{h.eyebrow}</Eyebrow>
            <h2 id="h-ai" className={`${h2} text-white`}>{h.title}</h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">{h.lead}</p>
            <ul className="mt-7 grid gap-3">
              {h.points.map(p => <li key={p} className="flex gap-2.5 text-[15.5px] text-white/90"><CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-300" aria-hidden="true" />{p}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3 max-[359px]:[&>a]:w-full">
              <LinkButton to={path('ai-agents')} variant="light" size="lg" arrow>{h.cta}</LinkButton>
              <LinkButton to={path('consultation')} variant="white" size="lg" event="click_consultation">{c.ui.cta.consult}</LinkButton>
            </div>
          </div>
          <ModuleScene k="ai" light />
        </div>
      </Container>
    </section>
  );
}

/* ── Proof: customer stories, then the founder's note and awards in one calm band ── */
export function ProofBand() {
  const { c, locale, path } = useLocale();
  const h = c.pages.home;
  const stories = h.stories.keys.filter(k => c.stories?.[k]);
  const fd = site.founder;
  const awards = c.pages.about.awards;
  return (
    <Section tone="canvas" labelledBy="h-stories" size="lg">
      {stories.length > 0 && (
        <>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>{h.stories.eyebrow}</Eyebrow>
              <h2 id="h-stories" className={`${h2} text-ink`}>{h.stories.title}</h2>
            </div>
            <div className="shrink-0 sm:pb-2"><TextLink to={path('customers')}>{h.trusted.more}</TextLink></div>
          </div>
          {/* Phones: a swipeable row (next card peeks in) instead of three tall cards stacked. */}
          <ul className="mt-8 grid gap-5 max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:overflow-x-auto max-md:px-5 max-md:pb-3 sm:mt-10 md:grid-cols-3">
            {stories.map(k => <li key={k} className="max-md:w-[82%] max-md:max-w-[340px] max-md:shrink-0 max-md:snap-start"><StoryCard k={k} /></li>)}
          </ul>
        </>
      )}
      <div className="mt-10 grid gap-7 rounded-3xl border border-line bg-white p-5 shadow-card sm:mt-16 sm:gap-8 sm:p-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
        <figure className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div>
            <p className="text-eyebrow font-semibold uppercase text-accent-700">{h.founder.eyebrow}</p>
            <blockquote className="mt-3 text-[16.5px] font-medium leading-[1.6] tracking-[-0.01em] text-ink sm:text-[19.5px] sm:leading-[1.55]">“{fd.quote[locale]}”</blockquote>
            <figcaption className="mt-5 text-[15px]"><span className="font-semibold text-ink">{fd.name}</span><span className="text-ink-muted"> · {fd.title[locale]}</span></figcaption>
          </div>
        </figure>
        {awards.length > 0 && (
          <div className="border-t border-line pt-6 sm:pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="text-eyebrow font-semibold uppercase text-ink-soft">{h.founder.awardsTitle}</h3>
            <ul className="mt-4 grid gap-3">
              {awards.map(a => <li key={a} className="flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint text-accent-700" aria-hidden="true"><Award className="h-[18px] w-[18px]" /></span><span className="text-[15px] font-semibold leading-snug text-ink">{a}</span></li>)}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
