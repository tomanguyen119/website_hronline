import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Check, Info, Search, TriangleAlert } from 'lucide-react';
import { industryKeys, storyKeys, type IndustryKey, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container, FaqList, LinkButton, TextLink } from '../components/ui';
import { useLightbox } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink, StoryCard } from '../components/cards';
import { SolutionIcon } from '../components/icons';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ProductShot, ShotImage, ShotProvenance } from '../components/product/ProductShot';
import { ShotCarousel } from '../components/product/ShotCarousel';
import { ChipNav, type NavItem } from '../components/product/InPageNav';
import { Heading } from '../components/product/blocks';
import { ModuleCard } from '../components/product/ModuleCard';
import { BrandGlow } from '../components/brand/Wave';

function IndustryTile({ k, index }: { k: IndustryKey; index: number }) {
  const { c, path } = useLocale();
  const t = useCopy();
  const s = c.industries[k];
  return (
    <Link to={path(`industry:${k}`)} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-brand-100 transition duration-200 hover:-translate-y-1 hover:shadow-float hover:ring-brand-300 motion-reduce:transform-none">
      <span className="absolute inset-x-0 top-0 z-[1] h-1 bg-brand-gradient-vivid opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      <div className="relative overflow-hidden bg-brand-gradient-soft px-5 pt-6">
        <span className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-accent-300/30 blur-2xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-t-lg shadow-shot ring-1 ring-brand-900/10 transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transform-none">
          <ShotImage id={s.shot} small ratio="16 / 8.5" sizes="400px" />
        </div>
        <span className="absolute left-4 top-4 flex h-8 min-w-8 items-center justify-center rounded-full bg-brand-gradient px-2 font-display text-[12.5px] font-bold text-white shadow-glow">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-[19px] font-bold text-ink group-hover:text-brand">{s.name}</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand transition group-hover:bg-brand-gradient group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
        </span>
        <span className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>
        <span className="mt-5 flex flex-wrap gap-1.5" aria-label={t.modulesTitle}>
          {s.modules.slice(0, 3).map(m => <span key={m} className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-1 text-[12px] font-semibold text-brand-800 ring-1 ring-brand-100"><SolutionIcon k={m} className="h-3.5 w-3.5 text-brand" />{c.solutions[m].name}</span>)}
          {s.modules.length > 3 && <span className="inline-flex items-center rounded-md bg-accent-50 px-2 py-1 text-[12px] font-semibold text-accent-800 ring-1 ring-accent-100">+{s.modules.length - 3}</span>}
        </span>
      </div>
    </Link>
  );
}

export function IndustriesIndex({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const p = c.pages.industriesHub;
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker icon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}>{p.eyebrow} · {industryKeys.length} {t.industriesCount}</Kicker>} title={p.title} lead={p.lead} wideAside={false}
        aside={
          <nav aria-label={p.eyebrow} className="relative hidden rounded-2xl bg-white p-2 shadow-float ring-1 ring-brand-100 lg:block">
            <span className="absolute inset-x-6 -top-px h-1 rounded-b-full bg-brand-gradient-vivid" aria-hidden="true" />
            <ul className="grid grid-cols-2 gap-0.5">
              {industryKeys.map((k, i) => (
                <li key={k}><Link to={path(`industry:${k}`)} className="group flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-[14.5px] font-semibold text-ink hover:bg-brand-50 hover:text-brand-700">
                  <span className="text-gradient font-display text-[13px] font-extrabold">{String(i + 1).padStart(2, '0')}</span>{c.industries[k].name}
                  <ArrowRight className="ml-auto h-4 w-4 text-brand opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
          </nav>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('consultation')} variant="outline" size="lg" event="click_consultation">{t.talk}</LinkButton>
        </div>
      </ProductHero>
      <section className="bg-canvas py-14 sm:py-20" aria-label={p.title}>
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{industryKeys.map((k, i) => <li key={k}><IndustryTile k={k} index={i} /></li>)}</ul>
          <p className="mt-10 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

const band = 'scroll-mt-[124px] py-16 sm:py-24';

export function Industry({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const key = page.param as IndustryKey;
  const s = c.industries[key];
  const u = c.ui.industry;
  const hero = useLightbox([s.shot]);
  const stories = storyKeys.filter(k => c.stories[k]?.industryKey === key);
  const nav: NavItem[] = [
    { id: 'pains', label: u.pains },
    { id: 'operations', label: u.operations },
    { id: 'solution', label: u.solution },
    ...(s.agents?.length ? [{ id: 'agents', label: 'AI Agent' }] : []),
    { id: 'questions', label: u.questionsEyebrow },
    ...(s.gallery.length ? [{ id: 'gallery', label: c.ui.solution.gallery }] : []),
    ...(stories.length ? [{ id: 'stories', label: c.ui.story.case }] : []),
    ...(s.faq?.length ? [{ id: 'faq', label: u.faq }] : []),
  ];
  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}>{c.pages.industriesHub.eyebrow}<span className="mx-1.5 text-ink-soft" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={<><ProductShot id={s.shot} priority onOpen={() => hero.openAt(0)} /><ShotProvenance className="mt-4" />{hero.node}</>}
        below={
          <div className="relative mt-12 overflow-hidden rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-100 sm:p-6 lg:mt-16">
            <span className="absolute inset-y-0 left-0 w-1 bg-brand-gradient-vivid" aria-hidden="true" />
            <h2 className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand-700">{t.profile}</h2>
            <ul className={`mt-4 grid gap-4 sm:gap-6 ${s.context.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {s.context.map((x, i) => (
                <li key={x} className="flex gap-3 text-[15px] font-medium leading-snug text-ink sm:border-l sm:border-brand-100 sm:pl-5 sm:first:border-l-0 sm:first:pl-0">
                  <span className="text-gradient font-display text-[22px] font-extrabold leading-6">{String(i + 1).padStart(2, '0')}</span>{x}
                </li>
              ))}
            </ul>
          </div>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?industry=${key}`} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('quote')}?industry=${key}`} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
      </ProductHero>

      <ChipNav items={nav} always />

      <section id="pains" aria-labelledby="h-pains" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-pains" eyebrow={s.name} title={u.pains} lead={t.painsLead} />
          <ol className="space-y-4 sm:space-y-5">
            {s.pains.map((p, i) => (
              <li key={p.title} className="grid items-stretch gap-0 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1.15fr)]">
                <div className="rounded-2xl border-l-4 border-amber-400 bg-white p-6 shadow-card ring-1 ring-slate-200 sm:p-7">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-amber-800"><TriangleAlert className="h-4 w-4" aria-hidden="true" />{u.problem} {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 font-display text-[19px] font-bold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">{p.text}</p>
                </div>
                <div className="flex items-center justify-center py-2 md:py-0" aria-hidden="true">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow">
                    <ArrowDown className="h-4 w-4 md:hidden" /><ArrowRight className="hidden h-4 w-4 md:block" />
                  </span>
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-brand-gradient-soft p-6 shadow-card ring-1 ring-brand-200 sm:p-7">
                  <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-brand-700"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient-vivid text-white"><Check className="h-3 w-3" aria-hidden="true" /></span>{u.answer}</p>
                  <p className="mt-3 text-[16px] font-medium leading-[1.6] text-ink">{p.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="operations" aria-labelledby="h-ops" className={`${band} bg-brand-gradient-soft`}>
        <Container>
          <Heading id="h-ops" title={u.operations} lead={t.opsLead} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.operations.map((o, i) => (
              <li key={o.title} className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-100 transition duration-200 hover:-translate-y-0.5 hover:ring-brand-300 motion-reduce:transform-none sm:p-7">
                <span className="text-gradient absolute right-5 top-3 font-display text-[52px] font-extrabold leading-none opacity-25" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative mb-4 block h-1 w-10 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />
                <h3 className="relative font-display text-[17.5px] font-bold text-ink">{o.title}</h3>
                <p className="relative mt-2 text-[15px] leading-[1.65] text-ink-muted">{o.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="solution" aria-labelledby="h-solution" className={`${band} bg-white`}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
            <div className="lg:sticky lg:top-[148px] lg:self-start">
              <Heading id="h-solution" title={u.solution} />
              <ul className="-mt-2 space-y-3">
                {s.solution.map(x => <li key={x} className="flex gap-3 text-[16px] leading-[1.6] text-ink"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient-vivid text-white"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>{x}</li>)}
              </ul>
              <ul className="mt-10 space-y-5 border-t border-brand-100 pt-8">
                {s.benefits.map(b => <li key={b.title} className="border-l-2 border-accent-400 pl-4"><h3 className="font-display text-[16.5px] font-bold text-ink">{b.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{b.text}</p></li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand-700">{t.modulesTitle} · {s.modules.length}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4">{s.modules.map(k => <li key={k}><ModuleCard k={k} dense /></li>)}</ul>
            </div>
          </div>
        </Container>
      </section>

      {s.agents?.length ? (
        <section id="agents" aria-labelledby="h-agents" className={`${band} relative overflow-hidden bg-navy text-white`}>
          <BrandGlow className="opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" aria-hidden="true" />
          <Container className="relative">
            <Heading id="h-agents" eyebrow={c.ui.nav.agents} title={u.agents} lead={t.agentsLead} light />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.agents.map(k => <li key={k}><AgentCardLink code={k} dark /></li>)}</ul>
            <p className="mt-8"><TextLink to={path('ai-agents')} light>{c.ui.nav.allAgents}</TextLink></p>
          </Container>
        </section>
      ) : null}

      <section id="questions" aria-labelledby="h-questions" className={`${band} bg-canvas`}>
        <Container>
          <Heading id="h-questions" eyebrow={u.questionsEyebrow} title={u.questionsTitle} lead={u.questionsLead} />
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {s.questions.map(q => (
              <li key={q} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card ring-1 ring-brand-100 sm:p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white"><Search className="h-4 w-4" aria-hidden="true" /></span>
                <span className="pt-1.5 text-[15.5px] font-semibold leading-snug text-ink">{q}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {s.gallery.length > 0 && (
        <section id="gallery" aria-labelledby="h-gallery" className={`${band} bg-white`}>
          <Container>
            <Heading id="h-gallery" title={u.galleryTitle} lead={c.ui.solution.galleryNote} center />
            <div className="mx-auto max-w-[1040px]"><ShotCarousel ids={s.gallery} /></div>
          </Container>
        </section>
      )}

      {stories.length > 0 && (
        <section id="stories" aria-labelledby="h-stories" className={`${band} bg-canvas`}>
          <Container>
            <Heading id="h-stories" title={c.ui.story.case} />
            <ul className="grid gap-5 md:grid-cols-3">{stories.slice(0, 3).map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
          </Container>
        </section>
      )}

      {s.faq?.length ? (
        <section id="faq" aria-labelledby="h-faq" className={`${band} bg-white`}>
          <Container><div className="mx-auto max-w-3xl"><FaqList title={u.faq} faq={s.faq} id="h-faq" /></div></Container>
        </section>
      ) : null}

      <div className="border-t border-slate-200 bg-white">
        <Container className="py-8"><p className="flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{u.note}</p></Container>
      </div>
      <CtaBand />
    </>
  );
}
