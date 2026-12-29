/**
 * Bands of a module page (v3.1): before / with HROnline, the 4-step workflow, tabbed feature groups,
 * a module-connections diagram, the mobile band and related reading. Texts come from the module content
 * (content/{vi,en}/solution*.ts) and product/moduleStory.ts; labels from product/copy.ts.
 */
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BarChart3, Check, Clock4, Cog, FileInput, ShieldCheck, Smartphone, X } from 'lucide-react';
import type { CategoryKey, SolutionKey } from '../../i18n/routes';
import { pageById } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import type { FeatureGroup, FeatureItem } from '../../content/types';
import { Container, Eyebrow, FeatureText, LinkButton, Section, StatusBadge, TextLink, featureKey } from '../ui';
import { SolutionIcon } from '../icons';
import { BrandWaves } from '../brand/Wave';
import { knowledgeLinks } from '../knowledgeLinks';
import { PhoneShot, ShotNote, findShot } from '../shots/RealShot';
import { heroShots } from '../shots/heroShots';
import { BandHead, bandTitle } from './bands';
import { useCopy } from './copy';
import { Phone, PhoneCard } from './scenes/kit';
import { IllustrationNote } from '../moduleScenes';
import { defaultKc, moduleArticles, moduleKc } from './moduleStory';
import { MoreButton, Swipe, swipeItem, swipeList, tightPy, useMore } from '../industry/mobile';

/* ── Before / with HROnline ───────────────────────────────────────────────── */
export function BeforeAfter({ pains, fixes, id = 'compare' }: { pains: { title: string; text: string }[]; fixes: string[]; id?: string }) {
  const t = useCopy().m;
  return (
    <Section labelledBy={`h-${id}`} size="md" id={id} className={`scroll-mt-[124px] ${tightPy}`}>
      <BandHead id={`h-${id}`} eyebrow={t.compareEyebrow} title={t.compareTitle} lead={t.compareLead} />
      <Swipe label={t.compareTitle} count={Math.min(pains.length, 3)} className="mt-10 max-sm:mt-8 lg:mt-12">
      <div className="overflow-hidden rounded-3xl border border-line max-sm:overflow-visible max-sm:rounded-none max-sm:border-0">
        <div className="hidden grid-cols-2 border-b border-line text-eyebrow font-semibold uppercase lg:grid" aria-hidden="true">
          <p className="flex items-center gap-2 bg-canvas px-8 py-4 text-ink-muted"><X className="h-4 w-4 text-rose-600" />{t.before}</p>
          <p className="flex items-center gap-2 bg-mint px-8 py-4 text-accent-800"><Check className="h-4 w-4" strokeWidth={3} />{t.after}</p>
        </div>
        <ol className={swipeList}>
          {pains.slice(0, 3).map((p, i) => (
            <li key={p.title} className={`grid border-b border-line last:border-0 max-sm:content-start max-sm:overflow-hidden max-sm:rounded-3xl max-sm:border lg:grid-cols-2 ${swipeItem}`}>
              <div className="relative bg-white p-6 sm:px-8 sm:py-6">
                <p className="mb-3 flex items-center gap-2 text-eyebrow font-semibold uppercase text-ink-muted lg:hidden"><X className="h-4 w-4 text-rose-600" aria-hidden="true" />{t.before}</p>
                <div className="flex gap-4">
                  <span className="text-[22px] font-bold leading-none tracking-[-0.04em] text-ink-soft tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div><h3 className="text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink">{p.title}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{p.text}</p></div>
                </div>
                <span className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-accent-200 bg-white text-accent-700 shadow-card lg:flex" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
              </div>
              {fixes[i] && (
                <div className="flex flex-col justify-center border-t border-line bg-mint/60 p-6 sm:px-8 sm:py-6 lg:border-l lg:border-t-0">
                  <p className="mb-3 flex items-center gap-2 text-eyebrow font-semibold uppercase text-accent-800 lg:hidden"><Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />{t.after}</p>
                  <p className="flex gap-3 text-[15.5px] font-medium leading-relaxed text-ink"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-700 text-white" aria-hidden="true"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span><span>{fixes[i]}</span></p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
      </Swipe>
    </Section>
  );
}

/* ── Mid-page CTA (module pages) ──────────────────────────────────────────── */
/** Navy card by default; `light` is the quieter second CTA further down the page (white card, brand buttons). */
export function MidCta({ name, mod, className = '', light = false }: { name: string; mod?: string; className?: string; light?: boolean }) {
  const { c, path } = useLocale();
  const t = useCopy().m;
  const q = mod ? `?module=${mod}` : '';
  return (
    <aside aria-label={c.ui.cta.demo} className={`relative isolate overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-10 ${light ? 'border border-brand-100 bg-white text-ink shadow-card' : 'bg-navy text-white'} ${className}`}>
      {light
        ? <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(40,120,200,.14),transparent)]" />
        : <>
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.35),transparent)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(90,162,221,.3),transparent)]" />
        </>}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="text-[21px] font-semibold leading-snug tracking-[-0.02em] sm:text-[24px]">{light ? t.mid2Title(name) : t.midTitle(name)}</p>
          <p className={`mt-2 text-[15.5px] leading-relaxed ${light ? 'text-ink-muted' : 'text-white/75'}`}>{light ? t.mid2Text : t.midText}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          {light ? <>
            <LinkButton to={`${path('consultation')}${q}`} event="click_consultation" size="lg" arrow>{c.ui.cta.consult}</LinkButton>
            <LinkButton to={`${path('demo')}${q}`} event="click_demo" variant="outline" size="lg">{c.ui.cta.demo}</LinkButton>
          </> : <>
            <LinkButton to={`${path('demo')}${q}`} event="click_demo" variant="light" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
            <LinkButton to={`${path('consultation')}${q}`} event="click_consultation" variant="white" size="lg">{c.ui.cta.consult}</LinkButton>
          </>}
        </div>
      </div>
    </aside>
  );
}

