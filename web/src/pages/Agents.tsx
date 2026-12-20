import { Link } from 'react-router-dom';
import { Ban, Check, CircleSlash, Clock, Eye, FileSearch, Inbox, KeyRound, Lightbulb, ListChecks, OctagonX, ShieldCheck, UserCheck } from 'lucide-react';
import type { AgentCode, PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { agentCard } from '../content/agentCard';
import type { AgentMode } from '../content/types';
import { FaqList, LinkButton, Section, SectionHead } from '../components/ui';
import { ShotFrame, useLightbox } from '../components/Shot';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink } from '../components/cards';
import { agentIcons } from '../components/agentIcons';

const modeOrder: AgentMode[] = ['off', 'assist', 'semi', 'auto'];

function Guards() {
  const { c } = useLocale();
  const h = c.pages.agentsHub;
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {h.guards.map((g, i) => (
        <li key={g} className="flex gap-3 rounded-lg bg-white/[0.04] p-4 text-[15px] leading-relaxed text-white/85 ring-1 ring-white/10">
          {i === 0 ? <Ban className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" /> : i === 2 ? <OctagonX className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" /> : <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />}{g}
        </li>
      ))}
    </ul>
  );
}

/** /agentic-ai – the 14 agents. */
export function Agents({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const h = c.pages.agentsHub;
  const hero = useLightbox(['aiAgents']);
  return (
    <>
      <PageHero dark trail={trailFor(page, locale)} eyebrow={h.eyebrow} title={h.title} lead={h.lead}
        aside={<><ShotFrame id="aiAgents" priority onOpen={() => hero.openAt(0)} sizes="(min-width: 1024px) 640px, 100vw" />{hero.node}</>}>
        <p className="mt-6 flex items-center gap-2 text-[14px] text-white/60"><KeyRound className="h-4 w-4 text-accent-300" aria-hidden="true" />{h.providers}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('solution:ai')} variant="white">{c.solutions.ai.name}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-modes">
        <SectionHead title={h.modesTitle} lead={h.modesLead} id="h-modes" />
        <ol className="grid gap-px overflow-hidden rounded-xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {modeOrder.map((m, i) => (
            <li key={m} className="bg-white p-6">
              <span className="flex items-center gap-2">
                <span className="flex gap-0.5" aria-hidden="true">{modeOrder.map((_, j) => <span key={j} className={`h-1.5 w-4 rounded-full ${j <= i ? 'bg-accent-600' : 'bg-slate-200'}`} />)}</span>
                <span className="text-[12px] font-bold text-ink-soft">{i}</span>
              </span>
              <h3 className="mt-4 font-display text-[18px] font-bold text-ink">{h.modes[m].name}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{h.modes[m].text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <section className="bg-navy py-16 text-white sm:py-24" aria-labelledby="h-pipeline">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8">
          <SectionHead title={h.pipelineTitle} id="h-pipeline" light />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {h.pipeline.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-white/[0.04] p-5 ring-1 ring-white/10">
                <span className="font-mono text-[12px] text-accent-300">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-[16px] font-bold">{s.title}</h3>
                <p className="mt-1 text-[14px] leading-snug text-white/65">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12"><Guards /></div>
        </div>
      </section>

      <Section labelledBy="h-groups">
        <SectionHead title={h.groupsTitle} lead={h.groupsLead} id="h-groups" />
        <div className="space-y-12">
          {c.agents.groups.map(g => (
            <div key={g.title}>
              <div className="mb-5 border-b border-slate-200 pb-3"><h3 className="font-display text-[20px] font-bold text-ink">{g.title}</h3><p className="mt-1 text-[15px] text-ink-muted">{g.lead}</p></div>
              <ul className="grid gap-4 lg:grid-cols-2">
                {g.agents.map(a => { const I = agentIcons[a.icon]; return (
                  <li key={a.code}>
                    <Link to={path(`agent:${a.code}`)} className="group flex h-full flex-col rounded-xl bg-white p-6 ring-1 ring-slate-200 transition hover:shadow-card hover:ring-brand/50">
                      <span className="flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-accent-300"><I className="h-5 w-5" aria-hidden="true" /></span>
                        <span className="min-w-0"><span className="block font-display text-[17px] font-bold text-ink group-hover:text-brand">{a.name}</span><span className="block font-mono text-[11.5px] text-ink-soft">{a.code} · {c.solutions[a.module].name}</span></span>
                      </span>
                      <span className="mt-3 text-[15px] leading-relaxed text-ink-muted">{a.short}</span>
                      <span className="mt-4 flex items-start gap-2 text-[13.5px] text-ink-muted"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span><strong className="font-semibold text-ink">{c.ui.agent.trigger}:</strong> {a.trigger}</span></span>
                      <ul className="mt-3 space-y-1.5">{a.does.map(d => <li key={d} className="flex gap-2 text-[14px] text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{d}</li>)}</ul>
                      <span className="mt-4 flex gap-2 rounded-md bg-canvas px-3 py-2 text-[13.5px] text-ink-muted"><CircleSlash className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />{a.never}</span>
                    </Link>
                  </li>
                ); })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-gateway">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHead title={h.gatewayTitle} lead={h.providers} id="h-gateway" />
            <ul className="-mt-4 space-y-5">{h.gateway.map(g => <li key={g.title}><h3 className="font-display text-[17px] font-bold text-ink">{g.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{g.text}</p></li>)}</ul>
          </div>
          <ShotFrame id="aiGateway" sizes="(min-width: 1024px) 640px, 100vw" />
        </div>
      </Section>

      <Section labelledBy="h-faq"><div className="mx-auto max-w-3xl"><FaqList title={c.ui.agent.faq} faq={h.faq} id="h-faq" /></div></Section>
      <CtaBand />
    </>
  );
}

/** /agentic-ai/<agent> */
export function AgentDetail({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const code = page.param as AgentCode;
  const a = agentCard(c, code);
  const d = c.agents.details[code];
  const u = c.ui.agent;
  const I = agentIcons[a.icon];
  const shot = d.shot ?? 'aiAgents';
  const hero = useLightbox([shot]);
  const group = c.agents.groups.find(g => g.agents.some(x => x.code === code))!;
  const blocks = [
    { title: u.reads, items: d.reads, Icon: Eye },
    { title: u.checks, items: d.checks, Icon: FileSearch },
    { title: u.proposes, items: d.proposes, Icon: Lightbulb },
    { title: u.result, items: d.result, Icon: Inbox },
  ];
  return (
    <>
      <PageHero dark trail={trailFor(page, locale)} eyebrow={`${u.suffix} · ${a.code}`} title={a.name} lead={d.summary}
        aside={<><ShotFrame id={shot} priority onOpen={() => hero.openAt(0)} sizes="(min-width: 1024px) 640px, 100vw" />{hero.node}</>}>
        <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 text-[14.5px] sm:grid-cols-2">
          <div><dt className="text-white/50">{u.module}</dt><dd className="mt-1"><Link to={path(`solution:${a.module}`)} className="font-semibold text-accent-300 hover:underline">{c.solutions[a.module].name}</Link></dd></div>
          <div><dt className="text-white/50">{u.trigger}</dt><dd className="mt-1 text-white/85">{a.trigger}</dd></div>
          <div className="sm:col-span-2"><dt className="text-white/50">{u.who}</dt><dd className="mt-1 flex gap-2 text-white/85"><UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{d.who}</dd></div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('ai-agents')} variant="white">{c.ui.nav.allAgents}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-blocks">
        <h2 id="h-blocks" className="sr-only">{a.name}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {blocks.map(({ title, items, Icon }) => (
            <div key={title} className="rounded-xl bg-white p-6 ring-1 ring-slate-200">
              <h3 className="flex items-center gap-2.5 font-display text-[18px] font-bold text-ink"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>{title}</h3>
              <ul className="mt-4 space-y-2.5">{items.map(t => <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed text-ink"><Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-example">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHead title={u.example} lead={u.exampleNote} id="h-example" />
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-accent-300"><I className="h-7 w-7" aria-hidden="true" /></span>
          </div>
          <ol className="space-y-3">
            {d.example.map((s, i) => <li key={s} className="flex gap-4 rounded-xl bg-white p-5 ring-1 ring-slate-200"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white">{i + 1}</span><span className="text-[15px] leading-relaxed text-ink">{s}</span></li>)}
          </ol>
        </div>
      </Section>

      <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="h-guard">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8">
          <SectionHead title={u.guardTitle} id="h-guard" light />
          <p className="-mt-6 mb-8 flex max-w-3xl gap-3 text-[16px] leading-relaxed text-white/80"><CircleSlash className="mt-1 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{a.never}</p>
          <Guards />
        </div>
      </section>

      {d.faq?.length ? <Section labelledBy="h-faq"><div className="mx-auto max-w-3xl"><FaqList title={u.faq} faq={d.faq} id="h-faq" /></div></Section> : null}

      <Section tone="canvas" labelledBy="h-same">
        <SectionHead title={`${u.sameGroup}: ${group.title}`} id="h-same" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {group.agents.filter(x => x.code !== code).map(x => <li key={x.code}><AgentCardLink code={x.code} /></li>)}
          <li><Link to={path('ai-agents')} className="flex h-full items-center justify-center gap-2 rounded-xl border border-dashed border-brand-200 p-5 text-[15px] font-semibold text-brand hover:bg-brand-50"><ListChecks className="h-5 w-5" aria-hidden="true" />{c.ui.nav.allAgents}</Link></li>
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
