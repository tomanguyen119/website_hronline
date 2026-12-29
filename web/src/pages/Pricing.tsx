import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, ChevronDown, Cloud, Info, KeyRound, Minus, Server, ShieldCheck, Users, Wrench } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { deploymentModels, packageValue, planKeysOf, type Cell, type DeploymentModel, type PlanContent } from '../content/pricing-keys';
import { CheckList, FaqList, LinkButton, Section, SectionHead, StatusBadge } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { MigrationCard } from '../components/MigrationCard';

// The partner programme page shares this chunk and the "pricing" content section.
export { Partners } from './Partners';
export { Migration } from './Migration';

const modeIcon: Record<DeploymentModel, typeof Cloud> = { cloud: Cloud, onprem: Server };

function PlanCard({ plan, model, k }: { plan: PlanContent; model: DeploymentModel; k: string }) {
  const { c, path } = useLocale();
  const p = c.pricing;
  const rec = !!plan.recommended;
  return (
    <article className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-card ${rec ? 'border-brand-600 ring-1 ring-brand-600' : 'border-line'}`} aria-labelledby={`plan-${model}-${k}`}>
      <div className="flex min-h-[28px] flex-wrap items-center justify-between gap-2">
        <h3 id={`plan-${model}-${k}`} className="text-h3 font-bold text-ink">{plan.name}</h3>
        {rec && <span className="inline-flex items-center rounded-full bg-brand-600 px-2.5 py-1 text-[11.5px] font-semibold text-white">{p.recommended}</span>}
      </div>
      <p className="mt-1 text-[14.5px] font-semibold text-accent-700">{plan.tagline}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-muted sm:min-h-[66px]">{plan.audience}</p>
      <p className="mt-4 flex items-center gap-2 text-[13.5px] text-ink-muted">
        <Users className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <span><span className="sr-only">{p.headcountLabel}: </span>{plan.headcount}</span>
      </p>
      {/* Not a button: the plan's price line ("contact for a quote"); the real CTA sits at the bottom of the card. */}
      <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-y border-line py-3">
        <span className="text-[17px] font-bold tracking-[-0.01em] text-ink">{p.priceLabel}</span>
        <span className="text-[12.5px] text-ink-muted">{p.priceHint}</span>
      </p>
      {plan.includesPrev && <p className="mt-5 text-[13.5px] font-semibold text-ink">{plan.includesPrev}</p>}
      <ul className={`${plan.includesPrev ? 'mt-3' : 'mt-5'} flex-1 space-y-2.5`}>
        {plan.items.map(it => {
          const svc = it.note === 'service';
          const I = svc ? Wrench : Check;
          return (
            <li key={it.text} className="flex gap-2.5 text-[14px] leading-relaxed text-ink">
              <span aria-hidden="true" className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${svc ? 'bg-accent-50 text-accent-700 ring-1 ring-accent-200' : 'bg-brand-600 text-white'}`}><I className="h-3 w-3" strokeWidth={3} /></span>
              <span>{it.text}{svc && <span className="ml-1.5 inline-flex rounded bg-accent-50 px-1.5 py-px align-[1px] text-[11.5px] font-semibold text-accent-800">{p.serviceTag}</span>}{it.note === 'setup' && <> <StatusBadge status="setup" /></>}</span>
            </li>
          );
        })}
      </ul>
      <LinkButton to={`${path('quote')}?package=${packageValue(model, k)}`} variant={rec ? 'primary' : 'outline'} event="click_quote"
        className="mt-6 !h-auto min-h-[44px] w-full py-2.5 text-center leading-snug">{plan.cta}<span className="sr-only"> – {plan.name}</span></LinkButton>
    </article>
  );
}

function CellMark({ v }: { v: Cell }) {
  const { c } = useLocale();
  const l = c.pricing.compareLegend;
  if (v === 'service') return <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent-800"><Wrench className="h-3.5 w-3.5" aria-hidden="true" />{l.service}</span>;
  if (v) return <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /><span className="sr-only">{l.yes}</span></span>;
  return <span className="inline-flex"><Minus className="mx-auto h-5 w-5 text-slate-400" aria-hidden="true" /><span className="sr-only">{l.no}</span></span>;
}

