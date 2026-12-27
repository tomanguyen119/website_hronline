import { Link } from 'react-router-dom';
import { AgeGenderScreen, CheckinScreen, TimesheetScreen } from '../components/appScreens';
import { ArrowRight, Bot, CalendarCheck, Check, Cloud, Info, Server } from 'lucide-react';
import { agentKeys, solutionKeys, type PageDef, type SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { moduleGroups } from '../content/moduleGroups';
import { Container, FaqList, IconTile, LinkButton, Section, SectionHead, TextLink } from '../components/ui';
import { useLightbox } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink } from '../components/cards';
import { BrandGlow, BrandWaves } from '../components/brand/Wave';
import { SolutionIcon } from '../components/icons';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ProductShot, ShotProvenance } from '../components/product/ProductShot';
import { ShotCarousel } from '../components/product/ShotCarousel';
import { ChipNav, SideNav, type NavItem } from '../components/product/InPageNav';
import { FeatureGroupCard, Heading, StatusLegend, Stepper, statusCounts } from '../components/product/blocks';
import { ModuleCard } from '../components/product/ModuleCard';
import { AnalyticsShowcase, ApprovalShowcase, DevicePair, DeviceShowcase, ModuleDevices, pairFor, useShowcaseCopy } from '../components/product/Showcase';

