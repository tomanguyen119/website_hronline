import { Link } from 'react-router-dom';
import { ArrowRight, Ban, Check, Eye, FileSearch, Inbox, Lightbulb, UserCheck } from 'lucide-react';
import { type AgentCode, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { agentCard } from '../content/agentCard';
import type { AgentCard } from '../content/types';
import { Container, Eyebrow, FaqList, LinkButton, Section, TextLink } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { BrandWaves } from '../components/brand/Wave';
import { agentIcons } from '../components/agentIcons';
import { SolutionIcon } from '../components/icons';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { BandHead, ProcessFlow, bandTitle } from '../components/product/bands';
import { AgentScene, ModuleScene } from '../components/moduleScenes';

/** Navy band listing what agents never do (shared by the hub and every agent page). */
function NeverBand({ eyebrow, title, lead, extra, points }: { eyebrow: string; title: string; lead?: string; extra?: string; points?: string[] }) {
  const t = useCopy();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-never">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow light>{eyebrow}</Eyebrow>
            <h2 id="h-never" className={`${bandTitle} text-white`}>{title}</h2>
            {lead && <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{lead}</p>}
            {points?.length ? <ul className="mt-8 space-y-3">{points.map(p => <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-white/85"><Check className="mt-1 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{p}</li>)}</ul> : null}
          </div>
          <div>
            <p className="text-eyebrow font-semibold uppercase text-accent-300">{t.neverTitle}</p>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
              {t.never.map(x => <li key={x} className="flex items-start gap-3 bg-navy/95 p-6 text-[16px] font-medium text-white"><Ban className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />{x}</li>)}
            </ul>
            {extra && <p className="mt-6 flex gap-3 rounded-2xl bg-white/[0.06] p-5 text-[15px] leading-relaxed text-white/85 ring-1 ring-inset ring-white/15"><UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{extra}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One agent as a directory row: name and module, then input → proposal → approver. */
function AgentLine({ a }: { a: AgentCard }) {
  const { c, path } = useLocale();
  const t = useCopy();
  const d = c.agents.details?.[a.code];
  const I = agentIcons[a.icon];
  return (
    <li className="border-t border-line py-7">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_2.1fr] lg:gap-10">
        <Link to={path(`agent:${a.code}`)} className="group flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-accent-300"><I className="h-5 w-5" aria-hidden="true" /></span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-[18px] font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">{a.name}<ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
            <span className="mt-1 flex items-center gap-1.5 text-[13.5px] text-ink-muted"><SolutionIcon k={a.module} className="h-3.5 w-3.5" />{c.solutions[a.module].name}</span>
            <span className="mt-2 block text-[15px] leading-relaxed text-ink-muted">{a.short}</span>
          </span>
        </Link>
        {d && (
          <dl className="grid gap-px overflow-hidden rounded-2xl bg-line text-[14.5px] sm:grid-cols-3">
            {([[t.agentIn, d.reads.slice(0, 2)], [t.agentOut, d.proposes.slice(0, 2)], [t.agentWho, [d.who]]] as [string, string[]][]).map(([h, xs], i) => (
              <div key={h} className={`p-4 sm:p-5 ${i === 2 ? 'bg-mint' : 'bg-canvas'}`}>
                <dt className="text-eyebrow font-semibold uppercase text-accent-700">{h}</dt>
                <dd className="mt-2.5"><ul className="space-y-1.5">{xs.map(x => <li key={x} className="leading-snug text-ink">{x}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </li>
  );
}

/** /agentic-ai – the agents built into HROnline. */
export function Agents({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const h = c.pages.agentsHub;
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark>{h.eyebrow}</Kicker>} title={h.title} lead={h.lead}
        aside={<ModuleScene k="ai" light />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('solution:ai')} variant="white" size="lg">{c.solutions.ai.name}</LinkButton>
        </div>
      </ProductHero>

      <Section labelledBy="h-flow" size="lg">
        <BandHead id="h-flow" eyebrow={h.flowEyebrow} title={h.flowTitle} lead={h.flowLead} />
        <ProcessFlow steps={h.flow} labels={t.stages} />
      </Section>

      <NeverBand eyebrow={h.guardsEyebrow} title={h.guardsTitle} lead={h.guardsLead} points={h.guards} />

      <Section tone="tint" labelledBy="h-groups" size="lg" className="scroll-mt-[96px]" id="agents">
        <BandHead id="h-groups" eyebrow={h.groupsEyebrow} title={h.groupsTitle} lead={h.groupsLead} />
        <div className="mt-12 space-y-16 lg:mt-16">
          {c.agents.groups.map(g => (
            <div key={g.title}>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{g.title}</h3>
              <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">{g.lead}</p>
              <ul className="mt-6 border-b border-line">{g.agents.map(a => <AgentLine key={a.code} a={a} />)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-ink-muted">{h.availability}</p>
      </Section>

      <Section labelledBy="h-faq" size="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><Eyebrow>{t.faqEyebrow}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{c.ui.agent.faq}</h2></div>
          <FaqList faq={h.faq} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

/** /agentic-ai/<agent> */
export function AgentDetail({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const code = page.param as AgentCode;
  const a = agentCard(c, code);
  const d = c.agents.details[code];
  const u = c.ui.agent;
  const I = agentIcons[a.icon];
  const group = c.agents.groups.find(g => g.agents.some(x => x.code === code))!;
  const stages = [
    { title: u.reads, items: d.reads, Icon: Eye, label: t.stages[0] },
    { title: t.detection, items: d.checks, Icon: FileSearch, label: t.stages[1] },
    { title: u.proposes, items: d.proposes, Icon: Lightbulb, label: t.stages[2] },
    { title: u.result, items: d.result, Icon: Inbox, label: t.stages[3] },
  ];
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)}
        kicker={<Kicker dark icon={<I className="h-3.5 w-3.5" aria-hidden="true" />}>{t.agentEyebrow}<span className="mx-1.5 text-white/40" aria-hidden="true">/</span>{c.solutions[a.module].name}</Kicker>}
        title={a.name} lead={d.summary}
        aside={<AgentScene name={a.name} findings={d.checks} who={d.who} />}>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/15 text-[15px] ring-1 ring-white/15 sm:grid-cols-2">
          <div className="bg-navy p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.module}</dt><dd className="mt-1"><Link to={path(`solution:${a.module}`)} className="font-semibold text-accent-300 underline-offset-4 hover:underline">{c.solutions[a.module].name}</Link></dd></div>
          <div className="bg-navy p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.trigger}</dt><dd className="mt-1 text-white">{a.trigger}</dd></div>
          <div className="bg-navy p-4 sm:col-span-2"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{t.agentWho}</dt><dd className="mt-1 flex gap-2 text-white"><UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{d.who}</dd></div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('ai-agents')} variant="white" size="lg">{c.ui.nav.allAgents}</LinkButton>
        </div>
      </ProductHero>

      <Section labelledBy="h-how" size="lg">
        <BandHead id="h-how" eyebrow={t.agentFlow} title={locale === 'vi' ? 'Đầu vào, phân tích, đề xuất và kết quả' : 'Input, analysis, proposal and result'} lead={a.short} />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {stages.map(({ title, items, Icon, label }, i) => {
            const gate = i === 2;
            return (
              <li key={title} className={`flex flex-col rounded-3xl border p-6 sm:p-7 ${gate ? 'border-brand-700 bg-brand-700 text-white' : 'border-line bg-white'}`}>
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${gate ? 'bg-white text-brand-700' : 'bg-brand-100 text-brand-700'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className={`text-eyebrow font-semibold uppercase ${gate ? 'text-white' : 'text-accent-700'}`}>{i + 1} · {label}</span>
                </div>
                <h3 className={`mt-5 text-[19px] font-semibold leading-snug tracking-[-0.015em] ${gate ? 'text-white' : 'text-ink'}`}>{title}</h3>
                {gate && <p className="mt-1.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-white/90"><UserCheck className="h-4 w-4" aria-hidden="true" />{t.needsApproval}</p>}
                <ul className="mt-4 space-y-2.5">
                  {items.map(x => <li key={x} className={`flex gap-2.5 text-[15px] leading-[1.55] ${gate ? 'text-white/90' : 'text-ink'}`}><Check className={`mt-1 h-4 w-4 shrink-0 ${gate ? 'text-accent-200' : 'text-accent-700'}`} aria-hidden="true" /><span>{x}</span></li>)}
                </ul>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="tint" labelledBy="h-example" size="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-[120px] lg:self-start">
            <Eyebrow>{t.illustrative}</Eyebrow>
            <h2 id="h-example" className={`${bandTitle} text-ink`}>{u.example}</h2>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink-muted">{u.exampleNote}</p>
          </div>
          <ol className="relative">
            {d.example.map((s, i) => (
              <li key={s} className="relative flex gap-5 pb-6 last:pb-0">
                {i < d.example.length - 1 && <span className="absolute left-[19px] top-11 h-[calc(100%-40px)] w-0.5 rounded-full bg-brand-200" aria-hidden="true" />}
                <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold ${i === d.example.length - 1 ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 ring-2 ring-brand-200'}`}>{i + 1}</span>
                <p className="flex-1 rounded-2xl border border-line bg-white px-5 py-4 text-[15.5px] leading-[1.6] text-ink">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <NeverBand eyebrow={a.name} title={u.guardTitle} extra={a.never} />

      {d.faq?.length ? (
        <Section labelledBy="h-faq" size="lg">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div><Eyebrow>{t.faqEyebrow}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{u.faq}</h2></div>
            <FaqList faq={d.faq} />
          </div>
        </Section>
      ) : null}

      <Section tone="tint" labelledBy="h-same" size="lg">
        <BandHead id="h-same" eyebrow={u.sameGroup} title={group.title} lead={group.lead} aside={<p className="mt-5"><TextLink to={path('ai-agents')}>{c.ui.nav.allAgents}</TextLink></p>} />
        {group.agents.length > 1
          ? <ul className="mt-10 border-b border-line">{group.agents.filter(x => x.code !== code).map(x => <AgentLine key={x.code} a={x} />)}</ul>
          : null}
      </Section>
      <CtaBand />
    </>
  );
}