/** Scrollable, keyboard-focusable table wrapper with a sticky first column (set on the cells). */
function ScrollTable({ labelledBy, label, hint, children, minW }: { labelledBy: string; label?: string; hint: string; children: ReactNode; minW: string }) {
  return (
    <div tabIndex={0} role="region" aria-labelledby={label ? undefined : labelledBy} aria-label={label} aria-describedby={`${labelledBy}-hint`}
      className="relative overflow-x-auto rounded-2xl border border-line bg-white shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
      <span id={`${labelledBy}-hint`} className="sr-only">{hint}</span>
      <table className={`w-full ${minW} border-separate border-spacing-0 text-left text-[14.5px]`}>{children}</table>
    </div>
  );
}
const stickyTh = 'sticky left-0 z-10 border-r border-line';

function CompareTable({ model }: { model: DeploymentModel }) {
  const { c } = useLocale();
  const p = c.pricing;
  const plans = (model === 'cloud' ? p.cloud : p.onprem) as Record<string, PlanContent>;
  const id = `h-compare-${model}`;
  return (
    <details className="group mt-12 rounded-2xl border border-line bg-white shadow-card [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:px-6">
        <span className="min-w-0"><h3 id={id} className="text-[18px] font-bold text-ink sm:text-[20px]">{p.compareTitle[model]}</h3><span className="mt-0.5 block text-[13.5px] text-ink-muted">{p.compareHint}</span></span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-tint px-3.5 py-2 text-[13.5px] font-semibold text-brand-700"><span className="hidden sm:inline">{p.compareShow}</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" /></span>
      </summary>
      <div className="border-t border-line p-3 sm:p-5">
        <ScrollTable labelledBy={id} hint={p.compareScroll} minW="min-w-[680px]">
          <thead>
            <tr className="bg-tint">
              <th scope="col" className={`${stickyTh} bg-tint px-5 py-4 font-semibold text-ink`}>{p.compareCriterion}</th>
              {planKeysOf(model).map(k => <th key={k} scope="col" className="px-4 py-4 text-center font-semibold text-ink">{plans[k].name}</th>)}
            </tr>
          </thead>
          <tbody>
            {p.compare[model].map(g => (
              <Fragment key={g.group}>
                <tr>
                  <th scope="colgroup" colSpan={planKeysOf(model).length + 1} className="border-t border-line bg-canvas px-5 py-2.5 text-left text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-800">
                    <span className="sticky left-5">{g.group}</span>
                  </th>
                </tr>
                {g.rows.map(row => (
                  <tr key={row.label}>
                    <th scope="row" className={`${stickyTh} border-t bg-white px-5 py-3.5 font-medium text-ink`}>{row.label}</th>
                    {row.plans.map((v, i) => <td key={i} className="border-t border-line px-4 py-3.5 text-center">{<CellMark v={v} />}</td>)}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </ScrollTable>
        <p className="mt-4 flex items-start gap-2 text-[13.5px] text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{p.compareNote}</p>
      </div>
    </details>
  );
}

function LicenceBox() {
  const { c } = useLocale();
  const l = c.pricing.licence;
  return (
    <section aria-labelledby="h-licence" className="mt-10 rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div className="flex items-start gap-4">
        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand-700 sm:flex" aria-hidden="true"><KeyRound className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <h3 id="h-licence" className="text-h3 font-bold text-ink">{l.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{l.lead}</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {l.options.map(o => (
              <li key={o.title} className="rounded-xl border border-line bg-canvas p-5">
                <h4 className="text-h4 font-semibold text-ink">{o.title}</h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{o.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13.5px] text-ink-muted">{l.note}</p>
        </div>
      </div>
    </section>
  );
}

/** Hero aside: what every plan includes, so the hero is not an empty half and the plan ladder reads "start here, add modules". */
function IncludedCard() {
  const { c } = useLocale();
  const x = c.pricing.included;
  return (
    <div className="relative hidden rounded-3xl border border-line bg-white p-6 shadow-float sm:p-8 lg:block">
      <p className="text-eyebrow font-semibold uppercase text-accent-700">{x.eyebrow}</p>
      <p className="mt-2 text-[20px] font-bold leading-snug text-ink">{x.title}</p>
      <ul className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
        {x.items.map(it => (
          <li key={it} className="flex gap-2.5 text-[14.5px] leading-snug text-ink">
            <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{it}
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5">
        {deploymentModels.map(m => { const I = modeIcon[m]; return (
          <div key={m} className="flex items-center gap-3 rounded-xl bg-canvas px-3 py-2.5">
            <I className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <span className="min-w-0"><span className="block text-[14px] font-semibold text-ink">{c.pricing.modes[m].name}</span><span className="block text-[12.5px] leading-snug text-ink-muted">{x.plansCount[m]}</span></span>
          </div>
        ); })}
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">{x.note}</p>
    </div>
  );
}

/** On Cloud / On Premise switch: WAI-ARIA tabs (Left/Right/Home/End move and select; panels stay in the HTML for SEO). */
function useDeploymentTabs() {
  const [model, setModel] = useState<DeploymentModel>('cloud');
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('mode');
    if (m === 'onprem' || m === 'cloud') setModel(m);
  }, []);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = deploymentModels.indexOf(model);
    const n = deploymentModels.length;
    const next = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    const m = deploymentModels[next];
    setModel(m);
    refs.current[m]?.focus();
  };
  return { model, setModel, refs, onKey };
}

export function Pricing({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pricing;
  const uid = useId().replace(/:/g, '');
  const { model, setModel, refs, onKey } = useDeploymentTabs();
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead} aside={<IncludedCard />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('quote')} event="click_quote" size="lg" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={path('demo')} variant="outline" size="lg" event="click_demo">{c.ui.cta.demo}</LinkButton>
        </div>
      </PageHero>

      <Section tone="canvas" className="!pt-12" labelledBy="h-plans">
        <h2 id="h-plans" className="sr-only">{p.switchLabel}</h2>
        <div role="tablist" aria-label={p.switchLabel} className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-1.5 rounded-2xl border border-line bg-white p-1.5 shadow-card" data-testid="deploy-switch">
          {deploymentModels.map(m => {
            const on = model === m;
            const I = modeIcon[m];
            return (
              <button key={m} ref={el => { refs.current[m] = el; }} type="button" role="tab" id={`${uid}-t-${m}`} aria-selected={on} aria-controls={`${uid}-p-${m}`} tabIndex={on ? 0 : -1}
                onClick={() => setModel(m)} onKeyDown={onKey} data-mode={m}
                className={`flex min-w-0 flex-col items-center gap-0.5 rounded-xl px-2 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:flex-row sm:justify-center sm:gap-3 sm:px-4 ${on ? 'bg-brand-600 text-white' : 'text-ink hover:bg-tint'}`}>
                <I className={`hidden h-5 w-5 shrink-0 sm:block ${on ? 'text-white' : 'text-brand-600'}`} aria-hidden="true" />
                <span className="min-w-0 sm:text-left">
                  <span className="block text-[15.5px] font-bold">{p.modes[m].name}</span>
                  <span className={`block text-[12.5px] leading-snug ${on ? 'text-white' : 'text-ink-muted'}`}>{p.modes[m].hint}</span>
                </span>
              </button>
            );
          })}
        </div>
        {deploymentModels.map(m => (
          <div key={m} role="tabpanel" id={`${uid}-p-${m}`} aria-labelledby={`${uid}-t-${m}`} hidden={model !== m} data-panel={m}>
            <p className="mx-auto mb-10 mt-6 max-w-3xl text-center text-[15.5px] leading-relaxed text-ink-muted">{p.modeLead[m]}</p>
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {planKeysOf(m).map(k => <li key={k}><PlanCard plan={((m === 'cloud' ? p.cloud : p.onprem) as Record<string, PlanContent>)[k]} model={m} k={k} /></li>)}
            </ul>
            <p className="mt-5 flex items-start justify-center gap-2 text-center text-[13.5px] text-ink-muted"><Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{p.headcountNote}</p>
            <ul className="mx-auto mt-8 grid max-w-5xl gap-3 rounded-2xl border border-brand-100 bg-white/70 p-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.assurance.map(a => <li key={a} className="flex items-center gap-2.5 text-[14px] font-medium text-ink"><ShieldCheck className="h-[18px] w-[18px] shrink-0 text-accent-600" aria-hidden="true" />{a}</li>)}
            </ul>
            {m === 'onprem' && <LicenceBox />}
            <CompareTable model={m} />
          </div>
        ))}
      </Section>

      <Section labelledBy="h-how">
        <SectionHead eyebrow={p.howEyebrow} title={p.howTitle} lead={p.howLead} id="h-how" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-7">
            <h3 className="text-h4 font-semibold text-ink">{p.howInputsTitle}</h3>
            <CheckList items={p.howInputs} className="mt-4" />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {p.howSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[14px] font-bold text-white" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-4 text-h4 font-semibold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-navy p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[24px] font-semibold leading-snug tracking-[-0.02em] sm:text-[28px]">{p.ctaBand.title}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/80">{p.ctaBand.text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <LinkButton to={path('quote')} event="click_quote" size="lg" variant="light" arrow>{c.ui.cta.consult}</LinkButton>
            <LinkButton to={path('demo')} event="click_demo" size="lg" variant="white">{c.ui.cta.demo}</LinkButton>
          </div>
        </div>
      </Section>

      <Section tone="tint" labelledBy="h-vs">
        <SectionHead eyebrow={p.vsEyebrow} title={p.vsTitle} lead={p.vsLead} id="h-vs" />
        <ScrollTable labelledBy="h-vs-table" label={`${p.vsTitle} – ${p.vsCriterion}`} hint={p.compareScroll} minW="min-w-[720px]">
          <thead>
            <tr className="bg-white">
              <th scope="col" className={`${stickyTh} border-b bg-white px-5 py-4 font-semibold text-ink`}>{p.vsCriterion}</th>
              {deploymentModels.map(m => { const I = modeIcon[m]; return <th key={m} scope="col" className="border-b border-line px-5 py-4 font-semibold text-ink"><span className="inline-flex items-center gap-2"><I className="h-4 w-4 text-brand-600" aria-hidden="true" />{p.modes[m].name}</span></th>; })}
            </tr>
          </thead>
          <tbody>
            {p.vs.map((r, i) => (
              <tr key={r.label} className={i % 2 ? 'bg-canvas' : 'bg-white'}>
                <th scope="row" className={`${stickyTh} ${i % 2 ? 'bg-canvas' : 'bg-white'} w-[200px] px-5 py-4 align-top font-semibold text-ink`}>{r.label}</th>
                <td className="px-5 py-4 align-top leading-relaxed text-ink-muted">{r.cloud}</td>
                <td className="px-5 py-4 align-top leading-relaxed text-ink-muted">{r.onprem}</td>
              </tr>
            ))}
          </tbody>
        </ScrollTable>
      </Section>

      <Section labelledBy="h-addons">
        <SectionHead eyebrow={p.addonsEyebrow} title={p.addonsTitle} lead={p.addonsLead} id="h-addons" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.addons.map(x => (
            <li key={x.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <p className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 text-accent-700" aria-hidden="true"><Wrench className="h-4 w-4" /></span><span className="text-[12px] font-semibold uppercase tracking-wide text-accent-800">{p.serviceTag}</span></p>
              <h3 className="mt-4 text-h4 font-semibold text-ink">{x.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{x.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <MigrationCard placement="pricing" />

      <Section tone="canvas" labelledBy="h-faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead eyebrow="FAQ" title={c.ui.solution.faq} id="h-faq" className="!mb-0" />
          <FaqList faq={p.faq} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
