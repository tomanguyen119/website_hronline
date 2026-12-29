import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { Container, Eyebrow, FeatureText, featureKey } from '../ui';
import type { FeatureItem } from '../../content/types';
import { SolutionIcon } from '../icons';
import { BrandWaves } from '../brand/Wave';

/**
 * Content bands for product / module / industry pages, in the Home v3 language:
 * eyebrow + large heading, numbered statements, a 4-stage process, a navy relations band.
 */
export const bandTitle = 'text-[clamp(1.9rem,1.35rem+2.1vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.03em]';

export function BandHead({ eyebrow, title, lead, id, light = false, aside, className = '' }: { eyebrow?: string; title: string; lead?: string; id: string; light?: boolean; aside?: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 ${className}`}>
      <div className="max-w-3xl">
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 id={id} className={`${bandTitle} ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </div>
      {(lead || aside) && <div className="lg:pb-1.5">{lead && <p className={`max-w-md text-[17px] leading-relaxed ${light ? 'text-white/80' : 'text-ink-muted'}`}>{lead}</p>}{aside}</div>}
    </div>
  );
}

/** Numbered pains (Home "PainsBand" pattern). */
export function NumberedList({ items, cols = 3 }: { items: { title: string; text: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ol className={`mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 ${cols === 3 ? 'lg:grid-cols-3' : cols === 4 ? 'lg:grid-cols-4' : ''}`}>
      {items.map((it, i) => (
        <li key={it.title} className="relative border-t-2 border-brand-200 pt-7">
          <span className="absolute -top-[2px] left-0 h-[2px] w-16 bg-brand-600" aria-hidden="true" />
          <span className="block text-[40px] font-bold leading-none tracking-[-0.04em] text-brand-600 tabular-nums sm:text-[48px]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-5 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[22px]">{it.title}</h3>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">{it.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Four-stage business flow: input → processing → approval → output. */
export function ProcessFlow({ steps, labels }: { steps: { title: string; text: string }[]; labels: string[] }) {
  return (
    <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-0">
      {steps.map((s, i) => {
        const approval = i === 2;
        return (
          <li key={s.title} className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 lg:rounded-none lg:border-y lg:border-l-0 lg:border-r-0 ${i === 0 ? 'lg:rounded-l-3xl lg:border-l' : ''} ${i === steps.length - 1 ? 'lg:rounded-r-3xl lg:border-r' : ''} ${approval ? 'border-brand-700 bg-brand-700 text-white lg:border-brand-700' : 'border-line bg-white'}`}>
            <div className="flex items-center gap-3">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-bold tabular-nums ${approval ? 'bg-white text-brand-700' : 'bg-brand-100 text-brand-800'}`} aria-hidden="true">{i + 1}</span>
              <span className={`text-eyebrow font-semibold uppercase ${approval ? 'text-white' : 'text-accent-700'}`}>{labels[i]}</span>
            </div>
            <h3 className={`mt-5 text-[19px] font-semibold leading-snug tracking-[-0.015em] ${approval ? 'text-white' : 'text-ink'}`}><span className="sr-only">{labels[i]}: </span>{s.title}</h3>
            <p className={`mt-2.5 text-[15px] leading-relaxed ${approval ? 'text-white/85' : 'text-ink-muted'}`}>{s.text}</p>
            {i < steps.length - 1 && <span className={`absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-brand-700 lg:flex ${approval ? 'border-brand-700' : 'border-line'}`} aria-hidden="true"><ArrowRight className="h-3.5 w-3.5" /></span>}
          </li>
        );
      })}
    </ol>
  );
}

/** Capability checklist, two columns. */
export function CapabilityList({ items }: { items: (string | FeatureItem)[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {items.map(x => (
        <li key={featureKey(x)} className="flex items-start gap-3.5 border-t border-line py-4 text-[16px] leading-snug text-ink">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-accent-700"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" /></span><span className="min-w-0"><FeatureText item={x} /></span>
        </li>
      ))}
    </ul>
  );
}

/** Navy band: how this module exchanges data with other modules. */
export function ConnectionsBand({ k, items, eyebrow, title, lead }: { k: SolutionKey; items: { k: SolutionKey; text: string }[]; eyebrow: string; title: string; lead: string }) {
  const { c, path } = useLocale();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-connections">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.2),transparent)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow light>{eyebrow}</Eyebrow>
            <h2 id="h-connections" className={`${bandTitle} text-white`}>{title}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{lead}</p>
            <p className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white/[0.06] px-4 py-3 ring-1 ring-inset ring-white/15">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-300 text-navy"><SolutionIcon k={k} className="h-5 w-5" /></span>
              <span className="text-[16px] font-semibold">{c.solutions[k].name}</span>
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
            {items.map(it => (
              <li key={it.k} className="bg-navy/95">
                <Link to={path(`solution:${it.k}`)} className="group flex h-full flex-col p-7 transition-colors hover:bg-white/[0.04] sm:p-8">
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-accent-300"><SolutionIcon k={it.k} className="h-[18px] w-[18px]" /></span>
                    <span className="text-[18px] font-semibold tracking-[-0.015em] text-white">{c.solutions[it.k].name}</span>
                    <ArrowUpRight className="ml-auto h-4 w-4 text-white/60 transition-colors group-hover:text-accent-300" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-[15px] leading-relaxed text-white/75">{it.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
