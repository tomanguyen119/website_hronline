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

const sec = 'scroll-mt-[124px] border-t border-brand-100 py-14 first:border-t-0 first:pt-0 sm:py-16 xl:scroll-mt-[96px]';

/** A module page, e.g. /tinh-nang-cham-cong.html. */
export function Solution({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const s = c.solutions[page.param as SolutionKey];
  const u = c.ui.solution;
  const hero = useLightbox([s.shots[0]]);
  const mod = s.key.toUpperCase().replace(/-/g, '_');
  const gallery = s.shots.length > 1 ? s.shots.slice(1) : [];
  const n = statusCounts(s.groups);
  const sc = useShowcaseCopy();
  const approval = s.key === 'workflow';
  const devices = !approval && !!pairFor(s.key);
  const heroPair = approval ? pairFor(s.key)?.[0] : undefined;
  const appLabel = locale === 'vi' ? 'Minh hoạ màn hình ứng dụng HROnline với dữ liệu mẫu' : 'Illustration of HROnline app screens with sample data';
  const appHero = s.key === 'attendance' || s.key === 'mobile' ? { label: appLabel, screens: [CheckinScreen, TimesheetScreen] }
    : s.key === 'analytics' ? { label: appLabel, screens: [AgeGenderScreen] } : undefined;

  const nav: NavItem[] = [
    { id: 'features', label: u.features },
    ...(approval ? [{ id: 'approval', label: sc.apEyebrow }] : []),
    ...(devices ? [{ id: 'devices', label: sc.devicesEyebrow }] : []),
    { id: 'benefits', label: u.benefits },
    { id: 'flow', label: u.flow },
    ...(gallery.length ? [{ id: 'gallery', label: u.gallery }] : []),
    ...(s.agents?.length ? [{ id: 'agents', label: 'AI Agent' }] : []),
    ...(s.notes?.length ? [{ id: 'scope', label: u.scope }] : []),
    ...(s.faq?.length ? [{ id: 'faq', label: u.faq }] : []),
  ];

  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<SolutionIcon k={s.key} className="h-3.5 w-3.5" />}>{s.product}<span className="mx-1.5 opacity-60" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={appHero
          ? <div role="img" aria-label={appHero.label} className="flex justify-center gap-[1em] text-[14px] sm:text-[16px]"><div aria-hidden="true" className="contents">{appHero.screens.map((Scr, i) => <div key={i} className={i ? 'hidden translate-y-[1.5em] sm:block' : ''}><Scr /></div>)}</div></div>
          : heroPair
          ? <><DevicePair {...heroPair} priority caption={false} /><ShotProvenance className="mt-4" /></>
          : <><ProductShot id={s.shots[0]} priority onOpen={() => hero.openAt(0)} /><ShotProvenance className="mt-4" />{hero.node}</>}
        below={
          <ul className="mt-12 grid gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-16">
            {s.highlights.map((hl, i) => (
              <li key={hl} className="relative flex gap-3.5 overflow-hidden rounded-2xl border border-brand-100 bg-white/95 p-5 shadow-card backdrop-blur sm:p-6">
                <span className="absolute inset-y-0 left-0 w-1 bg-brand-gradient-vivid" aria-hidden="true" />
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white shadow-glow"><Check className="h-4 w-4" aria-hidden="true" /></span>
                <span className="text-[15px] font-medium leading-snug text-ink"><span className="sr-only">{i + 1}. </span>{hl}</span>
              </li>
            ))}
          </ul>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=${mod}`} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('quote')}?module=${mod}`} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] font-medium text-ink-muted">
          <a href="#features" className="inline-flex items-center gap-1.5 font-semibold text-accent-700 underline-offset-4 hover:underline"><span className="h-2 w-2 rounded-full bg-accent-600" aria-hidden="true" />{n.live} {c.ui.status.live.toLowerCase()}</a>
          {n.partial > 0 && <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />{n.partial} {c.ui.status.partial.toLowerCase()}</span>}
          {n.roadmap > 0 && <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full ring-1 ring-slate-400" aria-hidden="true" />{n.roadmap} {c.ui.status.roadmap.toLowerCase()}</span>}
        </p>
      </ProductHero>

      <ChipNav items={nav} />

      <Container className="py-14 sm:py-20">
        <div className="xl:grid xl:grid-cols-[200px_minmax(0,1fr)] xl:gap-16">
          <aside className="hidden xl:block">
            <SideNav items={nav}>
              <div className="relative isolate mt-8 overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-shot">
                <BrandGlow className="-z-10 opacity-50" />
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient-vivid shadow-glow"><CalendarCheck className="h-5 w-5 text-white" aria-hidden="true" /></span>
                <p className="mt-3 font-display text-[15px] font-bold leading-snug">{t.sideCtaTitle}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/80">{t.sideCtaText}</p>
                <Link to={`${path('demo')}?module=${mod}`} className="btn-gradient mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg font-display text-[13.5px] font-semibold text-white">{c.ui.cta.demo}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </SideNav>
          </aside>

          <div className="min-w-0">
            <section id="features" aria-labelledby="h-features" className={sec}>
              <Heading id="h-features" eyebrow={s.name} title={u.features} accent />
              <StatusLegend groups={s.groups} />
              <div className="gap-4 md:columns-2">
                {s.groups.map((g, i) => <div key={g.title} className="mb-4 break-inside-avoid"><FeatureGroupCard g={g} index={i} /></div>)}
              </div>
              <p className="mt-6 flex max-w-[80ch] items-start gap-2 text-[13px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{c.ui.statusLegend}</p>
            </section>

            {approval && <section id="approval" aria-labelledby="h-approval" className={sec}><ApprovalShowcase embedded /></section>}
            {devices && <section id="devices" aria-labelledby="h-devices" className={sec}><ModuleDevices k={s.key} /></section>}

            <section id="benefits" aria-labelledby="h-benefits" className={sec}>
              <Heading id="h-benefits" title={u.benefits} lead={t.benefitsLead} accent />
              <ul className="grid gap-4 sm:grid-cols-2">
                {s.benefits.map((b, i) => (
                  <li key={b.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 pl-[4.75rem] shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float motion-reduce:transform-none">
                    <span className="absolute left-6 top-6 font-display text-[30px] font-extrabold leading-none text-brand-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="font-display text-[17.5px] font-bold leading-snug text-ink">{b.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.65] text-ink-muted">{b.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="flow" aria-labelledby="h-flow" className={sec}>
              <Heading id="h-flow" eyebrow={u.flow} title={s.flowTitle} lead={t.flowLead} accent />
              <div className="rounded-3xl border border-brand-100 bg-brand-gradient-soft p-6 shadow-card sm:p-8"><Stepper steps={s.flow} stepLabel={u.step} /></div>
            </section>

            {gallery.length > 0 && (
              <section id="gallery" aria-labelledby="h-gallery" className={sec}>
                <Heading id="h-gallery" title={u.gallery} lead={u.galleryNote} accent />
                <ShotCarousel ids={gallery} />
              </section>
            )}

            {s.agents?.length ? (
              <section id="agents" aria-labelledby="h-agents" className={`${sec} !border-t-0`}>
                <div className="relative isolate overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-shot sm:p-10">
                  <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
                  <BrandGlow className="-z-10 opacity-40" />
                  <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 -z-10 h-20" />
                  <div className="relative">
                    <Heading id="h-agents" eyebrow={c.ui.nav.agents} title={u.agents} lead={t.agentsLead} light accent />
                    <ul className="grid gap-4 sm:grid-cols-2">{s.agents.map(k => <li key={k}><AgentCardLink code={k} dark /></li>)}</ul>
                    <p className="mt-6"><TextLink to={path('ai-agents')} light>{c.ui.nav.allAgents}</TextLink></p>
                  </div>
                </div>
              </section>
            ) : null}

            {s.notes?.length ? (
              <section id="scope" aria-labelledby="h-scope" className={sec}>
                <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 to-white p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700 ring-1 ring-amber-200"><Info className="h-5 w-5" aria-hidden="true" /></span>
                    <div>
                      <h2 id="h-scope" className="font-display text-[22px] font-bold text-ink sm:text-[24px]">{u.scope}</h2>
                      <p className="mt-1 text-[14.5px] text-ink-muted">{t.scopeLead}</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3 sm:pl-14">
                    {s.notes.map(x => <li key={x} className="flex max-w-[75ch] gap-3 text-[15px] leading-[1.65] text-ink"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />{x}</li>)}
                  </ul>
                </div>
              </section>
            ) : null}

            {s.faq?.length ? (
              <section id="faq" aria-labelledby="h-faq" className={sec}>
                <div className="max-w-[52rem]"><FaqList title={u.faq} faq={s.faq} id="h-faq" /></div>
              </section>
            ) : null}
          </div>
        </div>
      </Container>

      <section aria-labelledby="h-related" className="relative overflow-hidden bg-brand-gradient-soft py-16 sm:py-20">
        <BrandWaves className="absolute inset-x-0 bottom-0 h-20 sm:h-28" />
        <Container className="relative">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Heading id="h-related" title={u.related} lead={t.relatedLead} accent />
            <div className="mb-8 shrink-0 sm:mb-10"><TextLink to={path('features')}>{c.ui.nav.allFeatures}</TextLink></div>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">{s.related.map(k => <li key={k}><ModuleCard k={k} withStatus /></li>)}</ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

