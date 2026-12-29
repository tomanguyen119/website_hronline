/**
 * Condensed industry-page bands (v6): modules + checklist in one band, a slim AI-agent strip, legal points as an
 * accordion next to the metrics, and a compact customer-story row. All industry text stays in the SSR HTML
 * (accordion bodies are inside <details>, phone lists collapse with `max-sm:hidden`), so the pages keep their SEO
 * content while the desktop page stays short.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BarChart3, Check, Gavel, Info, Plus, Scale, Sparkles } from 'lucide-react';
import type { IndustryKey, SolutionKey, StoryKey } from '../../i18n/routes';
import type { IndustryProcess } from '../../content/types';
import { useLocale } from '../../i18n/context';
import { Container, Eyebrow, StatusBadge } from '../ui';
import { SolutionIcon } from '../icons';
import { agentCard } from '../../content/agentCard';
import { agentIcons } from '../agentIcons';
import { bandTitle } from '../product/bands';
import { industryView, liveNotes, setupNotes, type T } from './data';
import { accentCls } from './IndustryScene';
import { MoreButton, Swipe, swipeItem, swipeList, useMore } from './mobile';

const useL = () => { const { locale } = useLocale(); return (t: T) => (locale === 'en' ? t[1] : t[0]); };
const toneBg = { white: 'bg-white', tint: 'bg-tint' } as const;
type Tone = keyof typeof toneBg;

/** Modules this industry uses (left, sticky) beside the capability checklist grouped by process (right). */
export function ModulesChecklist({ k, name, title, lead, modulesLabel, checklistLabel, modules, caps, processLabel, tone = 'tint' }: {
  k: IndustryKey; name: string; title: string; lead: string; modulesLabel: string; checklistLabel: string;
  modules: SolutionKey[]; caps: { p: IndustryProcess; items: string[] }[]; processLabel: Record<IndustryProcess, string>; tone?: Tone;
}) {
  const { c, path } = useLocale();
  const L = useL();
  const a = accentCls[industryView[k].accent];
  return (
    <section className={`${toneBg[tone]} py-16 sm:py-24`} aria-labelledby="h-modules" id="modules">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{name}</Eyebrow>
            <h2 id="h-modules" className={`${bandTitle} text-ink`}>{title}</h2>
            <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-ink-muted">{lead}</p>
            <h3 className="mt-10 text-eyebrow font-semibold uppercase text-accent-700 max-sm:mt-8">{modulesLabel}</h3>
            <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {modules.map(m => {
                const live = liveNotes[m];
                const setup = setupNotes[m];
                return (
                  <li key={m}>
                    <Link to={path(`solution:${m}`)} className="group flex min-h-[56px] items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-canvas focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:px-5">
                      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${a.soft}`}><SolutionIcon k={m} className="h-[18px] w-[18px]" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15.5px] font-semibold leading-snug text-ink group-hover:text-brand-700">{c.solutions[m].name}</span>
                        {(live || setup) && (
                          <span className="mt-1.5 flex flex-col gap-1 text-[13px] leading-snug text-ink-muted">
                            {live && <span className="flex items-start gap-1.5"><StatusBadge status="live" />{L(live)}</span>}
                            {setup && <span className="flex items-start gap-1.5"><StatusBadge status="setup" />{L(setup)}</span>}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight className="mt-2 h-4 w-4 shrink-0 text-brand-700 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="text-eyebrow font-semibold uppercase text-accent-700 lg:sr-only">{checklistLabel}</h3>
            <Swipe label={checklistLabel} count={caps.length} className="max-lg:mt-4">
              <ol className={`grid gap-4 sm:grid-cols-2 ${swipeList}`}>
                {caps.map(({ p, items }, i) => (
                  <li key={p} className={`rounded-2xl border border-line bg-white p-5 sm:p-6 ${swipeItem}`}>
                    <h4 className="flex items-baseline gap-2.5 text-[16.5px] font-semibold text-ink"><span className={`text-[13px] font-bold tabular-nums ${a.text}`}>{String(i + 1).padStart(2, '0')}</span>{processLabel[p]}</h4>
                    <ul className="mt-3.5 space-y-2">
                      {items.map(x => <li key={x} className="flex gap-2 text-[14.5px] leading-snug text-ink-muted"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{x}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
            </Swipe>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One slim band: what the agents do here, the industry's agents as links, and the way to the agents page. Drawn icons only. */
export function AgentStrip({ k, name, title, lead, tone = 'white' }: { k: IndustryKey; name: string; title: string; lead: string; tone?: Tone }) {
  const { c, path } = useLocale();
  const codes = industryView[k].agents;
  return (
    <section className={`${toneBg[tone]} py-12 sm:py-16`} aria-labelledby="h-agents" id="agents">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.25),transparent)]" aria-hidden="true" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase text-accent-300"><Sparkles className="h-4 w-4" aria-hidden="true" />AI Agent · {name}</p>
            <h2 id="h-agents" className="mt-3 text-[24px] font-bold leading-tight tracking-[-0.02em] sm:text-[28px]">{title}</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/75">{lead}</p>
          </div>
          <div className="relative mt-6 lg:mt-0">
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {codes.map(code => {
                const ag = agentCard(c, code);
                const I = agentIcons[ag.icon];
                return (
                  <li key={code}>
                    <Link to={path(`agent:${code}`)} className="group flex min-h-[52px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 transition-colors hover:border-accent-300/50 hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-accent-300"><I className="h-4 w-4" aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1 text-[14.5px] font-semibold leading-snug">{ag.name}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-colors group-hover:text-accent-300" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link to={path('ai-agents')} className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-accent-300 hover:text-white">{c.ui.nav.allAgents}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Legal points as an accordion (topic + citation always visible) beside the HR metrics worth tracking. */
export function LegalMetrics({ name, legal, metrics, t, tone = 'white' }: {
  name: string; legal: { topic: string; rule: string; cite: string }[]; metrics: { name: string; why: string }[];
  t: { legal: string; legalLead: string; legalNote: string; metrics: string; metricsLead: string }; tone?: Tone;
}) {
  const more = useMore(metrics.length, 4);
  return (
    <section className={`${toneBg[tone]} py-16 sm:py-24`} aria-labelledby="h-legal" id="legal">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          <div>
            <Eyebrow>{name}</Eyebrow>
            <h2 id="h-legal" className={`${bandTitle} text-ink`}>{t.legal}</h2>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-muted">{t.legalLead}</p>
            <div className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              {legal.map((g, i) => (
                <details key={g.topic} className="group" open={i === 0}>
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-start gap-3.5 px-5 py-4 transition-colors hover:bg-canvas focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:px-6 [&::-webkit-details-marker]:hidden">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700"><Scale className="h-4 w-4" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-semibold leading-snug text-ink">{g.topic}</span>
                      <span className="mt-1 flex items-start gap-1.5 text-[13px] font-semibold leading-snug text-brand-800"><Gavel className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{g.cite}</span>
                    </span>
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition group-open:bg-navy group-open:text-white"><Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" /></span>
                  </summary>
                  <p className="px-5 pb-5 pl-[4.25rem] text-[15px] leading-[1.65] text-ink-muted sm:px-6 sm:pl-[4.6rem]">{g.rule}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 flex max-w-[80ch] items-start gap-2 text-[13px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{t.legalNote}</p>
          </div>
          <div className="lg:pt-[3.25rem]">
            <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
              <h2 id="h-metrics" className="flex items-center gap-2.5 text-[22px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[24px]"><BarChart3 className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />{t.metrics}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{t.metricsLead}</p>
              <ol id={more.id} className="mt-5 divide-y divide-line border-t border-line">
                {metrics.map((m, i) => (
                  <li key={m.name} className={`flex gap-3.5 py-3.5 ${more.hide(i)}`}>
                    <span className="mt-0.5 text-[13px] font-bold tabular-nums text-brand-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="min-w-0"><span className="block text-[15px] font-semibold leading-snug text-ink">{m.name}</span><span className="mt-0.5 block text-[14px] leading-relaxed text-ink-muted">{m.why}</span></span>
                  </li>
                ))}
              </ol>
              <MoreButton m={more} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Customer stories of this industry: logo (or initial), customer, headline. */
export function StoryRow({ keys, name, title, tone = 'tint' }: { keys: StoryKey[]; name: string; title: string; tone?: Tone }) {
  const { c, path } = useLocale();
  if (!keys.length) return null;
  return (
    <section className={`${toneBg[tone]} py-14 sm:py-20`} aria-labelledby="h-stories" id="stories">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>{name}</Eyebrow><h2 id="h-stories" className={`${bandTitle} text-ink`}>{title}</h2></div>
          <Link to={path('customers')} className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline">{c.ui.nav.customers}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <ul className={`mt-8 grid gap-4 ${keys.length > 1 ? 'md:grid-cols-2' : ''} ${keys.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {keys.map(k => {
            const s = c.stories[k];
            return (
              <li key={k}>
                <Link to={path(`story:${k}`)} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-colors hover:border-brand-300 sm:p-6">
                  {s.logo
                    ? <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-1.5"><img src={`/images/customers/${s.logo}`} width={48} height={48} alt="" loading="lazy" decoding="async" className="max-h-11 w-auto object-contain" /></span>
                    : <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-[20px] font-bold text-brand-700" aria-hidden="true">{s.customer.charAt(0)}</span>}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700">{s.customer}</span>
                    <span className="mt-1.5 block text-[16.5px] font-semibold leading-snug text-ink group-hover:text-brand-700">{s.title}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
