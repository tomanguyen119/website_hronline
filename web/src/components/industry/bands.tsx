import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ClipboardCheck, Clock4, TrendingUp, Users, Wallet } from 'lucide-react';
import type { IndustryKey, SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { Container, Eyebrow, StatusBadge, TextLink } from '../ui';
import { SolutionIcon } from '../icons';
import { AgentCardLink } from '../cards';
import { BrandWaves } from '../brand/Wave';
import { BandHead, bandTitle } from '../product/bands';
import { knowledgeLinks } from '../knowledgeLinks';
import { industryView, liveNotes, setupNotes, type T } from './data';
import { accentCls } from './IndustryScene';
import { MoreButton, Swipe, swipeItem, swipeList, swipeSnap, useMore } from './mobile';

const useL = () => { const { locale } = useLocale(); return (t: T) => (locale === 'en' ? t[1] : t[0]); };
const factIcons = [Users, Clock4, Wallet, TrendingUp, ClipboardCheck];

/** Workforce profile as a quick-facts strip: the first clause of each fact as the headline, the rest below (content text only). */
export function QuickFacts({ items, title }: { items: { label: string; text: string }[]; title: string }) {
  const more = useMore(items.length, 2);
  return (
    <div className="mt-14 overflow-hidden rounded-3xl border border-line bg-white shadow-card max-sm:mt-10 sm:mt-16">
      <h2 className="border-b border-line px-6 py-4 text-eyebrow font-semibold uppercase text-accent-700 sm:px-7">{title}</h2>
      <dl id={more.id} className={`grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 ${items.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
        {items.map((w, i) => {
          const I = factIcons[i] ?? ClipboardCheck;
          const cut = w.text.indexOf(';');
          const head = cut > 0 ? w.text.slice(0, cut) : w.text;
          const tail = cut > 0 ? w.text.slice(cut + 1).trim() : '';
          const rest = tail && tail[0].toLocaleUpperCase() + tail.slice(1);
          return (
            <div key={w.label} className={`p-6 max-sm:py-5 sm:border-line sm:p-7 ${more.hide(i)} ${i % 2 === 1 ? 'sm:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${i > 0 ? 'lg:border-l' : 'lg:border-l-0'}`}>
              <dt className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700"><I className="h-4 w-4" aria-hidden="true" /></span>{w.label}
              </dt>
              <dd className="mt-4">
                <span className="block text-[15.5px] font-semibold leading-snug text-ink">{head}</span>
                {rest && <span className="mt-2 block text-[14px] leading-relaxed text-ink-muted">{rest}</span>}
              </dd>
            </div>
          );
        })}
      </dl>
      {more.extra > 0 && <div className="border-t border-line px-6 pb-4 sm:hidden"><MoreButton m={more} /></div>}
    </div>
  );
}