/** Small trust row under a module hero's CTAs: facts already stated across the site. */
export function HeroTrust({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const t = useCopy().m;
  return (
    <ul aria-label={t.trustLabel} className={`flex flex-wrap gap-x-5 gap-y-2 max-sm:hidden text-[14px] font-medium ${dark ? 'text-white/80' : 'text-ink-muted'} ${className}`}>
      {t.trust.map(x => (
        <li key={x} className="flex items-center gap-1.5"><Check className={`h-4 w-4 shrink-0 ${dark ? 'text-accent-300' : 'text-accent-700'}`} strokeWidth={3} aria-hidden="true" />{x}</li>
      ))}
    </ul>
  );
}

/* ── Workflow: four stages on a track ─────────────────────────────────────── */
const stageIcons = [FileInput, Cog, ShieldCheck, BarChart3];
export function WorkflowSteps({ steps, labels, label, onWhite = false }: { steps: { title: string; text: string }[]; labels: string[]; label: string; onWhite?: boolean }) {
  return (
    <Swipe label={label} count={steps.length} className="mt-12 max-sm:mt-8 lg:mt-16">
    <ol className={`relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5 ${swipeList}`}>
      <span className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] bg-gradient-to-r from-brand-200 via-brand-500 to-accent-500 lg:block" aria-hidden="true" />
      {steps.map((s, i) => {
        const I = stageIcons[i] ?? Clock4;
        const gate = i === 2;
        return (
          <li key={s.title} className={`relative flex flex-col items-start lg:items-center lg:text-center ${swipeItem}`}>
            <span className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl ring-8 ${onWhite ? 'ring-white' : 'ring-tint'} ${gate ? 'bg-brand-700 text-white' : 'bg-white text-brand-700 shadow-card'}`} aria-hidden="true"><I className="h-6 w-6" /></span>
            <div className={`mt-5 w-full flex-1 rounded-3xl border p-6 ${gate ? 'border-brand-700 bg-brand-700 text-white' : onWhite ? 'border-line bg-canvas' : 'border-line bg-white'}`}>
              <p className={`text-eyebrow font-semibold uppercase ${gate ? 'text-white' : 'text-accent-700'}`}><span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span> · {labels[i]}</p>
              <h3 className={`mt-3 text-[19px] font-semibold leading-snug tracking-[-0.015em] ${gate ? 'text-white' : 'text-ink'}`}><span className="sr-only">{labels[i]}: </span>{s.title}</h3>
              <p className={`mt-2.5 text-[15px] leading-relaxed ${gate ? 'text-white/85' : 'text-ink-muted'}`}>{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
    </Swipe>
  );
}

/* ── Feature groups as tabs ───────────────────────────────────────────────── */
const isSetup = (x: string | FeatureItem) => typeof x !== 'string' && x.status === 'setup';
export function FeatureTabs({ groups, overview }: { groups: FeatureGroup[]; overview?: (string | FeatureItem)[] }) {
  const t = useCopy().m;
  const uid = useId().replace(/:/g, '');
  const tabs: FeatureGroup[] = [...(overview?.length ? [{ title: t.overviewTab, items: overview }] : []), ...groups];
  const [cur, setCur] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : d ? (cur + d + tabs.length) % tabs.length : -1;
    if (n < 0) return;
    e.preventDefault(); setCur(n); refs.current[n]?.focus();
  };
  return (
    <div className="mt-12 grid gap-6 max-sm:mt-8 max-sm:gap-4 lg:mt-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-10">
      <div role="tablist" aria-label={t.featuresTabsLabel} aria-orientation="vertical"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {tabs.map((g, i) => {
          const setups = (g.status === 'setup' ? g.items.length : g.items.filter(isSetup).length);
          return (
            <button key={g.title} ref={el => { refs.current[i] = el; }} type="button" role="tab" id={`${uid}-t${i}`} aria-controls={`${uid}-p${i}`} aria-selected={cur === i} tabIndex={cur === i ? 0 : -1}
              onClick={() => setCur(i)} onKeyDown={onKey}
              className={`group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors lg:px-5 lg:py-4 ${cur === i ? 'border-brand-600 bg-white shadow-card' : 'border-transparent bg-white/60 hover:bg-white'}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[13px] font-bold tabular-nums ${cur === i ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-800'}`} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className={`block whitespace-nowrap text-[15.5px] font-semibold lg:whitespace-normal ${cur === i ? 'text-brand-700' : 'text-ink'}`}>{g.title}</span>
                <span className="hidden text-[13px] text-ink-muted lg:block">{t.items(g.items.length)}{setups ? ` · ${t.setupCount(setups)}` : ''}</span>
              </span>
            </button>
          );
        })}
      </div>
      {tabs.map((g, i) => <FeaturePanel key={g.title} g={g} id={`${uid}-p${i}`} tab={`${uid}-t${i}`} hidden={cur !== i} />)}
    </div>
  );
}

function FeaturePanel({ g, id, tab, hidden }: { g: FeatureGroup; id: string; tab: string; hidden: boolean }) {
  const more = useMore(g.items.length, 5);
  return (
    <div role="tabpanel" id={id} aria-labelledby={tab} hidden={hidden} tabIndex={0}
      className="rounded-3xl border border-line bg-white p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 max-sm:p-5 sm:p-9">
      <h3 className="flex flex-wrap items-center gap-2 text-[22px] font-semibold tracking-[-0.02em] text-ink">{g.title}{g.status && g.status !== 'live' && <StatusBadge status={g.status} />}</h3>
      <ul id={more.id} className="mt-6 grid gap-x-8 max-sm:mt-4 sm:grid-cols-2">
        {g.items.map((x, j) => (
          <li key={featureKey(x)} className={`flex items-start gap-3 border-t border-line py-3.5 text-[15.5px] leading-snug text-ink ${more.hide(j)}`}>
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-accent-700" aria-hidden="true"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
            <span className="min-w-0"><FeatureText item={x} /></span>
          </li>
        ))}
      </ul>
      <MoreButton m={more} />
    </div>
  );
}

/* ── Connections diagram (navy) ───────────────────────────────────────────── */
export function ConnectionsDiagram({ k, items, eyebrow, title, lead, id = 'connections' }: { k: SolutionKey; items: { k: SolutionKey; text: string }[]; eyebrow: string; title: string; lead: string; id?: string }) {
  const { c, path } = useLocale();
  const t = useCopy().m;
  const left = items.filter((_, i) => i % 2 === 0), right = items.filter((_, i) => i % 2 === 1);
  const Node = ({ it, n }: { it: { k: SolutionKey; text: string }; n: number }) => (
    <li className={`relative ${more.hide(n)}`}>
      <Link to={path(`solution:${it.k}`)} className="group flex h-full flex-col rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/[0.1]">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent-300"><SolutionIcon k={it.k} className="h-[18px] w-[18px]" /></span>
          <span className="text-[17px] font-semibold tracking-[-0.015em] text-white">{c.solutions[it.k].name}</span>
          <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-accent-300" aria-hidden="true" />
        </span>
        <span className="mt-3 text-[14.5px] leading-relaxed text-white/75">{it.text}</span>
      </Link>
    </li>
  );
  const rows = Math.max(left.length, right.length);
  const more = useMore(items.length, 3);
  return (
    <section id={id} className="relative scroll-mt-[124px] overflow-hidden bg-navy py-16 text-white max-sm:pb-24 max-sm:pt-12 sm:py-24" aria-labelledby={`h-${id}`}>
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.2),transparent)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <BandHead id={`h-${id}`} eyebrow={eyebrow} title={title} lead={lead} light />
        <div className="relative mt-12 grid gap-4 max-sm:mt-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)] lg:items-center lg:gap-0">
          {/* Connector lines (desktop): from the hub to the middle of each card row. */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
            {[...left.map((_, i) => ['L', i] as const), ...right.map((_, i) => ['R', i] as const)].map(([side, i]) => {
              const n = side === 'L' ? left.length : right.length;
              const y = rows === 1 ? 50 : n === 1 ? 50 : (100 / n) * (i + 0.5);
              return <path key={`${side}${i}`} d={side === 'L' ? `M50 50 C44 50 42 ${y} 36 ${y}` : `M50 50 C56 50 58 ${y} 64 ${y}`} stroke="rgba(94,234,212,.55)" strokeWidth="0.25" fill="none" strokeDasharray="1 1" vectorEffect="non-scaling-stroke" />;
            })}
          </svg>
          <ul id={more.id} className="relative grid gap-4 lg:pr-10">{left.map((it, i) => <Node key={it.k} it={it} n={i * 2} />)}</ul>
          <div className="relative order-first flex justify-center py-2 lg:order-none lg:py-0">
            <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-6 text-center text-ink shadow-[0_0_0_10px_rgba(20,187,166,.15),0_30px_60px_-30px_rgba(0,0,0,.6)]">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white"><SolutionIcon k={k} className="h-7 w-7" /></span>
              <span className="mt-3 text-eyebrow font-semibold uppercase text-accent-700">{t.hub}</span>
              <span className="mt-1 max-w-[11rem] text-[17px] font-bold leading-snug tracking-[-0.015em]">{c.solutions[k].name}</span>
            </div>
          </div>
          <ul className="relative grid gap-4 lg:pl-10">{right.map((it, i) => <Node key={it.k} it={it} n={i * 2 + 1} />)}</ul>
        </div>
        <MoreButton m={more} light />
      </Container>
    </section>
  );
}

