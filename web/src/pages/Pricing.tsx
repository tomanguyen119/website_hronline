import { useId, useState } from 'react';
import { Check, Minus, Wrench, Route, Info } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { onpremPlanKeys, packageValue, saasPlanKeys, type DeploymentModel, type PlanContent, type ScopeNote } from '../content/pricing-keys';
import { FaqList, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { BrandWaves } from '../components/brand/Wave';

const noteIcon: Record<ScopeNote, typeof Check> = { live: Check, service: Wrench, roadmap: Route };

function PlanCard({ plan, model, k }: { plan: PlanContent; model: DeploymentModel; k: string }) {
  const { c, path } = useLocale();
  const p = c.pricing;
  const rec = !!plan.recommended;
  return (
    <div className={`relative h-full rounded-2xl p-[2px] transition duration-300 hover:-translate-y-1 motion-reduce:transform-none ${rec ? 'bg-brand-gradient-vivid shadow-float' : 'bg-slate-200 shadow-card hover:bg-brand-300'}`}>
    <div className="relative flex h-full flex-col overflow-hidden rounded-[14px] bg-white p-6">
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${rec ? 'bg-brand-gradient-vivid' : 'bg-brand-100'}`} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-[22px] font-extrabold tracking-tight text-ink">{plan.name}</h3>
        {rec && <span className="inline-flex items-center rounded-full bg-brand-gradient px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-white shadow-glow">{p.recommended}</span>}
      </div>
      <p className="mt-1 text-[14.5px] font-semibold text-accent-700">{plan.tagline}</p>
      <p className="mt-3 text-[14px] sm:min-h-[66px] leading-relaxed text-ink-muted">{plan.audience}</p>
      <p className="mt-4 rounded-xl bg-brand-gradient-soft px-4 py-3.5 font-display text-[18px] font-bold text-brand-700">{p.priceLabel}</p>
      {plan.includesPrev && <p className="mt-4 text-[13.5px] font-semibold text-ink">{plan.includesPrev}</p>}
      <ul className="mt-3 flex-1 space-y-2.5">
        {plan.items.map(it => { const I = noteIcon[it.note ?? 'live']; return (
          <li key={it.text} className="flex gap-2.5 text-[14px] leading-relaxed text-ink">
            <span aria-hidden="true" className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${it.note === 'roadmap' ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-200' : it.note === 'service' ? 'bg-brand-600 text-white' : 'bg-brand-gradient-vivid text-white'}`}><I className="h-3 w-3" strokeWidth={3} /></span>
            <span>{it.text}{it.note && it.note !== 'live' && <span className="ml-1.5 whitespace-nowrap text-[12px] text-ink-soft">({p.notes[it.note]})</span>}</span>
          </li>
        ); })}
      </ul>
      <LinkButton to={`${path('quote')}?package=${packageValue(model, k)}`} variant={rec ? 'primary' : 'outline'} className={`mt-6 !h-auto min-h-[44px] w-full rounded-xl py-2.5 text-center font-display leading-snug ${rec ? 'btn-gradient shadow-glow' : 'border-brand-300 text-brand-700 hover:bg-brand-50'}`} event="click_quote">{plan.cta}</LinkButton>
    </div>
    </div>
  );
}

