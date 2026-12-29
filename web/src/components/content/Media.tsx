import { Lock } from 'lucide-react';
import { isMobileShot, shotSize, shotSrc, shotSrcSet, type ShotId } from '../../content/shots';
import { useLocale } from '../../i18n/context';

/**
 * Screenshot thumbnail / cover for editorial pages.
 * A designed fallback (brand grid + label) always sits UNDER the image, so a screenshot that is not captured yet
 * leaves a calm, intentional panel instead of a hole – with no client state (SSR-safe; /js/img-guard.js hides the
 * broken <img> before hydration via data-shot). Aspect ratio is fixed, so there is no layout shift.
 */
export function ShotThumb({ id, label, className = '', ratio = 'aspect-[16/10]', priority = false, sizes = '(min-width: 1024px) 400px, 100vw', zoom = true }: {
  id?: ShotId; label?: string; className?: string; ratio?: string; priority?: boolean; sizes?: string; zoom?: boolean;
}) {
  const mobile = id ? isMobileShot(id) : false;
  const { width, height } = id ? shotSize(id) : { width: 1600, height: 1000 };
  return (
    <div className={`relative overflow-hidden bg-brand-gradient-soft ${ratio} ${className}`}>
      <Fallback label={label} />
      {id && (
        <img data-shot="" src={shotSrc(id, !priority || mobile)} srcSet={mobile ? undefined : shotSrcSet(id)} sizes={sizes} width={width} height={height} alt=""
          loading={priority ? 'eager' : 'lazy'} decoding="async" {...(priority ? { fetchpriority: 'high' } : {})}
          onError={e => { e.currentTarget.style.visibility = 'hidden'; }}
          className={`absolute inset-0 h-full w-full object-cover ${mobile ? 'object-top' : 'object-left-top'} ${zoom ? 'transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025]' : ''}`} />
      )}
    </div>
  );
}

function Fallback({ label }: { label?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-grid" aria-hidden="true">
      <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-accent-400/25 blur-2xl" />
      <div className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-brand-500/20 blur-2xl" />
      <div className="absolute inset-x-[8%] top-[14%] bottom-0 overflow-hidden rounded-t-lg bg-white shadow-[0_14px_34px_-18px_rgba(30,58,138,.45)] ring-1 ring-brand-100">
        <div className="h-1 bg-brand-gradient-vivid" />
        <div className="flex h-5 items-center gap-1 border-b border-brand-100 px-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-200" /><span className="h-1.5 w-1.5 rounded-full bg-brand-200" /><span className="h-1.5 w-1.5 rounded-full bg-accent-200" />
        </div>
        <div className="grid grid-cols-[22%_1fr] gap-3 p-3">
          <div className="space-y-1.5">{[0, 1, 2, 3, 4].map(i => <div key={i} className={`h-1.5 rounded ${i === 1 ? 'bg-brand-gradient-vivid' : 'bg-slate-200'}`} />)}</div>
          <div>
            {label && <p className="truncate font-display text-[12px] font-bold text-brand-800">{label}</p>}
            <div className="mt-2 grid grid-cols-3 gap-1.5">{['bg-brand-50 ring-brand-100', 'bg-accent-50 ring-accent-100', 'bg-brand-50 ring-brand-100'].map((c, i) => <div key={i} className={`h-6 rounded ring-1 ${c}`}><div className={`ml-1.5 mt-1.5 h-1 w-1/2 rounded ${i === 1 ? 'bg-accent-400' : 'bg-brand-300'}`} /></div>)}</div>
            <div className="mt-2 space-y-1.5">{[0, 1, 2].map(i => <div key={i} className="h-1.5 rounded bg-slate-200" style={{ width: `${90 - i * 18}%` }} />)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Large framed screenshot (article cover, story hero). Browser chrome + caption; degrades to the designed fallback. */
export function FramedShot({ id, label, priority = false, sizes = '(min-width: 1280px) 1040px, 100vw', caption, className = '' }: {
  id?: ShotId; label?: string; priority?: boolean; sizes?: string; caption?: string; className?: string;
}) {
  const { c } = useLocale();
  const alt = id ? c.shots[id]?.alt ?? '' : '';
  const mobile = id ? isMobileShot(id) : false;
  const { width, height } = id ? shotSize(id) : { width: 1600, height: 1000 };
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border border-brand-100 bg-white shadow-shot ring-1 ring-white/60 sm:rounded-2xl">
        <div className="flex h-8 items-center gap-3 border-b border-brand-100 bg-gradient-to-r from-brand-50 to-accent-50 px-3 sm:h-9" aria-hidden="true">
          <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" /></span>
          <span className="mx-auto hidden h-5 max-w-[60%] flex-1 items-center justify-center gap-1.5 rounded-md bg-white text-[11px] text-ink-soft ring-1 ring-brand-100 sm:flex">
            <Lock className="h-3 w-3" />{c.ui.browser.url}
          </span>
          <span className="w-[42px]" />
        </div>
        <div className={`relative overflow-hidden bg-brand-gradient-soft ${mobile ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
          <Fallback label={label} />
          {id && (
            <img data-shot="" src={shotSrc(id, mobile)} srcSet={mobile ? undefined : shotSrcSet(id)} sizes={sizes} width={width} height={height} alt={alt}
              loading={priority ? 'eager' : 'lazy'} decoding="async" {...(priority ? { fetchpriority: 'high' } : {})}
              onError={e => { e.currentTarget.style.visibility = 'hidden'; }}
              className={`absolute inset-0 h-full w-full ${mobile ? 'object-contain' : 'object-cover object-left-top'}`} />
          )}
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-center text-[13.5px] leading-relaxed text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
