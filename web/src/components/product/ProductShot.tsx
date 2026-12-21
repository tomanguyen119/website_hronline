import { useState } from 'react';
import { ImageIcon, Lock, Maximize2 } from 'lucide-react';
import { isMobileShot, shotSize, shotSrc, shotSrcSet, type ShotId } from '../../content/shots';
import { useLocale } from '../../i18n/context';
import { useCopy } from './copy';

/**
 * A real HrOnline 2.0 screenshot in a refined browser (or phone) frame.
 * A calm placeholder sits UNDER the image, so a file that is not captured yet degrades without layout shift and without
 * JS (public/js/img-guard.js hides the broken <img data-shot> before hydration; onError does it after).
 */
export function ShotImage({ id, priority, sizes, className = '', ratio, small = false, dark = false }: { id: ShotId; priority?: boolean; sizes?: string; className?: string; ratio?: string; small?: boolean; dark?: boolean }) {
  const { c } = useLocale();
  const t = useCopy();
  const [missing, setMissing] = useState(false);
  const { width, height } = shotSize(id);
  const mobile = isMobileShot(id);
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: ratio ?? `${width} / ${height}` }}>
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 text-center ${dark ? 'bg-[linear-gradient(135deg,#132A4A,#0E2140)]' : 'bg-[linear-gradient(135deg,#EEF3F9,#F8FAFC)]'}`} aria-hidden={!missing}>
        <span className={`flex h-10 w-10 items-center justify-center rounded-full ring-1 ${dark ? 'bg-white/5 text-accent-300 ring-white/15' : 'bg-white text-brand-400 ring-slate-200'}`}><ImageIcon className="h-5 w-5" aria-hidden="true" /></span>
        {missing && <span className={`px-4 text-[12.5px] font-medium ${dark ? 'text-white/75' : 'text-ink-soft'}`}>{t.shotPending}</span>}
      </div>
      <img data-shot="" src={shotSrc(id, mobile || small)} srcSet={mobile || small ? undefined : shotSrcSet(id)} sizes={mobile ? '300px' : sizes}
        width={width} height={height} alt={c.shots[id]?.alt ?? ''} decoding="async" loading={priority ? 'eager' : 'lazy'}
        {...(priority ? { fetchpriority: 'high' } : {})} onError={() => setMissing(true)}
        className={`relative block h-full w-full object-cover object-left-top ${missing ? 'invisible' : ''}`} />
    </div>
  );
}

export function ProductShot({ id, priority = false, sizes = '(min-width: 1024px) 720px, 100vw', onOpen, dark = false, soft = false, className = '' }: {
  id: ShotId; priority?: boolean; sizes?: string; onOpen?: () => void; dark?: boolean; soft?: boolean; className?: string;
}) {
  const shadow = soft ? 'shadow-[0_12px_28px_-18px_rgba(19,50,90,.45)]' : 'shadow-shot';
  const { c } = useLocale();
  const t = useCopy();
  const mobile = isMobileShot(id);
  const frame = mobile ? (
    <div className={`mx-auto w-full max-w-[290px] rounded-[2.5rem] bg-navy-900 p-[9px] ${shadow} ring-1 ring-white/10`}>
      <div className="relative overflow-hidden rounded-[2rem]">
        <span className="absolute left-1/2 top-2 z-10 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-navy-900" aria-hidden="true" />
        <ShotImage id={id} priority={priority} />
      </div>
    </div>
  ) : (
    <div className={`overflow-hidden rounded-[14px] ${shadow} ring-1 ${dark ? 'bg-navy-800 ring-white/10' : 'bg-white ring-slate-900/[0.08]'}`}>
      <div className={`flex h-9 items-center gap-3 border-b px-3.5 ${dark ? 'border-white/10 bg-navy-700' : 'border-slate-200/80 bg-gradient-to-b from-white to-slate-50'}`} aria-hidden="true">
        <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /></span>
        <span data-url={c.ui.browser.url} className={`mx-auto hidden h-6 w-[46%] items-center justify-center gap-1.5 rounded-md text-[11.5px] after:content-[attr(data-url)] sm:flex ${dark ? 'bg-white/5 text-white/75' : 'bg-white text-ink-soft ring-1 ring-slate-200'}`}>
          <Lock className="h-3 w-3" />
        </span>
        <span className="w-[46px]" />
      </div>
      <ShotImage id={id} priority={priority} sizes={sizes} dark={dark} />
    </div>
  );
  if (!onOpen) return <div className={className}>{frame}</div>;
  return (
    <button type="button" onClick={onOpen} className={`group relative block w-full rounded-[14px] text-left ${className}`} aria-label={`${t.enlarge}: ${c.shots[id]?.alt ?? ''}`}>
      {frame}
      <span className="pointer-events-none absolute right-3 top-12 inline-flex items-center gap-1.5 rounded-md bg-navy/85 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />{t.enlarge}
      </span>
    </button>
  );
}

/** "Real screen · demo data" provenance line shown under product screenshots. */
export function ShotProvenance({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const t = useCopy();
  return (
    <p className={`flex items-center gap-2 text-[12.5px] ${light ? 'text-white/55' : 'text-ink-soft'} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-accent-300' : 'bg-accent-600'}`} aria-hidden="true" />{t.realShot}
    </p>
  );
}