export function Pricing({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pricing;
  const [model, setModel] = useState<DeploymentModel>('saas');
  const uid = useId();
  const models: DeploymentModel[] = ['saas', 'onprem'];
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('quote')} event="click_quote" arrow className="btn-gradient rounded-xl font-display shadow-glow">{c.ui.cta.quote}</LinkButton>
          <LinkButton to={path('consultation')} variant="outline" event="click_consultation" className="rounded-xl border-brand-300 font-display text-brand-700">{c.ui.cta.consult}</LinkButton>
        </div>
      </PageHero>

      <Section tone="canvas" className="!pt-12" labelledBy="h-plans">
        <h2 id="h-plans" className="sr-only">{p.title}</h2>
        <div role="tablist" aria-label={p.eyebrow} className="mx-auto mb-5 flex w-full max-w-xl rounded-2xl bg-white p-1.5 shadow-card ring-1 ring-brand-100">
          {models.map(m => (
            <button key={m} type="button" role="tab" id={`${uid}-${m}`} aria-selected={model === m} aria-controls={`${uid}-p-${m}`} tabIndex={model === m ? 0 : -1}
              onClick={() => setModel(m)} onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = m === 'saas' ? 'onprem' : 'saas'; setModel(n); document.getElementById(`${uid}-${n}`)?.focus(); } }}
              className={`flex-1 rounded-xl px-3 py-2.5 font-display text-[14.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${model === m ? 'bg-brand-gradient text-white shadow-glow' : 'text-ink-muted hover:bg-brand-50 hover:text-brand-700'}`}>{p.tabs[m]}</button>
          ))}
        </div>
        {models.map(m => (
          <div key={m} role="tabpanel" id={`${uid}-p-${m}`} aria-labelledby={`${uid}-${m}`} hidden={model !== m}>
            <p className="mx-auto mb-10 max-w-3xl text-center text-[15.5px] leading-relaxed text-ink-muted">{p.tabLead[m]}</p>
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {(m === 'saas' ? saasPlanKeys : onpremPlanKeys).map(k => <li key={k}><PlanCard plan={(m === 'saas' ? p.saas : p.onprem)[k as never]} model={m} k={k} /></li>)}
            </ul>
          </div>
        ))}
        <p className="mx-auto mt-10 flex max-w-3xl items-start justify-center gap-2 rounded-xl bg-white px-4 py-3 text-center text-[13.5px] text-ink-muted ring-1 ring-brand-100"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{p.compareNote}</p>
      </Section>

      <section className="relative overflow-hidden bg-brand-gradient-dark py-16 text-white sm:py-24" aria-labelledby="h-included">
        <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
        <div className="relative mx-auto w-full max-w-site px-5 sm:px-8">
          <SectionHead title={p.includedTitle} lead={p.tabLead.onprem} id="h-included" light />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.included.map((x, i) => (
              <li key={x.title} className="rounded-2xl bg-navy-900/45 p-6 ring-1 ring-white/15 backdrop-blur-sm transition hover:ring-accent-300/60">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 font-display text-[13px] font-bold text-accent-200 ring-1 ring-white/20">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-[17px] font-bold">{x.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/80">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section labelledBy="h-compare">
        <SectionHead title={p.compareTitle} id="h-compare" />
        <div tabIndex={0} role="group" aria-labelledby="h-compare" className="overflow-x-auto rounded-2xl bg-white shadow-card ring-1 ring-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500">
          <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
            <thead className="bg-brand-gradient text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-display font-semibold">{p.compareCriterion}</th>
                {saasPlanKeys.map(k => <th key={k} scope="col" className="px-4 py-4 text-center font-display font-bold">{p.saas[k].name}</th>)}
              </tr>
            </thead>
            <tbody>
              {p.compare.map(row => (
                <tr key={row.label} className="border-t border-slate-100 transition-colors even:bg-canvas/70 hover:bg-brand-50/60">
                  <th scope="row" className="px-5 py-3.5 font-medium text-ink">{row.label}</th>
                  {row.plans.map((on, i) => (
                    <td key={i} className="px-4 py-3.5 text-center">
                      {on ? <span role="img" aria-label="✓" className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient-vivid text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span> : <Minus className="mx-auto h-5 w-5 text-slate-400" aria-label="–" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-faq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[30px]">{p.factorsTitle}</h2>
            <ul className="mt-6 space-y-3">{p.factors.map(f => <li key={f} className="flex gap-3 text-[15.5px] text-ink"><span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-gradient-vivid text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{f}</li>)}</ul>
            <div className="mt-8"><LinkButton to={path('quote')} event="click_quote" arrow className="btn-gradient rounded-xl font-display shadow-glow">{c.ui.cta.quote}</LinkButton></div>
          </div>
          <FaqList title={c.ui.solution.faq} faq={p.faq} id="h-faq" />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
