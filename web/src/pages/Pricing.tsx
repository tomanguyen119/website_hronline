import { useId, useState } from 'react';
import { Check, Minus, Wrench, Route, Info } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { onpremPlanKeys, packageValue, saasPlanKeys, type DeploymentModel, type PlanContent, type ScopeNote } from '../content/pricing-keys';
import { FaqList, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';

const noteIcon: Record<ScopeNote, typeof Check> = { live: Check, service: Wrench, roadmap: Route };

function PlanCard({ plan, model, k }: { plan: PlanContent; model: DeploymentModel; k: string }) {
  const { c, path } = useLocale();
  const p = c.pricing;
  const rec = !!plan.recommended;
  return (
    <div className={`relative flex h-full flex-col rounded-xl bg-white p-6 ${rec ? 'ring-2 ring-brand shadow-card' : 'ring-1 ring-slate-200'}`}>
      {rec && <span className="absolute -top-3 left-6 rounded-full bg-brand px-2.5 py-0.5 text-[12px] font-bold text-white">{p.recommended}</span>}
      <h3 className="font-display text-[22px] font-extrabold text-ink">{plan.name}</h3>
      <p className="mt-1 text-[14.5px] font-semibold text-accent-700">{plan.tagline}</p>
      <p className="mt-3 min-h-[66px] text-[14px] leading-relaxed text-ink-muted">{plan.audience}</p>
      <p className="mt-4 border-y border-slate-100 py-4 font-display text-[19px] font-bold text-ink">{p.priceLabel}</p>
      {plan.includesPrev && <p className="mt-4 text-[13.5px] font-semibold text-ink">{plan.includesPrev}</p>}
      <ul className="mt-3 flex-1 space-y-2.5">
        {plan.items.map(it => { const I = noteIcon[it.note ?? 'live']; return (
          <li key={it.text} className="flex gap-2.5 text-[14px] leading-relaxed text-ink">
            <I className={`mt-0.5 h-4 w-4 shrink-0 ${it.note === 'service' ? 'text-brand' : 'text-accent-700'}`} aria-hidden="true" />
            <span>{it.text}{it.note && it.note !== 'live' && <span className="ml-1.5 whitespace-nowrap text-[12px] text-ink-soft">({p.notes[it.note]})</span>}</span>
          </li>
        ); })}
      </ul>
      <LinkButton to={`${path('quote')}?package=${packageValue(model, k)}`} variant={rec ? 'primary' : 'outline'} className="mt-6 w-full" event="click_quote">{plan.cta}</LinkButton>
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
          <LinkButton to={path('quote')} event="click_quote" arrow>{c.ui.cta.quote}</LinkButton>
          <LinkButton to={path('consultation')} variant="outline" event="click_consultation">{c.ui.cta.consult}</LinkButton>
        </div>
      </PageHero>

      <Section tone="canvas" className="!pt-12" labelledBy="h-plans">
        <h2 id="h-plans" className="sr-only">{p.title}</h2>
        <div role="tablist" aria-label={p.eyebrow} className="mx-auto mb-4 flex w-full max-w-xl rounded-lg bg-white p-1 ring-1 ring-slate-200">
          {models.map(m => (
            <button key={m} type="button" role="tab" id={`${uid}-${m}`} aria-selected={model === m} aria-controls={`${uid}-p-${m}`} tabIndex={model === m ? 0 : -1}
              onClick={() => setModel(m)} onKeyDown={e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = m === 'saas' ? 'onprem' : 'saas'; setModel(n); document.getElementById(`${uid}-${n}`)?.focus(); } }}
              className={`flex-1 rounded-md px-3 py-2.5 text-[14.5px] font-semibold transition ${model === m ? 'bg-brand text-white shadow-sm' : 'text-ink-muted hover:text-ink'}`}>{p.tabs[m]}</button>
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
        <p className="mt-8 flex items-start justify-center gap-2 text-center text-[13.5px] text-ink-soft"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{p.compareNote}</p>
      </Section>

      <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="h-included">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8">
          <SectionHead title={p.includedTitle} lead={p.tabLead.onprem} id="h-included" light />
          <ul className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {p.included.map((x, i) => (
              <li key={x.title} className="bg-navy p-6">
                <span className="font-mono text-[12px] text-accent-300">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-[17px] font-bold">{x.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section labelledBy="h-compare">
        <SectionHead title={p.compareTitle} id="h-compare" />
        <div className="overflow-x-auto rounded-xl ring-1 ring-slate-200">
          <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
            <thead className="bg-canvas">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold text-ink-muted">{p.compareCriterion}</th>
                {saasPlanKeys.map(k => <th key={k} scope="col" className="px-4 py-4 text-center font-display font-bold text-ink">{p.saas[k].name}</th>)}
              </tr>
            </thead>
            <tbody>
              {p.compare.map(row => (
                <tr key={row.label} className="border-t border-slate-200">
                  <th scope="row" className="px-5 py-3.5 font-medium text-ink">{row.label}</th>
                  {row.plans.map((on, i) => (
                    <td key={i} className="px-4 py-3.5 text-center">
                      {on ? <Check className="mx-auto h-5 w-5 text-accent-700" aria-label="✓" /> : <Minus className="mx-auto h-5 w-5 text-slate-300" aria-label="–" />}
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
            <h2 className="font-display text-2xl font-bold text-ink sm:text-[30px]">{p.factorsTitle}</h2>
            <ul className="mt-6 space-y-3">{p.factors.map(f => <li key={f} className="flex gap-3 text-[15.5px] text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{f}</li>)}</ul>
            <div className="mt-8"><LinkButton to={path('quote')} event="click_quote" arrow>{c.ui.cta.quote}</LinkButton></div>
          </div>
          <FaqList title={c.ui.solution.faq} faq={p.faq} id="h-faq" />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
