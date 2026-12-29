import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { LinkButton } from '../ui';
import { SolutionIcon } from '../icons';
import { PhoneShot, ShotNote, findShot, hasMap } from '../shots/RealShot';
import { heroShots, mobileModuleShots } from '../shots/heroShots';

/** The real phone screen shown for a module (falls back to nothing: modules without real screens keep a text-only card). */
export function modulePhone(m?: SolutionKey): string | undefined {
  if (!m) return undefined;
  const k = m === 'mobile' ? mobileModuleShots[1] : heroShots[m]?.mobile;
  return k && findShot(k, 'mobile') ? k : undefined;
}

/**
 * Contextual conversion card used at the end of articles and next to knowledge-centre tools / templates / laws:
 * the reader's problem → the HROnline module that handles it, with one real phone screen (sample data label kept),
 * "Liên hệ tư vấn" as the primary action and the module page as the secondary link.
 */
export function ModulePromo({ module, eyebrow, title, text, points = [], source, sourceId, headingId, className = '' }: {
  module?: SolutionKey; eyebrow: string; title: string; text: string; points?: string[];
  /** Lead source sent with the consultation link (?source=…&ref=…) */ source: string; sourceId: string; headingId: string; className?: string;
}) {
  const { c, path } = useLocale();
  const shot = modulePhone(module);
  const q = `?source=${source}&${source === 'article' ? 'article' : 'ref'}=${encodeURIComponent(sourceId)}${module ? `&module=${module.toUpperCase().replace(/-/g, '_')}` : ''}`;
  return (
    <section aria-labelledby={headingId} className={`relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#F3F9FD] via-white to-[#EAF8F5] ring-1 ring-brand-100 ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(40,120,200,.16),transparent)]" />
      <div className={`grid gap-6 p-6 sm:p-8 ${shot ? 'sm:grid-cols-[minmax(0,1fr)_170px] sm:items-center lg:gap-8' : ''}`}>
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-accent-700">
            {module && <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-brand-700 ring-1 ring-brand-100"><SolutionIcon k={module} className="h-3.5 w-3.5" /></span>}
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-3 max-w-[30ch] font-display text-[22px] font-bold leading-snug tracking-tight text-navy [text-wrap:balance] sm:text-[26px]">{title}</h2>
          <p className="mt-3 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-muted">{text}</p>
          {points.length > 0 && (
            <ul className="mt-4 space-y-2">
              {points.map(x => <li key={x} className="flex gap-2.5 text-[15px] leading-snug text-navy"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{x}</li>)}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <LinkButton to={`${path('consultation')}${q}`} size="md" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
            {module
              ? <Link to={path(`solution:${module}`)} className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline">{c.solutions[module].name}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              : <Link to={`${path('demo')}${q}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline">{c.ui.cta.demo}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
          </div>
        </div>
        {shot && (
          <div className="hidden sm:block">
            <PhoneShot shot={shot} crop="780/1300" fade className="mx-auto w-[170px]" />
            <ShotNote map={hasMap(shot)} className="mt-3 !text-[11px]" />
          </div>
        )}
      </div>
    </section>
  );
}