/** /san-pham – product overview. */
export function Product({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.product;
  const hero = useLightbox(['appLauncher']);
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker>{p.eyebrow}</Kicker>} title={p.title} lead={p.lead}
        aside={<><ProductShot id="appLauncher" priority onOpen={() => hero.openAt(0)} /><ShotProvenance className="mt-4" />{hero.node}</>}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('features')} variant="outline" size="lg">{c.ui.nav.allFeatures}</LinkButton>
        </div>
      </ProductHero>

      <Section labelledBy="h-pillars">
        <SectionHead title={p.pillarsTitle} lead={p.pillarsLead} id="h-pillars" accent={2} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {moduleGroups.map(g => (
            <div key={g.id} className={`relative overflow-hidden rounded-2xl border p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-float motion-reduce:transform-none ${g.id === 'data' ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
              <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
              {g.id === 'data' && <BrandGlow className="opacity-40" />}
              <h3 className="relative font-display text-[16px] font-bold">{c.ui.groups[g.id].title}</h3>
              <p className={`relative mt-1 text-[13px] ${g.id === 'data' ? 'text-white/75' : 'text-ink-muted'}`}>{c.ui.groups[g.id].desc}</p>
              <ul className="relative mt-4 space-y-0.5">
                {g.keys.map(k => <li key={k}><Link to={path(`solution:${k}`)} className={`-mx-2 flex min-h-[40px] items-center gap-2.5 rounded-lg px-2 text-[14px] font-medium transition-colors ${g.id === 'data' ? 'text-white/90 hover:bg-white/10' : 'text-ink hover:bg-brand-50 hover:text-brand-700'}`}>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${g.id === 'data' ? 'bg-white/10 text-accent-300' : 'bg-brand-gradient-vivid text-white'}`}><SolutionIcon k={k} className="h-3.5 w-3.5" /></span>{c.solutions[k].name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft" labelledBy="h-foundation">
        <SectionHead title={p.foundationTitle} id="h-foundation" accent={2} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.foundation.map(f => <li key={f.title}><IconTile icon={<Check className="h-5 w-5" aria-hidden="true" />} title={f.title} text={f.text} /></li>)}
        </ul>
      </Section>

      <Section labelledBy="h-tour">
        <SectionHead title={p.tourTitle} lead={p.tourLead} id="h-tour" accent={2} />
        <ShotCarousel ids={p.tour} />
      </Section>

      <ApprovalShowcase tone="canvas" />
      <AnalyticsShowcase dark />
      <DeviceShowcase tone="white" />

      <Section tone="canvas" labelledBy="h-deploy">
        <SectionHead title={p.deployTitle} id="h-deploy" accent={2} />
        <DeployPair />
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink to={path('pricing')}>{c.ui.nav.pricing}</TextLink>
          <TextLink to={path('security')}>{c.ui.nav.security}</TextLink>
          <TextLink to={path('architecture')}>{c.ui.nav.architecture}</TextLink>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

function DeployPair() {
  const { c } = useLocale();
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {c.pages.product.deploy.map((d, i) => (
        <div key={d.title} className={`relative isolate overflow-hidden rounded-3xl p-7 sm:p-9 ${i === 0 ? 'border border-brand-200 bg-white shadow-float' : 'bg-navy text-white shadow-shot'}`}>
          {i === 0
            ? <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-brand-gradient-vivid opacity-[0.12] blur-2xl" aria-hidden="true" />
            : <><BrandGlow className="-z-10 opacity-50" /><BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 -z-10 h-20" /></>}
          <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
          <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${i === 0 ? 'bg-brand-gradient-vivid text-white shadow-glow' : 'bg-white/10 text-accent-300 ring-1 ring-white/20'}`}>
            {i === 0 ? <Cloud className="h-7 w-7" aria-hidden="true" /> : <Server className="h-7 w-7" aria-hidden="true" />}
          </span>
          <h3 className={`mt-5 font-display text-[24px] font-extrabold tracking-[-0.01em] sm:text-[28px] ${i === 0 ? 'text-gradient' : 'text-gradient-light'}`}>{d.title}</h3>
          <p className={`mt-2 text-[15.5px] leading-relaxed ${i === 0 ? 'text-ink-muted' : 'text-white/80'}`}>{d.text}</p>
        </div>
      ))}
    </div>
  );
}

/** /tinh-nang – all modules grouped by pillar. */
export function FeaturesHub({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const p = c.pages.features;
  const nav: NavItem[] = moduleGroups.map(g => ({ id: `g-${g.id}`, label: c.ui.groups[g.id].title }));
  const stats = [
    { v: solutionKeys.length, l: t.modulesCount },
    { v: moduleGroups.length, l: locale === 'vi' ? 'trụ cột' : 'pillars' },
    { v: agentKeys.length, l: t.allAgentsCount },
  ];
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker>{p.eyebrow}</Kicker>} title={p.title} lead={p.lead} wideAside={false}
        aside={
          <ol className="hidden rounded-2xl border border-brand-100 bg-white/95 p-2 shadow-shot backdrop-blur lg:block">
            {moduleGroups.map((g, i) => (
              <li key={g.id}><a href={`#g-${g.id}`} className="group flex min-h-[56px] items-center gap-4 rounded-xl px-4 py-2.5 transition-colors hover:bg-brand-50">
                <span className="font-display text-[13px] font-bold text-accent-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0 flex-1"><span className="block font-display text-[15.5px] font-bold text-ink group-hover:text-brand-700">{c.ui.groups[g.id].title}</span><span className="block truncate text-[13px] text-ink-muted">{c.ui.groups[g.id].desc}</span></span>
                <span className="flex -space-x-1.5" aria-hidden="true">{g.keys.slice(0, 3).map(k => <span key={k} className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient-vivid text-white ring-2 ring-white"><SolutionIcon k={k} className="h-3.5 w-3.5" /></span>)}</span>
                <span className="w-6 text-right font-display text-[14px] font-bold text-brand-700">{g.keys.length}</span>
              </a></li>
            ))}
          </ol>
        }
        below={
          <dl className="relative mt-10 grid max-w-2xl grid-cols-3 divide-x divide-brand-100 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card">
            {stats.map(s => <div key={s.l} className="px-4 py-4 sm:px-6"><dt className="sr-only">{s.l}</dt><dd><span className="block font-display text-[30px] font-extrabold leading-none sm:text-[38px]"><span className="text-gradient">{s.v}</span></span><span className="mt-1.5 block text-[13px] font-medium text-ink-muted">{s.l}</span></dd></div>)}
          </dl>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('quote')} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
      </ProductHero>
      <ChipNav items={nav} always />
      {moduleGroups.map((g, i) => (
        <section key={g.id} id={`g-${g.id}`} aria-labelledby={`h-g-${g.id}`} className={`scroll-mt-[124px] py-16 sm:py-20 ${i % 2 ? 'bg-brand-gradient-soft' : 'bg-white'}`}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
              <div className="lg:sticky lg:top-[148px] lg:self-start">
                <p className="flex items-center gap-2.5 font-display text-[13px] font-bold tracking-[0.08em] text-accent-700"><span className="h-[3px] w-7 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{String(i + 1).padStart(2, '0')} <span className="font-medium text-ink-soft">/ {String(moduleGroups.length).padStart(2, '0')}</span></p>
                <h2 id={`h-g-${g.id}`} className="mt-2 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[32px]">{c.ui.groups[g.id].title}</h2>
                <p className="mt-3 max-w-[40ch] text-[15.5px] leading-relaxed text-ink-muted">{c.ui.groups[g.id].desc}</p>
                <p className="mt-4 inline-flex items-center rounded-full bg-brand-50 px-3 py-1 font-display text-[13px] font-semibold text-brand-700 ring-1 ring-brand-100">{g.keys.length} {t.modulesCount}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">{g.keys.map((k, j) => <li key={k} className={g.keys.length % 2 && j === g.keys.length - 1 ? 'sm:col-span-2' : ''}><ModuleCard k={k} /></li>)}</ul>
            </div>
          </Container>
        </section>
      ))}
      <ApprovalShowcase tone="white" />
      <AnalyticsShowcase dark />
      <DeviceShowcase tone="canvas" />
      <section className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-20" aria-labelledby="h-ai-band">
        <BrandGlow className="-z-10 opacity-40" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_at_left,black,transparent_70%)]" aria-hidden="true" />
        <Container className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient-vivid shadow-glow"><Bot className="h-7 w-7 text-white" aria-hidden="true" /></span>
            <div><h2 id="h-ai-band" className="font-display text-[22px] font-bold sm:text-[26px]">{p.aiTitle}</h2><p className="mt-2 max-w-[65ch] text-[15.5px] leading-relaxed text-white/90">{p.aiText}</p></div>
          </div>
          <LinkButton to={path('ai-agents')} variant="light" size="lg" arrow className="shrink-0">{c.ui.nav.allAgents}</LinkButton>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

const extendedModules = new Set<SolutionKey>(['documents', 'esign', 'assets', 'tasks', 'work-reports', 'teams', 'comms', 'calendar', 'nocode', 'rewards']);

/** A module page, e.g. /tinh-nang-cham-cong.html: pain → 4-step process → capabilities → module relations → agents → FAQ. */
export function Solution({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const s = c.solutions[page.param as SolutionKey];
  const mod = s.key.toUpperCase().replace(/-/g, '_');
  const agents = s.key === 'ai' ? s.agents ?? [] : s.agents ?? [];
  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<SolutionIcon k={s.key} className="h-3.5 w-3.5" />}>{s.product}<span className="mx-1.5 opacity-60" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={<ModuleScene k={s.key} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=${mod}`} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('quote')}?module=${mod}`} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
        {extendedModules.has(s.key) && <p className="mt-6 max-w-xl text-[14px] text-ink-muted">{t.extendedNote}</p>}
      </ProductHero>

      {s.pains?.length ? (
        <Section labelledBy="h-pains" size="lg">
          <BandHead id="h-pains" eyebrow={t.painEyebrow} title={t.painTitle} lead={s.short} />
          <NumberedList items={s.pains} />
        </Section>
      ) : null}

      {s.process?.length ? (
        <Section tone="tint" labelledBy="h-process" size="lg">
          <BandHead id="h-process" eyebrow={t.processEyebrow} title={s.flowTitle} lead={t.processLead} />
          <ProcessFlow steps={s.process} labels={t.stages} />
        </Section>
      ) : null}

      {s.capabilities?.length ? (
        <Section labelledBy="h-caps" size="lg">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>{t.capEyebrow}</Eyebrow>
              <h2 id="h-caps" className={`${bandTitle} text-ink`}>{t.capTitle}</h2>
              <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-ink-muted">{t.capNote}</p>
            </div>
            <CapabilityList items={s.capabilities} />
          </div>
        </Section>
      ) : null}

      {s.connections?.length ? <ConnectionsBand k={s.key} items={s.connections} eyebrow={t.connEyebrow} title={t.connTitle} lead={t.connLead} /> : null}

      {agents.length ? (
        <Section labelledBy="h-agents" size="lg">
          <BandHead id="h-agents" eyebrow={t.agentEyebrow} title={t.agentTitle} lead={t.agentLead} aside={<p className="mt-5"><TextLink to={path('ai-agents')}>{c.ui.nav.allAgents}</TextLink></p>} />
          <ul className={`mt-12 grid gap-x-10 ${agents.length > 2 ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
            {agents.map(code => <li key={code}><AgentRow code={code} /></li>)}
          </ul>
        </Section>
      ) : null}

      {s.faq?.length ? (
        <Section tone="tint" labelledBy="h-faq" size="lg">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div><Eyebrow>{t.faqEyebrow}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{c.ui.solution.faq}</h2>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3"><TextLink to={path('features')}>{c.ui.nav.allFeatures}</TextLink></div></div>
            <FaqList faq={s.faq} />
          </div>
        </Section>
      ) : null}
      <CtaBand title={t.ctaTitle(s.name)} text={t.ctaText} />
    </>
  );
}

/** One agent as a list row: icon, name, what it does, link. */
export function AgentRow({ code }: { code: AgentCode }) {
  const { c, path } = useLocale();
  const a = agentCard(c, code);
  const I = agentIcons[a.icon];
  return (
    <Link to={path(`agent:${code}`)} className="group flex items-start gap-4 border-t border-line py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-accent-300"><I className="h-5 w-5" aria-hidden="true" /></span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[17px] font-semibold text-ink group-hover:text-brand-700">{a.name}<ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
        <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{a.short}</span>
      </span>
    </Link>
  );
}
