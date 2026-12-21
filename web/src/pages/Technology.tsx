import type { ReactNode } from 'react';
import { ArrowDown, ArrowLeftRight, ArrowRight, Bot, Building2, Check, ChevronDown, Cloud, Database, DatabaseBackup, Eye, Fingerprint, FlaskConical, Info, KeyRound, Layers, ListChecks, Lock, LockKeyhole, MonitorSmartphone, Radar, ScrollText, Server, ServerCog, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { CtaBand } from '../components/CtaBand';
import { Container, FaqList, LinkButton } from '../components/ui';
import type { ArchIcon, LayerIcon } from '../content/vi/tech';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ShotCarousel } from '../components/product/ShotCarousel';
import { ChipNav, type NavItem } from '../components/product/InPageNav';
import { Heading } from '../components/product/blocks';
import { LayerRings, ScopeNest, TenancyDiagram } from '../components/product/techViz';
import { BrandGlow } from '../components/brand/Wave';

const layerIcons: Record<LayerIcon, LucideIcon> = {
  identity: Fingerprint, access: Lock, workflow: ListChecks, data: ShieldCheck, app: Layers, monitor: Radar, ai: Bot, ops: ServerCog,
};

const band = 'scroll-mt-[124px] py-16 sm:py-24';
function Band({ id, labelledBy, tone = 'white', children }: { id: string; labelledBy: string; tone?: 'white' | 'canvas' | 'soft' | 'navy'; children: ReactNode }) {
  const bg = tone === 'canvas' ? 'bg-canvas' : tone === 'soft' ? 'bg-brand-gradient-soft' : tone === 'navy' ? 'relative overflow-hidden bg-navy text-white' : 'bg-white';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${band} ${bg}`}>
      {tone === 'navy' && <><BrandGlow className="opacity-70" /><div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" /></>}
      <Container className="relative">{children}</Container>
    </section>
  );
}

function Notes({ title, items, id }: { title: string; items: string[]; id?: string }) {
  return (
    <div className="h-full rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-white p-6 shadow-card sm:p-8">
      <h2 id={id} className="flex items-center gap-3 font-display text-[22px] font-bold text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-700 ring-1 ring-amber-200"><Info className="h-5 w-5" aria-hidden="true" /></span>{title}</h2>
      <ul className="mt-6 space-y-3">{items.map(n => <li key={n} className="flex gap-3 text-[15px] leading-[1.65] text-ink"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />{n}</li>)}</ul>
    </div>
  );
}

export function Security({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const s = c.security;
  const vi = locale === 'vi';
  const nav: NavItem[] = [
    { id: 'principles', label: s.principlesTitle },
    { id: 'layers', label: s.layersEyebrow },
    { id: 'tenancy', label: vi ? 'Cách ly dữ liệu' : 'Tenant isolation' },
    { id: 'verify', label: s.verifyTitle },
    { id: 'limits', label: vi ? 'Hạn chế & trách nhiệm' : 'Limits & responsibilities' },
    { id: 'faq', label: s.faqTitle },
  ];
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark icon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}>{s.eyebrow}</Kicker>}
        title={s.title} lead={s.lead} wideAside={false}
        aside={<div data-testid="security-layers-summary"><LayerRings layers={s.layers} label={s.layersTitle} /></div>}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('consultation')}?source=security`} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={path('architecture')} variant="white" size="lg">{s.architectureLink}</LinkButton>
        </div>
        <p className="mt-6 flex items-start gap-2 text-[13.5px] leading-relaxed text-white/75"><Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{s.verifyNote}</p>
      </ProductHero>

      <ChipNav items={nav} always />

      <Band id="principles" labelledBy="h-sec-principles">
        <Heading id="h-sec-principles" title={s.principlesTitle} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.principles.map((p, i) => (
            <li key={p.title} className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-100 transition duration-200 hover:-translate-y-0.5 hover:ring-brand-300 motion-reduce:transform-none sm:p-7">
              <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
              <span className="text-gradient font-display text-[44px] font-extrabold leading-none" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-[17.5px] font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="layers" labelledBy="h-sec-layers" tone="soft">
        <Heading id="h-sec-layers" eyebrow={s.layersEyebrow} title={s.layersTitle} lead={s.layersLead} />
        <ol className="grid gap-4 lg:grid-cols-2" data-testid="security-layers">
          {s.layers.map((l, i) => {
            const Icon = layerIcons[l.icon];
            return (
              <li key={l.title} id={`layer-${i + 1}`} className="scroll-mt-[140px] rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-100 transition duration-200 hover:ring-brand-300 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><Icon className="h-[22px] w-[22px]" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-brand-700">{t.layer} <span className="font-display">{String(i + 1).padStart(2, '0')}</span></p>
                    <h3 className="font-display text-[18px] font-bold leading-snug text-ink">{l.title}</h3>
                    <p className="mt-1 text-[14.5px] text-ink-muted">{l.summary}</p>
                  </div>
                </div>
                <p className="mt-5 flex gap-2.5 rounded-xl bg-accent-50 p-4 text-[15px] font-medium leading-relaxed text-ink ring-1 ring-accent-200"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{l.plain}</p>
                <details className="group mt-3" data-testid="security-tech-details">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-[14px] font-semibold text-brand"><ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden="true" />{s.techDetails}</summary>
                  <ul className="mt-1 space-y-2.5 border-t border-slate-100 pt-4">
                    {l.items.map(it => <li key={it} className="flex gap-2.5 text-[14.5px] leading-relaxed text-ink-muted"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{it}</li>)}
                  </ul>
                </details>
              </li>
            );
          })}
        </ol>
      </Band>

      <Band id="tenancy" labelledBy="h-sec-tenancy">
        <Heading id="h-sec-tenancy" title={t.tenancyTitle} lead={t.tenancyLead} />
        <TenancyDiagram />
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
          <div>
            <h3 className="font-display text-[22px] font-bold text-ink sm:text-[26px]">{t.scopeLadder}</h3>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.65] text-ink-muted">{s.principles[2].text}</p>
            <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-ink-muted">{s.principles[0].text}</p>
          </div>
          <ScopeNest />
        </div>
      </Band>

      <Band id="verify" labelledBy="h-sec-verify" tone="navy">
        <Heading id="h-sec-verify" title={s.verifyTitle} lead={s.verifyLead} light />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.verifyStats.map(x => <li key={x.label} className="relative overflow-hidden rounded-2xl bg-navy-800/90 p-6 ring-1 ring-brand-400/30 backdrop-blur sm:p-7"><span className="absolute inset-x-0 top-0 h-0.5 bg-brand-gradient-vivid" aria-hidden="true" /><p className="text-gradient-light font-display text-[44px] font-extrabold leading-none">{x.value}</p><p className="mt-3 text-[14.5px] leading-relaxed text-white/85">{x.label}</p></li>)}
        </ul>
        <ul className="mt-10 grid gap-x-10 gap-y-3 lg:grid-cols-2">
          {s.verifyItems.map(x => <li key={x} className="flex gap-2.5 text-[15.5px] leading-relaxed text-white"><Check className="mt-1 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{x}</li>)}
        </ul>
        <p className="mt-10 flex max-w-[80ch] gap-3 rounded-xl bg-navy-800/90 p-4 text-[14.5px] leading-relaxed text-white ring-1 ring-accent-300/30"><Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{s.verifyNote}</p>
      </Band>

      <Band id="limits" labelledBy="h-sec-open">
        <div className="grid gap-6 lg:grid-cols-2">
          <Notes title={s.openTitle} items={s.open} id="h-sec-open" />
          <div className="h-full rounded-2xl bg-brand-gradient-soft p-6 shadow-card ring-1 ring-brand-100 sm:p-8">
            <h2 className="flex items-center gap-3 font-display text-[22px] font-bold text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white"><Server className="h-5 w-5" aria-hidden="true" /></span>{s.sharedTitle}</h2>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-ink-muted">{s.sharedLead}</p>
            <ul className="mt-5 space-y-3">{s.shared.map(n => <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-ink"><ServerCog className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{n}</li>)}</ul>
            <p className="mt-6"><Link to={path('privacy')} className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand underline-offset-4 hover:underline">{s.privacyLink}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
          </div>
        </div>
      </Band>

      <Band id="gallery" labelledBy="h-sec-shots" tone="canvas">
        <Heading id="h-sec-shots" title={c.ui.solution.gallery} lead={c.ui.solution.galleryNote} center />
        <div className="mx-auto max-w-[1040px]"><ShotCarousel ids={s.shots} /></div>
      </Band>

      <Band id="faq" labelledBy="h-sec-faq">
        <div className="mx-auto max-w-3xl"><FaqList title={s.faqTitle} faq={s.faq} id="h-sec-faq" /></div>
      </Band>
      <CtaBand />
    </>
  );
}

const archIcons: Record<ArchIcon, LucideIcon> = {
  users: MonitorSmartphone, gate: LockKeyhole, server: ServerCog, database: Database, log: ScrollText, radar: Radar,
  backup: DatabaseBackup, test: FlaskConical, home: Building2, eye: Eye, key: KeyRound, ai: Bot,
};

/** Hero figure: the layered stack, drawn from the stack table (interface → server → database, two deployment bases, AI gateway). */
function StackFigure() {
  const { c } = useLocale();
  const st = c.architecture.stack;
  const icons = [MonitorSmartphone, ServerCog, Database];
  return (
    <figure aria-label={c.architecture.stackTitle} className="relative hidden rounded-3xl bg-white/80 p-4 shadow-float ring-1 ring-brand-100 backdrop-blur sm:block lg:p-5">
      <span className="absolute inset-x-8 -top-px h-1 rounded-b-full bg-brand-gradient-vivid" aria-hidden="true" />
      <div className="grid grid-cols-[minmax(0,1fr)_76px] gap-3">
        <div className="space-y-2">
          {st.slice(0, 3).map((x, i) => { const I = icons[i]; return (
            <div key={x.label} className={`flex items-center gap-3 rounded-xl px-4 py-3.5 ring-1 ${i === 2 ? 'bg-navy text-white ring-navy' : 'bg-white ring-brand-100'}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${i === 2 ? 'bg-brand-gradient-vivid text-white' : 'bg-brand-50 text-brand'}`}><I className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0"><p className={`text-[11.5px] font-semibold uppercase tracking-wider ${i === 2 ? 'text-white/75' : 'text-ink-soft'}`}>{x.label}</p><p className="truncate text-[14px] font-semibold">{x.items.split(/[–,;]/)[0].trim()}</p></div>
            </div>
          ); })}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {st.slice(3, 5).map((x, i) => (
              <div key={x.label} className="flex items-center gap-2 rounded-xl border border-dashed border-brand-300 bg-brand-50/60 px-3 py-3">
                {i === 0 ? <Cloud className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" /> : <Server className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />}
                <span className="text-[13.5px] font-bold text-ink">{x.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-brand-gradient px-2 py-4 text-center text-white shadow-glow">
          <Bot className="h-5 w-5" aria-hidden="true" />
          <span className="text-[12px] font-bold leading-tight">AI Gateway</span>
        </div>
      </div>
    </figure>
  );
}

export function Architecture({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const a = c.architecture;
  const deploy = c.pages.product.deploy;
  const vi = locale === 'vi';
  const nav: NavItem[] = [
    { id: 'diagram', label: vi ? 'Sơ đồ' : 'Diagram' },
    { id: 'deploy', label: vi ? 'Triển khai' : 'Deployment' },
    { id: 'assurances', label: a.assurancesTitle },
    { id: 'stack', label: a.stackTitle },
    { id: 'faq', label: a.faqTitle },
  ];
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker icon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}>{a.eyebrow}</Kicker>} title={a.title} lead={a.lead} wideAside={false}
        aside={<StackFigure />}
        below={
          <div className="mt-12 lg:mt-14">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand-100 shadow-card ring-1 ring-brand-100 lg:grid-cols-4">
              {a.numbers.map(x => <div key={x.label} className="bg-white p-5 sm:p-6"><dt className="sr-only">{x.label}</dt><dd><span className="text-gradient block font-display text-[34px] font-extrabold leading-none sm:text-[44px]">{x.value}</span><span className="mt-2 block text-[14px] leading-snug text-ink-muted">{x.label}</span></dd></div>)}
            </dl>
            <p className="mt-3 text-[12.5px] text-ink-soft">{a.numbersNote}</p>
          </div>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?source=architecture`} size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('security')} variant="outline" size="lg">{a.securityLink}</LinkButton>
        </div>
      </ProductHero>

      <ChipNav items={nav} always />

      <Band id="diagram" labelledBy="h-arch-diagram">
        <Heading id="h-arch-diagram" title={a.diagramTitle} lead={a.diagramLead} />
        <figure aria-label={a.diagramAria} data-testid="arch-diagram" className="relative rounded-3xl bg-brand-gradient-soft p-3 ring-1 ring-brand-100 sm:p-6">
          <div className="rounded-2xl border-2 border-dashed border-accent-500/50 bg-white/70 p-3 sm:p-6">
            <p className="mb-4 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-800"><ShieldCheck className="h-4 w-4" aria-hidden="true" />{a.shieldTitle}</p>
            <ol className="grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
              {a.blocks.map((b, i) => {
                const Icon = archIcons[b.icon];
                const last = i === a.blocks.length - 1;
                return (
                  <li key={b.title} data-testid="arch-block" className="contents">
                    <div className={`flex flex-col rounded-2xl p-5 ring-1 ${last ? 'bg-navy text-white ring-navy' : 'bg-white ring-brand-100'} shadow-card`}>
                      <div className="flex items-center justify-between">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white`}><Icon className="h-[22px] w-[22px]" aria-hidden="true" /></span>
                        <span className={`font-display text-[26px] font-extrabold leading-none ${last ? 'text-gradient-light' : 'text-gradient'}`}>{String(b.step).padStart(2, '0')}</span>
                      </div>
                      <h3 className={`mt-4 font-display text-[17.5px] font-bold ${last ? 'text-white' : 'text-ink'}`}>{b.title}</h3>
                      <p className={`mt-1.5 flex-1 text-[14.5px] leading-[1.6] ${last ? 'text-white/80' : 'text-ink-muted'}`}>{b.text}</p>
                      <p className={`mt-4 border-t pt-3 font-mono text-[11.5px] ${last ? 'border-white/10 text-accent-300' : 'border-slate-100 text-brand'}`}>{b.tech}</p>
                    </div>
                    {!last && <div className="flex items-center justify-center py-2 text-brand-500 lg:px-2 lg:py-0" aria-hidden="true"><ArrowDown className="h-5 w-5 lg:hidden" /><ArrowRight className="hidden h-5 w-5 lg:block" /></div>}
                  </li>
                );
              })}
            </ol>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {a.shield.map(x => { const Icon = archIcons[x.icon]; return <li key={x.text} className="flex gap-2.5 rounded-xl bg-accent-50 px-4 py-3 text-[14px] leading-snug text-ink ring-1 ring-accent-200"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{x.text}</li>; })}
            </ul>
          </div>
          <div className="mt-4 px-1 sm:mt-6">
            <p className="mb-3 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink-soft"><ArrowLeftRight className="h-4 w-4" aria-hidden="true" />{a.connectTitle}</p>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {a.connects.map(x => <li key={x.title} className="rounded-xl border-t-2 border-brand-400 bg-white px-4 py-3 shadow-card ring-1 ring-brand-100"><p className="text-[14px] font-semibold leading-snug text-ink">{x.title}</p><p className="mt-0.5 text-[13px] leading-snug text-ink-muted">{x.text}</p></li>)}
            </ul>
          </div>
        </figure>
      </Band>

      <Band id="deploy" labelledBy="h-arch-deploy" tone="soft">
        <Heading id="h-arch-deploy" title={t.deployTitle} lead={t.deployLead} />
        <div className="grid gap-5 md:grid-cols-2">
          {deploy.map((d, i) => (
            <div key={d.title} className={`relative overflow-hidden rounded-2xl p-7 shadow-card ring-1 sm:p-8 ${i === 0 ? 'bg-white ring-brand-100' : 'bg-navy text-white ring-navy'}`}>
              {i === 1 && <span className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-400/25 blur-3xl" aria-hidden="true" />}
              <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow">{i === 0 ? <Cloud className="h-6 w-6" aria-hidden="true" /> : <Server className="h-6 w-6" aria-hidden="true" />}</span>
              <h3 className="relative mt-5 font-display text-[22px] font-bold">{d.title}</h3>
              <p className={`relative mt-2 max-w-[52ch] text-[15.5px] leading-[1.65] ${i === 0 ? 'text-ink-muted' : 'text-white/85'}`}>{d.text}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="assurances" labelledBy="h-arch-assure">
        <Heading id="h-arch-assure" title={a.assurancesTitle} lead={a.assurancesLead} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="arch-assurances">
          {a.assurances.map(x => { const Icon = archIcons[x.icon]; return (
            <li key={x.title} className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-100 transition duration-200 hover:-translate-y-0.5 hover:ring-brand-300 motion-reduce:transform-none sm:p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><Icon className="h-[22px] w-[22px]" aria-hidden="true" /></span>
              <h3 className="mt-4 font-display text-[17.5px] font-bold text-ink">{x.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">{x.text}</p>
            </li>
          ); })}
        </ul>
        <p className="mt-8"><Link to={path('security')} className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand underline-offset-4 hover:underline">{a.securityLink}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </Band>

      <Band id="stack" labelledBy="h-arch-stack" tone="canvas">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <Heading id="h-arch-stack" title={a.stackTitle} lead={a.stackLead} />
            <dl className="divide-y divide-brand-100 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-brand-100">
              {a.stack.map(x => <div key={x.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[170px_1fr] sm:gap-4"><dt className="font-display text-[13.5px] font-bold text-brand-700">{x.label}</dt><dd className="text-[15px] leading-relaxed text-ink">{x.items}</dd></div>)}
            </dl>
          </div>
          <div className="lg:pt-[120px]"><Notes title={a.notesTitle} items={a.notes} /></div>
        </div>
      </Band>

      <Band id="gallery" labelledBy="h-arch-shots">
        <Heading id="h-arch-shots" title={c.ui.solution.gallery} lead={c.ui.solution.galleryNote} center />
        <div className="mx-auto max-w-[1040px]"><ShotCarousel ids={a.shots} /></div>
      </Band>

      <Band id="faq" labelledBy="h-arch-faq" tone="canvas">
        <div className="mx-auto max-w-3xl"><FaqList title={a.faqTitle} faq={a.faq} id="h-arch-faq" /></div>
      </Band>
      <CtaBand />
    </>
  );
}
