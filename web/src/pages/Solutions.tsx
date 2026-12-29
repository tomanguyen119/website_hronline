import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Cloud, Server } from 'lucide-react';
import { type AgentCode, type PageDef, type SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { moduleGroups } from '../content/moduleGroups';
import { agentCard } from '../content/agentCard';
import { Container, Eyebrow, FaqList, LinkButton, Section, StatusBadge, TextLink } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { MigrationCard } from '../components/MigrationCard';
import { BrandWaves } from '../components/brand/Wave';
import { SolutionIcon } from '../components/icons';
import { agentIcons } from '../components/agentIcons';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ChipNav, type NavItem } from '../components/product/InPageNav';
import { BandHead, bandTitle } from '../components/product/bands';
import { BeforeAfter, ConnectionsDiagram, FeatureTabs, HeroTrust, MidCta, MobileBand, RelatedReads, WorkflowSteps } from '../components/product/moduleBands';
import { ModuleHeroScene } from '../components/product/scenes/moduleHero';
import { moduleStory } from '../components/product/moduleStory';
import { ScreenshotGallery } from '../components/gallery/ScreenshotGallery';
import { shotsFor } from '../content/shots-manifest';
import { ModuleScene } from '../components/moduleScenes';
import { BrowserShot, PhoneShot, ShotNote } from '../components/shots/RealShot';
import { heroShots, mobileModuleShots } from '../components/shots/heroShots';
import { Composition, ProfileOrbit } from '../components/shots/Stage';
import { moduleComp, productComp } from '../components/shots/heroComps';
import { Swipe, swipeItem, swipeList, tightPy } from '../components/industry/mobile';

/** Product page role card visual: employee and manager on the phone (home, approvals), HR on the desktop overview. */
const roleShots: Partial<Record<SolutionKey, { phone?: string; desktop?: string }>> = {
  mobile: { phone: 'mobile/home/01-trang-chu' },
  requests: { phone: 'requests/approval-inbox/01-can-duyet' },
  payroll: { desktop: 'core-hr/reports/01-tong-quan' },
};
function RoleShot({ k }: { k: SolutionKey }) {
  const pick = roleShots[k] ?? (heroShots[k] ? { desktop: heroShots[k]!.desktop } : { phone: mobileModuleShots[1] });
  return (
    <div aria-hidden="true" className="relative h-[300px] overflow-hidden border-b border-line bg-[linear-gradient(180deg,#F3F9FD_0%,#E8F5FC_100%)]">
      {pick.phone
        ? <PhoneShot shot={pick.phone} decorative className="absolute left-1/2 top-8 w-[210px] -translate-x-1/2" />
        : <BrowserShot shot={pick.desktop!} decorative zoom={{ x: 0.2, y: 0.03, w: 0.8, h: 0.7 }} className="absolute left-7 top-8 w-[520px] max-w-none" />}
    </div>
  );
}

/** A small "extended modules" block (finance, purchasing, stock, sales): not a headline, no module pages of its own. */
function ExtendedModules() {
  const t = useCopy();
  return (
    <Section labelledBy="h-ext" className="pt-0 sm:pt-0">
      <div className="grid gap-6 rounded-3xl border border-line bg-canvas p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
        <div>
          <Eyebrow>{t.extEyebrow}</Eyebrow>
          <h2 id="h-ext" className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-ink sm:text-[24px]">{t.extTitle}</h2>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-muted">{t.extText}</p>
        </div>
        <ul className="flex flex-wrap gap-2.5 lg:justify-end">
          {t.ext.map(x => <li key={x} className="rounded-full border border-brand-100 bg-white px-4 py-2 text-[15px] font-semibold text-ink">{x}</li>)}
        </ul>
      </div>
    </Section>
  );
}