/* ── Mobile band ──────────────────────────────────────────────────────────── */
export function MobileBand({ k, items, id = 'mobile' }: { k: SolutionKey; items: string[]; id?: string }) {
  const { c, path, locale } = useLocale();
  const t = useCopy().m;
  const name = c.solutions[k].name;
  const label = locale === 'en' ? `Illustration: ${name} in the HROnline mobile app, sample data` : `Minh hoạ: ${name} trên ứng dụng HROnline, dữ liệu mẫu`;
  const more = useMore(items.length, 3);
  const pick = heroShots[k]?.band ?? heroShots[k]?.mobile;
  const real = pick && findShot(pick, 'mobile') ? pick : undefined;
  return (
    <Section tone="tint" labelledBy={`h-${id}`} size="md" id={id} className={`scroll-mt-[124px] ${tightPy}`}>
      <div className="grid items-center gap-12 max-sm:gap-0 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Eyebrow>{t.mobileEyebrow}</Eyebrow>
          <h2 id={`h-${id}`} className={`${bandTitle} text-ink`}>{t.mobileTitle(name)}</h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-muted">{t.mobileLead}</p>
          <ul id={more.id} className="mt-8 grid gap-3 max-sm:mt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {items.map((x, i) => (
              <li key={x} className={`${more.hide(i)} flex items-start gap-3 rounded-2xl border border-brand-100 bg-white p-4 text-[15.5px] font-medium leading-snug text-ink`}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700" aria-hidden="true"><Smartphone className="h-4 w-4" /></span><span className="pt-1">{x}</span>
              </li>
            ))}
          </ul>
          <MoreButton m={more} />
          <div className="mt-8 max-sm:mt-6"><LinkButton to={path('solution:mobile')} variant="outline" arrow>{t.mobileMore}</LinkButton></div>
        </div>
        {real ? (
          <figure className="max-sm:hidden">
            <div className="relative isolate mx-auto w-[248px] lg:w-[264px]">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(40,120,200,.16),transparent)]" />
              <PhoneShot shot={real} />
            </div>
            <figcaption><ShotNote map={real.startsWith('attendance/gps-checkin/')} className="mt-7" /></figcaption>
          </figure>
        ) : (
          <figure className="max-sm:hidden">
            <div className="scene-wrap relative mx-auto w-full max-w-[300px]" role="img" aria-label={label}>
              <div className="scene relative h-[22.4em]" aria-hidden="true" style={{ fontSize: 'calc(100cqw / 13)' }}>
                <Phone title={name} sub="HROnline" className="left-1/2 top-0 -translate-x-1/2">
                  {items.map(x => <PhoneCard key={x} className="flex items-center gap-[0.5em]"><span className="flex h-[1.8em] w-[1.8em] shrink-0 items-center justify-center rounded-[0.5em] bg-mint text-accent-700"><Check className="h-[0.9em] w-[0.9em]" strokeWidth={3} /></span><span className="text-[0.6em] font-semibold leading-snug">{x}</span></PhoneCard>)}
                </Phone>
              </div>
            </div>
            <figcaption className="mt-5 flex justify-center"><IllustrationNote /></figcaption>
          </figure>
        )}
      </div>
    </Section>
  );
}

