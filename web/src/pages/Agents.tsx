import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bot, Check, Clock, Eye, FileSearch, FlaskConical, Inbox, KeyRound, Lightbulb, ListChecks, UserCheck } from 'lucide-react';
import { agentKeys, type AgentCode, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { agentCard } from '../content/agentCard';
import type { AgentCard } from '../content/types';
import { Container, FaqList, LinkButton, TextLink } from '../components/ui';
import { useLightbox } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink } from '../components/cards';
import { BrandGlow } from '../components/brand/Wave';
import { agentIcons } from '../components/agentIcons';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ProductShot, ShotProvenance } from '../components/product/ProductShot';
import { ChipNav, type NavItem } from '../components/product/InPageNav';
import { Heading } from '../components/product/blocks';
import { ModeLadder, RunLoop, SafetyPanel } from '../components/product/agentViz';

const band = 'scroll-mt-[124px] py-16 sm:py-24';

/** Navy band with a faint grid and blue/teal glow – the AI visual language. Text sits on navy, never on the glow alone. */
function NavyBand({ id, labelledBy, children, deep = false }: { id: string; labelledBy: string; children: ReactNode; deep?: boolean }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${band} relative overflow-hidden ${deep ? 'bg-navy-900' : 'bg-navy'} text-white`}>
      <BrandGlow className={deep ? 'opacity-50' : 'opacity-80'} />
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-gradient-vivid opacity-60" aria-hidden="true" />
      <Container className="relative">{children}</Container>
    </section>
  );
}

function AgentTile({ a }: { a: AgentCard }) {
  const { c, path } = useLocale();
  const u = c.ui.agent;
  const I = agentIcons[a.icon];
  return (
    <Link to={path(`agent:${a.code}`)} className="group block h-full rounded-2xl bg-gradient-to-br from-brand-300 via-brand-100 to-accent-300 p-px shadow-card transition duration-200 hover:-translate-y-1 hover:bg-brand-gradient-vivid hover:shadow-float motion-reduce:transform-none">
     <span className="flex h-full flex-col rounded-[15px] bg-white p-6 sm:p-7">
      <span className="flex items-start gap-4">
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><I className="h-[22px] w-[22px]" aria-hidden="true" /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2"><span className="font-display text-[17.5px] font-bold text-ink group-hover:text-brand">{a.name}</span><ArrowUpRight className="h-5 w-5 shrink-0 text-brand-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand motion-reduce:transform-none" aria-hidden="true" /></span>
          <span className="mt-0.5 block text-[12.5px] text-ink-soft"><span className="rounded bg-brand-50 px-1.5 py-px font-mono text-[11.5px] text-brand-700">{a.code}</span> · {c.solutions[a.module].name}</span>
        </span>
      </span>
      <span className="mt-4 text-[15px] leading-[1.6] text-ink-muted">{a.short}</span>
      <span className="mt-4 flex items-start gap-2 text-[13.5px] leading-snug text-ink-muted"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" /><span><strong className="font-semibold text-ink">{u.trigger}:</strong> {a.trigger}</span></span>
      <ul className="mt-4 hidden flex-1 space-y-2 border-t border-slate-100 pt-4 sm:block">{a.does.map(d => <li key={d} className="flex gap-2.5 text-[14px] leading-snug text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{d}</li>)}</ul>
     </span>
    </Link>
  );
}

/** /agentic-ai – the 14 agents. */
export function Agents({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const h = c.pages.agentsHub;
  const hero = useLightbox(['aiAgents']);
  const nav: NavItem[] = [
    { id: 'modes', label: locale === 'vi' ? 'Chế độ chạy' : 'Run modes' },
    { id: 'loop', label: locale === 'vi' ? 'Vòng chạy' : 'Run loop' },
    { id: 'safety', label: locale === 'vi' ? 'Giới hạn an toàn' : 'Safety limits' },
    { id: 'agents', label: `${agentKeys.length} ${t.allAgentsCount}` },
    { id: 'gateway', label: 'AI Gateway' },
    { id: 'faq', label: c.ui.agent.faq },
  ];
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark icon={<Bot className="h-3.5 w-3.5" aria-hidden="true" />}>{h.eyebrow} · {agentKeys.length} {t.allAgentsCount}</Kicker>}
        title={h.title} lead={h.lead}
        aside={<><ProductShot id="aiAgents" dark priority onOpen={() => hero.openAt(0)} /><ShotProvenance light className="mt-4" />{hero.node}</>}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('solution:ai')} variant="white" size="lg">{c.solutions.ai.name}</LinkButton>
        </div>
        <p className="mt-6 flex items-start gap-2 text-[13.5px] leading-relaxed text-white/75"><KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{h.providers}</p>
      </ProductHero>

      <ChipNav items={nav} always />

      <section id="modes" aria-labelledby="h-modes" className={`${band} bg-brand-gradient-soft`}>
        <Container>
          <Heading id="h-modes" eyebrow={nav[0].label} title={h.modesTitle} lead={h.modesLead} />
          <ModeLadder />
        </Container>
      </section>

      <NavyBand id="loop" labelledBy="h-pipeline">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Heading id="h-pipeline" eyebrow={nav[1].label} title={h.pipelineTitle} light />
            <p className="-mt-2 flex max-w-[52ch] gap-3 rounded-xl bg-accent-700/20 p-4 text-[15px] leading-relaxed text-white ring-1 ring-accent-300/40 backdrop-blur">
              <UserCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />
              <span><strong className="font-semibold text-white">{h.pipeline[3].title}:</strong> {h.pipeline[3].text}. {h.modes.auto.text}</span>
            </p>
          </div>
          <RunLoop />
        </div>
      </NavyBand>

      <NavyBand id="safety" labelledBy="h-safety" deep>
        <Heading id="h-safety" eyebrow={nav[2].label} title={c.ui.agent.guardTitle} light />
        <SafetyPanel />
      </NavyBand>

      <section id="agents" aria-labelledby="h-groups" className={`${band} bg-canvas`}>
        <Container>
          <Heading id="h-groups" title={h.groupsTitle} lead={h.groupsLead} />
          <div className="space-y-14 lg:space-y-16">
            {c.agents.groups.map((g, gi) => (
              <div key={g.title} className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
                <div className="lg:sticky lg:top-[148px] lg:self-start">
                  <span className="block h-1 w-16 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />
                  <p className="mt-4 flex items-baseline gap-2 text-[13px] font-semibold text-ink-muted"><span className="text-gradient font-display text-[30px] font-extrabold leading-none">{String(gi + 1).padStart(2, '0')}</span>· {g.agents.length} agent</p>
                  <h3 className="mt-1.5 font-display text-[21px] font-bold text-ink">{g.title}</h3>
                  <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-ink-muted">{g.lead}</p>
                </div>
                <ul className="grid gap-4 md:grid-cols-2">{g.agents.map(a => <li key={a.code}><AgentTile a={a} /></li>)}</ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="gateway" aria-labelledby="h-gateway" className={`${band} overflow-hidden bg-white`}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <div>
              <Heading id="h-gateway" eyebrow="AI Gateway" title={h.gatewayTitle} lead={h.providers} />
              <ul className="space-y-5">
                {h.gateway.map((g, i) => (
                  <li key={g.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient font-display text-[14px] font-bold text-white shadow-glow">{String(i + 1).padStart(2, '0')}</span>
                    <div><h3 className="font-display text-[17px] font-bold text-ink">{g.title}</h3><p className="mt-1 max-w-[56ch] text-[15px] leading-relaxed text-ink-muted">{g.text}</p></div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative"><div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-brand-gradient-soft" aria-hidden="true" /><div className="relative"><ProductShot id="aiGateway" /><ShotProvenance className="mt-4" /></div></div>
          </div>
        </Container>
      </section>

      <section id="faq" aria-labelledby="h-faq" className={`${band} bg-canvas`}>
        <Container><div className="mx-auto max-w-3xl"><FaqList title={c.ui.agent.faq} faq={h.faq} id="h-faq" /></div></Container>
      </section>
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
  const shot = d.shot ?? 'aiAgents';
  const hero = useLightbox([shot]);
  const group = c.agents.groups.find(g => g.agents.some(x => x.code === code))!;
  const nav: NavItem[] = [
    { id: 'how', label: t.agentFlow },
    { id: 'example', label: u.example },
    { id: 'modes', label: locale === 'vi' ? 'Chế độ chạy' : 'Run modes' },
    { id: 'limits', label: u.guardTitle },
    ...(d.faq?.length ? [{ id: 'faq', label: u.faq }] : []),
    { id: 'same', label: u.sameGroup },
  ];
  const stages = [
    { title: u.reads, items: d.reads, Icon: Eye, tone: 'plain' as const },
    { title: t.detection, items: d.checks, Icon: FileSearch, tone: 'rules' as const },
    { title: u.proposes, items: d.proposes, Icon: Lightbulb, tone: 'gate' as const },
    { title: u.result, items: d.result, Icon: Inbox, tone: 'plain' as const },
  ];
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)}
        kicker={<Kicker dark icon={<I className="h-3.5 w-3.5" aria-hidden="true" />}>{u.suffix}<span className="mx-1.5 text-white/40" aria-hidden="true">/</span><span className="font-mono text-[12px]">{a.code}</span></Kicker>}
        title={a.name} lead={d.summary}
        aside={<><ProductShot id={shot} dark priority onOpen={() => hero.openAt(0)} /><ShotProvenance light className="mt-4" />{hero.node}</>}>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/15 text-[14.5px] ring-1 ring-accent-300/30 sm:grid-cols-2">
          <div className="bg-navy-800/90 p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.module}</dt><dd className="mt-1"><Link to={path(`solution:${a.module}`)} className="font-semibold text-accent-300 underline-offset-4 hover:underline">{c.solutions[a.module].name}</Link></dd></div>
          <div className="bg-navy-800/90 p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.trigger}</dt><dd className="mt-1 text-white">{a.trigger}</dd></div>
          <div className="bg-navy-800/90 p-4 sm:col-span-2"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.who}</dt><dd className="mt-1 flex gap-2 text-white"><UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{d.who}</dd></div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('ai-agents')} variant="white" size="lg">{c.ui.nav.allAgents}</LinkButton>
        </div>
      </ProductHero>

      <ChipNav items={nav} always />

      <section id="how" aria-labelledby="h-how" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-how" eyebrow={a.name} title={t.agentFlow} lead={a.short} />
          <ol className="grid gap-4 lg:grid-cols-4 lg:gap-3">
            {stages.map(({ title, items, Icon, tone }, i) => (
              <li key={title} className="relative flex">
                <div className={`relative flex w-full flex-col overflow-hidden rounded-2xl p-6 shadow-card ring-1 ${tone === 'rules' ? 'bg-navy text-white ring-brand-500/40' : tone === 'gate' ? 'bg-amber-50 ring-amber-300' : 'bg-white ring-brand-100'}`}>
                  <span className={`absolute inset-x-0 top-0 h-1 ${tone === 'gate' ? 'bg-amber-400' : 'bg-brand-gradient-vivid'}`} aria-hidden="true" />
                  {tone === 'rules' && <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-400/20 blur-2xl" aria-hidden="true" />}
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone === 'rules' ? 'bg-brand-gradient-vivid text-white shadow-glow' : tone === 'gate' ? 'bg-white text-amber-700 ring-1 ring-amber-300' : 'bg-brand-gradient-vivid text-white'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className={`ml-auto font-display text-[26px] font-extrabold leading-none ${tone === 'rules' ? 'text-gradient-light' : tone === 'gate' ? 'text-amber-700' : 'text-gradient'}`} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className={`relative mt-4 font-display text-[17px] font-bold leading-snug ${tone === 'rules' ? 'text-white' : 'text-ink'}`}>{title}</h3>
                  {tone === 'rules' && <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-accent-300"><FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />{t.detectionNote}</p>}
                  {tone === 'gate' && <p className="mt-1 flex items-center gap-1.5 text-[12.5px] font-semibold text-amber-800"><UserCheck className="h-3.5 w-3.5" aria-hidden="true" />{t.needsApproval}</p>}
                  <ul className={`mt-4 space-y-2.5 ${tone === 'rules' ? '' : ''}`}>
                    {items.map((x, j) => (
                      <li key={x} className={`flex gap-2.5 text-[14.5px] leading-[1.55] ${tone === 'rules' ? 'text-white' : 'text-ink'}`}>
                        {tone === 'rules'
                          ? <span className="mt-0.5 shrink-0 self-start rounded bg-accent-400/15 px-1.5 py-px font-mono text-[11px] text-accent-200 ring-1 ring-accent-300/30">R{j + 1}</span>
                          : <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === 'gate' ? 'text-amber-700' : 'text-accent-700'}`} aria-hidden="true" />}
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {i < stages.length - 1 && <ArrowRight className="absolute -right-[14px] top-9 z-[1] hidden h-6 w-6 rounded-full bg-brand-gradient p-1 text-white shadow-glow lg:block" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="example" aria-labelledby="h-example" className={`${band} bg-brand-gradient-soft`}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-[148px] lg:self-start">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-300">{t.illustrative}</span>
              <Heading id="h-example" title={u.example} lead={u.exampleNote} />
            </div>
            <ol className="relative">
              {d.example.map((s, i) => (
                <li key={s} className="relative flex gap-5 pb-6 last:pb-0">
                  {i < d.example.length - 1 && <span className="absolute left-[19px] top-11 h-[calc(100%-40px)] w-0.5 rounded-full bg-gradient-to-b from-brand-400 to-accent-400" aria-hidden="true" />}
                  <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-bold ${i === d.example.length - 1 ? 'bg-brand-gradient text-white shadow-glow' : 'bg-white text-brand ring-2 ring-brand-200'}`}>{i + 1}</span>
                  <p className={`flex-1 rounded-2xl bg-white px-5 py-4 text-[15.5px] leading-[1.6] text-ink shadow-card ring-1 ${i === d.example.length - 1 ? 'ring-accent-300' : 'ring-brand-100'}`}>{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="modes" aria-labelledby="h-modes" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-modes" title={c.pages.agentsHub.modesTitle} lead={c.pages.agentsHub.modesLead} />
          <ModeLadder compact />
        </Container>
      </section>

      <NavyBand id="limits" labelledBy="h-guard" deep>
        <Heading id="h-guard" eyebrow={a.name} title={u.guardTitle} light />
        <SafetyPanel extra={a.never} />
      </NavyBand>

      {d.faq?.length ? (
        <section id="faq" aria-labelledby="h-faq" className={`${band} bg-white`}>
          <Container><div className="mx-auto max-w-3xl"><FaqList title={u.faq} faq={d.faq} id="h-faq" /></div></Container>
        </section>
      ) : null}

      <section id="same" aria-labelledby="h-same" className={`${band} bg-canvas`}>
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <Heading id="h-same" eyebrow={u.sameGroup} title={group.title} lead={group.lead} />
            <div className="mb-8 shrink-0 sm:mb-10"><TextLink to={path('ai-agents')}>{c.ui.nav.allAgents}</TextLink></div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.agents.filter(x => x.code !== code).map(x => <li key={x.code}><AgentCardLink code={x.code} /></li>)}
            <li><Link to={path('ai-agents')} className="flex h-full min-h-[120px] items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-300 bg-white/60 p-5 font-display text-[15px] font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"><ListChecks className="h-5 w-5" aria-hidden="true" />{c.ui.nav.allAgents}</Link></li>
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