/** Navy band: the typical month as a flow across modules (each step links to its solution page), then the dated cycle. */
export function MonthFlow({ k, name, title, lead, flowLabel, cycleLabel, workflow }: { k: IndustryKey; name: string; title: string; lead: string; flowLabel: string; cycleLabel: string; workflow: { when: string; text: string }[] }) {
  const { c, path } = useLocale();
  const L = useL();
  const flow = industryView[k].flow;
  const more = useMore(workflow.length, 3);
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white max-sm:pb-24 max-sm:pt-12 sm:py-28" aria-labelledby="h-workflow" id="workflow">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.2),transparent)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <div className="max-w-3xl">
          <Eyebrow light>{name}</Eyebrow>
          <h2 id="h-workflow" className={`${bandTitle} text-white`}>{title}</h2>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/80">{lead}</p>
        </div>
        <h3 className="mt-14 text-eyebrow font-semibold uppercase text-accent-300 max-sm:mt-10">{flowLabel}</h3>
        <Swipe label={flowLabel} count={flow.length} light className="mt-5">
        <ol className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 ${swipeList}`}>
          {flow.map((f, i) => (
            <li key={f.k + i} className={`relative ${swipeSnap} max-sm:w-[min(68vw,280px)]`}>
              <Link to={path(`solution:${f.k}`)} className={`group flex h-full flex-col border border-white/15 bg-white/[0.05] p-5 transition-colors hover:bg-white/[0.1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-300 max-lg:rounded-2xl lg:p-6 ${i === 0 ? 'lg:rounded-l-3xl' : 'lg:border-l-0'} ${i === flow.length - 1 ? 'lg:rounded-r-3xl' : ''}`}>
                <span className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-300 text-[13px] font-bold tabular-nums text-navy" aria-hidden="true">{i + 1}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-accent-300"><SolutionIcon k={f.k} className="h-[18px] w-[18px]" /></span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-white/50 transition-colors group-hover:text-accent-300" aria-hidden="true" />
                </span>
                <span className="mt-4 block text-[16.5px] font-semibold leading-snug text-white">{c.solutions[f.k].name}</span>
                <span className="mt-1.5 block text-[14px] leading-relaxed text-white/75">{L(f.t)}</span>
              </Link>
              {i < flow.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-accent-300 text-navy lg:flex" aria-hidden="true"><ArrowRight className="h-3.5 w-3.5" /></span>}
            </li>
          ))}
        </ol>
        </Swipe>
        <h3 className="mt-14 max-sm:mt-10 text-eyebrow font-semibold uppercase text-accent-300">{cycleLabel}</h3>
        <ol id={more.id} className="relative mt-6 grid gap-x-10 gap-y-0 md:grid-cols-2">
          {workflow.map((w, i) => (
            <li key={w.when + i} className={`relative border-l border-white/15 pb-7 pl-7 max-sm:pb-5 ${more.hide(i)}`}>
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-300 ring-4 ring-navy" aria-hidden="true" />
              <p className="text-[14px] font-semibold text-accent-300">{w.when}</p>
              <p className="mt-1.5 text-[15.5px] leading-[1.6] text-white/90">{w.text}</p>
            </li>
          ))}
        </ol>
        <MoreButton m={more} light />
      </Container>
    </section>
  );
}

/** Module grid with the SETUP notes already used on the module pages. */
export function ModuleGrid({ k, modules, label }: { k: IndustryKey; modules: SolutionKey[]; label: string }) {
  const { c, path } = useLocale();
  const L = useL();
  const a = accentCls[industryView[k].accent];
  return (
    <Swipe label={label} count={modules.length} className="mt-12 max-sm:mt-8 lg:mt-16">
    <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${swipeList}`}>
      {modules.map(m => {
        const live = liveNotes[m];
        const setup = setupNotes[m];
        return (
          <li key={m} className={swipeItem}>
            <Link to={path(`solution:${m}`)} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition-colors hover:border-brand-300 sm:p-7">
              <span className="flex items-center gap-3">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${a.soft}`}><SolutionIcon k={m} className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1 text-[18px] font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">{c.solutions[m].name}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              </span>
              <span className="mt-4 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{c.solutions[m].short}</span>
              {(live || setup) && (
                <span className="mt-5 block space-y-2 border-t border-line pt-4 text-[13.5px] leading-snug text-ink">
                  {live && <span className="flex items-start gap-2"><StatusBadge status="live" />{L(live)}</span>}
                  {setup && <span className="flex items-start gap-2"><StatusBadge status="setup" />{L(setup)}</span>}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
    </Swipe>
  );
}

export function AgentsBand({ k, name, title, lead }: { k: IndustryKey; name: string; title: string; lead: string }) {
  const { c, path } = useLocale();
  const codes = industryView[k].agents;
  return (
    <section className="bg-white py-20 max-sm:py-12 sm:py-28" aria-labelledby="h-agents" id="agents">
      <Container>
        <BandHead id="h-agents" eyebrow={`AI Agent · ${name}`} title={title} lead={lead} aside={<p className="mt-5"><TextLink to={path('ai-agents')}>{c.ui.nav.allAgents}</TextLink></p>} />
        <Swipe label={title} count={codes.length} className="mt-12 max-sm:mt-8 lg:mt-16">
          <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${swipeList}`}>
            {codes.map(code => <li key={code} className={swipeItem}><AgentCardLink code={code} /></li>)}
          </ul>
        </Swipe>
      </Container>
    </section>
  );
}

/** Knowledge hub resources (existing link helper: templates, laws, calculators, calendar, quizzes). */
export function KnowledgeResources({ label }: { label: string }) {
  const { locale, path } = useLocale();
  const items = knowledgeLinks(locale).filter(x => ['templates', 'laws', 'tools', 'calendar', 'glossary', 'quiz'].includes(x.key)).slice(0, 6);
  if (!items.length) return null;
  return (
    <div className="mt-14 max-sm:mt-10">
      <h3 className="text-eyebrow font-semibold uppercase text-accent-700">{label}</h3>
      <Swipe label={label} count={items.length} className="mt-5">
      <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${swipeList}`}>
        {items.map(x => (
          <li key={x.key} className={`${swipeSnap} max-sm:w-[min(72vw,290px)]`}>
            <Link to={`${path(x.id)}${x.hash}`} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-300">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><x.Icon className="h-5 w-5" aria-hidden="true" /></span>
              <span className="min-w-0"><span className="block text-[16px] font-semibold text-ink group-hover:text-brand-700">{x.label}</span><span className="mt-1 block text-[14px] leading-snug text-ink-muted">{x.desc}</span></span>
            </Link>
          </li>
        ))}
      </ul>
      </Swipe>
    </div>
  );
}