/* ── Related reading ──────────────────────────────────────────────────────── */
export function RelatedReads({ k, id = 'reads' }: { k: SolutionKey; id?: string }) {
  const { c, locale, path } = useLocale();
  const t = useCopy().m;
  const arts = moduleArticles[k].filter(a => c.articles[a] && pageById(`article:${a}`)).slice(0, 2);
  const kcIds = moduleKc[k] ?? defaultKc;
  const all = knowledgeLinks(locale);
  const kc = kcIds.map(id => all.find(x => x.id === id)).filter((x): x is NonNullable<typeof x> => !!x).slice(0, 2);
  if (!arts.length && !kc.length) return null;
  return (
    <Section labelledBy={`h-${id}`} size="md" id={id} className={`scroll-mt-[124px] ${tightPy}`}>
      <BandHead id={`h-${id}`} eyebrow={t.readsEyebrow} title={t.readsTitle} lead={t.readsLead} />
      <div className="mt-12 grid gap-6 max-sm:mt-8 lg:mt-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Swipe label={t.readsTitle} count={arts.length} className="min-w-0">
        <ul className={`grid gap-5 sm:grid-cols-2 ${swipeList}`}>
          {arts.map(a => {
            const m = c.articles[a];
            return (
              <li key={a} className={swipeItem}>
                <Link to={path(`article:${a}`)} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-shadow hover:shadow-card sm:p-7">
                  <span className="text-eyebrow font-semibold uppercase text-accent-700">{c.pages.insights?.categories?.[m.category as CategoryKey]?.name ?? c.ui.cta.readArticle}</span>
                  <span className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink group-hover:text-brand-700">{m.title}</span>
                  <span className="mt-2 line-clamp-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{m.description}</span>
                  <span className="mt-4 flex items-center justify-between text-[13.5px] text-ink-muted"><span>{t.readMin(m.readingMinutes)}</span><ArrowRight className="h-4 w-4 text-brand-700 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
        </Swipe>
        {kc.length > 0 && (
          <aside aria-labelledby={`h-${id}-kc`} className="rounded-3xl border border-brand-100 bg-tint p-6 sm:p-7">
            <h3 id={`h-${id}-kc`} className="text-[17px] font-semibold text-ink">{t.toolsTitle}</h3>
            <ul className="mt-4 space-y-3">
              {kc.map(x => (
                <li key={x.key}>
                  <Link to={`${path(x.id)}${x.hash}`} className="group flex items-start gap-3 rounded-2xl bg-white p-4 transition-shadow hover:shadow-card">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><x.Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0"><span className="block text-[15.5px] font-semibold text-ink group-hover:text-brand-700">{x.label}</span><span className="mt-0.5 block text-[14px] leading-snug text-ink-muted">{x.desc}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5"><TextLink to={path('kc-hub')}>{c.ui.cta.allArticles}</TextLink></p>
          </aside>
        )}
      </div>
    </Section>
  );
}