/** The data cycle: numbered steps, each a link to its module. */
function CycleList({ items }: { items: { k: SolutionKey; text: string }[] }) {
  const { c, path } = useLocale();
  return (
    <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
      {items.map((it, i) => (
        <li key={it.k} className="bg-white">
          <Link to={path(`solution:${it.k}`)} className="group flex h-full flex-col p-6 transition-colors hover:bg-canvas sm:p-7">
            <span className="flex items-center justify-between">
              <span className="text-[13px] font-semibold tabular-nums text-accent-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><SolutionIcon k={it.k} className="h-[18px] w-[18px]" /></span>
            </span>
            <span className="mt-5 flex items-center gap-1 text-[17px] font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">{c.solutions[it.k].name}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
            <span className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{it.text}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Module directory row: icon, name, one line, link. */
function ModuleRow({ k }: { k: SolutionKey }) {
  const { c, path } = useLocale();
  const s = c.solutions[k];
  return (
    <Link to={path(`solution:${k}`)} className="group flex items-start gap-4 border-t border-line py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white"><SolutionIcon k={k} className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">{s.name}<ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
        <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{s.short}</span>
      </span>
    </Link>
  );
}

/** Navy AI band shared by the product and features pages. */
function AiBand({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  const { c, path } = useLocale();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-ai-band">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 id="h-ai-band" className={`${bandTitle} text-white`}>{title}</h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to={path('ai-agents')} variant="light" size="lg" arrow>{c.ui.nav.allAgents}</LinkButton>
            <LinkButton to={path('solution:ai')} variant="white" size="lg">{c.solutions.ai.name}</LinkButton>
          </div>
        </div>
        <ModuleScene k="ai" light />
      </Container>
    </section>
  );
}

/** /san-pham – product overview. */
export function Product({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.product;
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark>{p.eyebrow}</Kicker>} title={p.title} lead={p.lead}
        aside={<Composition comp={productComp} priority dark />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" variant="light" size="md" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('consultation')} event="click_consultation" variant="white" size="md">{c.ui.cta.consult}</LinkButton>
        </div>
        <HeroTrust dark className="mt-7" />
      </ProductHero>

      <Section labelledBy="h-cycle" size="md">
        <BandHead id="h-cycle" eyebrow={p.cycleEyebrow} title={p.cycleTitle} lead={p.cycleLead} />
        <div className="mt-12 grid items-center gap-10 [overflow-x:clip] lg:mt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div><p className="text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">{p.orbitTitle}</p><p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-muted">{p.orbitSub}.</p></div>
          <ProfileOrbit center={p.orbitCenter} items={(['recruitment', 'core-hr', 'attendance', 'requests', 'payroll', 'insurance-tax', 'performance', 'training'] as SolutionKey[]).map(k => ({ k, label: c.solutions[k].name }))} />
        </div>
      </Section>

      <Section tone="tint" labelledBy="h-roles" size="md">
        <BandHead id="h-roles" eyebrow={p.rolesEyebrow} title={p.rolesTitle} />
        <ul className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {p.roles.map(r => (
            <li key={r.title} className="flex flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white">
              <RoleShot k={r.k} />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-ink">{r.title}</h3>
                <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-ink-muted">{r.text}</p>
                <p className="mt-5"><TextLink to={path(`solution:${r.k}`)}>{c.solutions[r.k].name}</TextLink></p>
              </div>
            </li>
          ))}
        </ul>
        <ShotNote className="mt-8" />
      </Section>

      <Section labelledBy="h-pillars" size="md">
        <BandHead id="h-pillars" eyebrow={c.ui.nav.allFeatures} title={p.pillarsTitle} lead={p.pillarsLead} aside={<div className="mt-6"><LinkButton to={path('features')} variant="outline" arrow>{c.ui.nav.allFeatures}</LinkButton></div>} />
        <div className="mt-12 divide-y divide-line border-y border-line lg:mt-16">
          {moduleGroups.map((g, i) => (
            <div key={g.id} className="grid gap-4 py-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold tabular-nums text-accent-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-ink">{c.ui.groups[g.id].title}</h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-muted">{c.ui.groups[g.id].desc}</p>
              </div>
              <ul className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {g.keys.map(k => <li key={k}><Link to={path(`solution:${k}`)} className="group flex min-h-[48px] items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-tint hover:text-brand-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700"><SolutionIcon k={k} className="h-4 w-4" /></span>{c.solutions[k].name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <MidCta name="HROnline" className="mt-16 max-sm:mt-10" />
      </Section>

      <ExtendedModules />
      <FoundationBand title={p.foundationTitle} items={p.foundation} />
      <AiBandLight eyebrow={p.aiEyebrow} title={p.aiTitle} text={p.aiText} />

      <Section tone="tint" labelledBy="h-deploy" size="md">
        <BandHead id="h-deploy" eyebrow={c.ui.nav.architecture} title={p.deployTitle} />
        <DeployPair />
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink to={path('pricing')}>{c.ui.nav.pricing}</TextLink>
          <TextLink to={path('security')}>{c.ui.nav.security}</TextLink>
          <TextLink to={path('architecture')}>{c.ui.nav.architecture}</TextLink>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

/** Navy numbered foundation band (Home "Why" pattern). */
function FoundationBand({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  const t = useCopy();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-foundation">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <div className="max-w-3xl"><Eyebrow light>{t.overview}</Eyebrow><h2 id="h-foundation" className={`${bandTitle} text-white`}>{title}</h2></div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((it, i) => (
            <li key={it.title} className="bg-navy/95 p-7 sm:p-8">
              <span className="text-[13px] font-semibold tabular-nums text-accent-300" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 text-[19px] font-semibold leading-snug tracking-[-0.02em] text-white">{it.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{it.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Light AI band (product page; the navy band is used on the features page). */
function AiBandLight({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  const { c, path } = useLocale();
  return (
    <Section labelledBy="h-ai" size="lg">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="h-ai" className={`${bandTitle} text-ink`}>{title}</h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-muted">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to={path('ai-agents')} arrow>{c.ui.nav.allAgents}</LinkButton>
            <LinkButton to={path('solution:ai')} variant="outline">{c.solutions.ai.name}</LinkButton>
          </div>
        </div>
        <ModuleScene k="ai" />
      </div>
    </Section>
  );
}

function DeployPair() {
  const { c } = useLocale();
  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {c.pages.product.deploy.map((d, i) => (
        <div key={d.title} className="rounded-3xl border border-brand-100 bg-white p-7 sm:p-9">
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? 'bg-brand-100 text-brand-700' : 'bg-mint text-accent-700'}`}>
            {i === 0 ? <Cloud className="h-6 w-6" aria-hidden="true" /> : <Server className="h-6 w-6" aria-hidden="true" />}
          </span>
          <h3 className="mt-5 text-[24px] font-bold tracking-[-0.02em] text-ink">{d.title}</h3>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{d.text}</p>
        </div>
      ))}
    </div>
  );
}

/** /tinh-nang – all modules grouped by area. */
export function FeaturesHub({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const p = c.pages.features;
  const nav: NavItem[] = moduleGroups.map(g => ({ id: `g-${g.id}`, label: c.ui.groups[g.id].title }));
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker>{p.eyebrow}</Kicker>} title={p.title} lead={p.lead} wideAside={false}
        aside={
          <ol className="hidden rounded-3xl border border-brand-100 bg-white p-2 lg:block">
            {moduleGroups.map((g, i) => (
              <li key={g.id}><a href={`#g-${g.id}`} className="group flex min-h-[60px] items-center gap-4 rounded-2xl px-4 py-2.5 transition-colors hover:bg-tint">
                <span className="text-[13px] font-semibold tabular-nums text-accent-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0 flex-1"><span className="block text-[16px] font-semibold text-ink group-hover:text-brand-700">{c.ui.groups[g.id].title}</span><span className="mt-0.5 block text-[13.5px] leading-snug text-ink-muted">{c.ui.groups[g.id].desc}</span></span>
                <ArrowRight className="h-4 w-4 text-ink-soft group-hover:text-brand-700" aria-hidden="true" />
              </a></li>
            ))}
          </ol>
        }>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('quote')} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
      </ProductHero>
      <ChipNav items={nav} always />
      {moduleGroups.map((g, i) => (
        <section key={g.id} id={`g-${g.id}`} aria-labelledby={`h-g-${g.id}`} className={`scroll-mt-[124px] py-20 sm:py-24 ${i % 2 ? 'bg-tint' : 'bg-white'}`}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="lg:sticky lg:top-[148px] lg:self-start">
                <Eyebrow>{String(i + 1).padStart(2, '0')} / {String(moduleGroups.length).padStart(2, '0')}</Eyebrow>
                <h2 id={`h-g-${g.id}`} className={`${bandTitle} text-ink`}>{c.ui.groups[g.id].title}</h2>
                <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-ink-muted">{c.ui.groups[g.id].desc}</p>
              </div>
              <ul className="border-b border-line">{g.keys.map(k => <li key={k}><ModuleRow k={k} /></li>)}</ul>
            </div>
          </Container>
        </section>
      ))}
      <Section labelledBy="h-cycle" size="lg">
        <BandHead id="h-cycle" eyebrow={c.pages.product.cycleEyebrow} title={c.pages.product.cycleTitle} lead={c.pages.product.cycleLead} />
        <CycleList items={c.pages.product.cycle} />
      </Section>
      <ExtendedModules />
      <AiBand eyebrow={c.pages.product.aiEyebrow} title={p.aiTitle} text={p.aiText} />
      <CtaBand />
    </>
  );
}


/** A module page, e.g. /tinh-nang-cham-cong.html (v4): hero → before / with HROnline → curated screenshots + mid-page CTA
 *  (when available; otherwise the CTA follows the workflow) → 4-step workflow → tabbed feature groups → module connections → AI agents → mobile → reading → FAQ → migration, CTA. */
export function Solution({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const m = t.m;
  const s = c.solutions[page.param as SolutionKey];
  const mod = s.key.toUpperCase().replace(/-/g, '_');
  const agents = s.agents ?? [];
  const story = moduleStory[locale === 'en' ? 'en' : 'vi'][s.key];
  const pains = s.pains ?? [];
  const mobile = s.key !== 'mobile' ? story?.mobile ?? [] : [];
  const hasShots = shotsFor(s.key).length > 0;
  const nav: NavItem[] = [
    pains.length ? { id: 'compare', label: m.nav.compare } : null,
    hasShots ? { id: 'shots', label: m.nav.shots } : null,
    s.process?.length ? { id: 'process', label: m.nav.process } : null,
    s.groups?.length ? { id: 'features', label: m.nav.features } : null,
    s.connections?.length ? { id: 'connections', label: m.nav.connections } : null,
    agents.length ? { id: 'agents', label: m.nav.agents } : null,
    mobile.length ? { id: 'mobile', label: m.nav.mobile } : null,
    { id: 'reads', label: m.nav.reads },
    s.faq?.length ? { id: 'faq', label: m.nav.faq } : null,
  ].filter((x): x is NavItem => !!x);
  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<SolutionIcon k={s.key} className="h-3.5 w-3.5" />}>{s.product}<span className="mx-1.5 opacity-60" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={moduleComp(s.key) ? <Composition comp={moduleComp(s.key)!} priority /> : <ModuleHeroScene k={s.key} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=${mod}`} event="click_demo" size="md" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('consultation')}?module=${mod}`} variant="outline" size="md" event="click_consultation">{c.ui.cta.consult}</LinkButton>
        </div>
        <HeroTrust className="mt-7" />
      </ProductHero>
      <ChipNav items={nav} always />

      {pains.length ? <BeforeAfter pains={pains} fixes={story?.fixes ?? []} /> : null}

      {hasShots ? <ScreenshotGallery k={s.key} tone="tint"><MidCta name={s.name} mod={mod} className="mt-14 max-sm:mt-10" /></ScreenshotGallery> : null}

      {s.process?.length ? (
        <Section tone={hasShots ? 'white' : 'tint'} labelledBy="h-process" size="md" id="process" className={`scroll-mt-[124px] ${tightPy}`}>
          <BandHead id="h-process" eyebrow={t.processEyebrow} title={s.flowTitle} lead={t.processLead} />
          <WorkflowSteps steps={s.process} labels={t.stages} label={s.flowTitle} onWhite={hasShots} />
          {!hasShots && <MidCta name={s.name} mod={mod} className="mt-14 max-sm:mt-10" />}
        </Section>
      ) : null}

      {s.groups?.length ? (
        <Section tone={hasShots ? 'tint' : 'white'} labelledBy="h-features" size="md" id="features" className={`scroll-mt-[124px] ${tightPy}`}>
          <BandHead id="h-features" eyebrow={t.groupsEyebrow} title={t.groupsTitle} lead={t.groupsLead} />
          <FeatureTabs groups={s.groups} overview={s.capabilities} />
          {s.notes?.length ? (
            <aside aria-labelledby="h-notes" className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-6 sm:p-7">
              <h3 id="h-notes" className="text-[15px] font-semibold text-ink">{t.notesTitle}</h3>
              <ul className="mt-3 space-y-2">{s.notes.map(n => <li key={n} className="text-[15px] leading-relaxed text-ink-muted">{n}</li>)}</ul>
            </aside>
          ) : null}
          {hasShots && <MidCta light name={s.name} mod={mod} className="mt-14 max-sm:mt-10" />}
        </Section>
      ) : null}

      {s.connections?.length ? <ConnectionsDiagram k={s.key} items={s.connections} eyebrow={t.connEyebrow} title={t.connTitle} lead={t.connLead} /> : null}

      {agents.length ? (
        <Section labelledBy="h-agents" size="md" id="agents" className={`scroll-mt-[124px] ${tightPy}`}>
          <BandHead id="h-agents" eyebrow={t.agentEyebrow} title={t.agentTitle} lead={t.agentLead} aside={<p className="mt-5"><TextLink to={path('ai-agents')}>{c.ui.nav.allAgents}</TextLink></p>} />
          {s.key === 'ai'
            ? <ul className="mt-12 grid gap-x-10 border-b border-line md:grid-cols-2">{agents.map(code => <li key={code}><AgentRow code={code} /></li>)}</ul>
            : <Swipe label={t.agentTitle} count={agents.length} className="mt-12 max-sm:mt-8 lg:mt-16"><div className={`grid gap-5 ${swipeList}`}>{agents.map(code => <div key={code} className={swipeItem}><AgentBrief code={code} /></div>)}</div></Swipe>}
        </Section>
      ) : null}

      {mobile.length ? <MobileBand k={s.key} items={mobile} /> : null}

      <RelatedReads k={s.key} />

      {s.faq?.length ? (
        <Section tone="tint" labelledBy="h-faq" size="md" id="faq" className={`scroll-mt-[124px] ${tightPy}`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div><Eyebrow>{t.faqEyebrow}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{c.ui.solution.faq}</h2>
              <FaqAsk mod={mod} className="mt-8 max-lg:hidden" />
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 max-lg:hidden"><TextLink to={path('features')}>{c.ui.nav.allFeatures}</TextLink></div></div>
            <div><FaqList faq={s.faq} /><FaqAsk mod={mod} className="mt-6 lg:hidden" /></div>
          </div>
        </Section>
      ) : null}

      <MigrationCard placement={s.key === 'core-hr' ? 'core-hr' : `module-${s.key}`} />
      <CtaBand title={t.ctaTitle(s.name)} text={t.ctaText} />
    </>
  );
}

/** "Not seeing your answer?" prompt next to (desktop) or under (phones) a module FAQ. */
function FaqAsk({ mod, className = '' }: { mod: string; className?: string }) {
  const { c, path } = useLocale();
  const m = useCopy().m;
  return (
    <div className={`rounded-2xl border border-brand-100 bg-white p-5 sm:p-6 ${className}`}>
      <p className="text-[16px] font-semibold text-ink">{m.faqAsk}</p>
      <p className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{m.faqAskText}</p>
      <div className="mt-4"><LinkButton to={`${path('consultation')}?module=${mod}`} event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton></div>
    </div>
  );
}

/** One agent with its input, proposal and the person who approves (module pages). */
export function AgentBrief({ code }: { code: AgentCode }) {
  const { c, path } = useLocale();
  const t = useCopy();
  const a = agentCard(c, code);
  const d = c.agents.details?.[code];
  const I = agentIcons[a.icon];
  const cols: [string, string[]][] = d ? [[t.agentIn, d.reads.slice(0, 3)], [t.agentOut, d.proposes.slice(0, 2)], [t.agentWho, [d.who]]] : [];
  return (
    <article className="grid h-full gap-6 rounded-3xl border border-line bg-white p-6 max-sm:content-start max-sm:gap-4 max-sm:p-5 sm:p-8 lg:grid-cols-[0.8fr_2.2fr] lg:gap-10">
      <div>
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-accent-300"><I className="h-5 w-5" aria-hidden="true" /></span>
        <h3 className="mt-4 flex flex-wrap items-center gap-2 text-[20px] font-semibold tracking-[-0.02em] text-ink">{a.name}{a.status && a.status !== 'live' && <StatusBadge status={a.status} />}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{a.short}</p>
        {a.statusNote && <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{a.statusNote}</p>}
        <p className="mt-4"><TextLink to={path(`agent:${code}`)}>{c.ui.cta.details}</TextLink></p>
      </div>
      {cols.length > 0 && <dl className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-3">
        {cols.map(([h, xs], i) => (
          <div key={h} className={`p-5 ${i === 2 ? 'bg-mint' : 'bg-canvas'}`}>
            <dt className="text-eyebrow font-semibold uppercase text-accent-700">{h}</dt>
            <dd className="mt-3"><ul className="space-y-2">{xs.map(x => <li key={x} className="text-[14.5px] leading-snug text-ink">{x}</li>)}</ul></dd>
          </div>
        ))}
      </dl>}
    </article>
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
        <span className="flex items-center gap-1.5 text-[17px] font-semibold text-ink group-hover:text-brand-700">{a.name}{a.status && a.status !== 'live' && <StatusBadge status={a.status} />}<ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
        <span className="mt-1 block text-[15px] leading-relaxed text-ink-muted">{a.short}{a.statusNote && <> {a.statusNote}</>}</span>
      </span>
    </Link>
  );
}
