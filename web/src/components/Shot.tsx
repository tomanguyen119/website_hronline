import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Lock, Maximize2, X } from 'lucide-react';
import { isMobileShot, shotSize, shotSrc, shotSrcSet, type ShotId } from '../content/shots';
import { useLocale } from '../i18n/context';

/**
 * Real HrOnline 2.0 screenshots (content/shots.ts) in neutral device frames.
 * Files arrive progressively under public/images/product: a missing file never breaks the page – the frame keeps its
 * size (width/height attributes) and shows a calm placeholder instead of a broken-image icon.
 */
function ShotImg({ id, priority = false, sizes, small = false, className = '' }: { id: ShotId; priority?: boolean; sizes?: string; small?: boolean; className?: string }) {
  const { c } = useLocale();
  const [missing, setMissing] = useState(false);
  const { width, height } = shotSize(id);
  const check = useCallback((img: HTMLImageElement | null) => { if (img && img.complete && img.naturalWidth === 0) setMissing(true); }, []);
  return (
    <img ref={check} src={shotSrc(id, small)} srcSet={small ? undefined : shotSrcSet(id)} sizes={sizes} width={width} height={height} alt={c.shots[id]?.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'} decoding="async" {...(priority ? { fetchpriority: 'high' } : {})} data-shot="" onError={() => setMissing(true)}
      className={`block h-auto w-full ${missing ? 'invisible' : ''} ${className}`} />
  );
}

/** Browser window chrome: three dots and the tenant URL, as customers see HrOnline 2.0 (congty.hronline.vn). Gradient hairline ring + deep brand shadow. */
export function BrowserFrame({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  const { c } = useLocale();
  return (
    <div className={`rounded-2xl p-[1.5px] shadow-shot ${dark ? 'bg-gradient-to-br from-brand-300/50 via-white/10 to-accent-300/50' : 'bg-gradient-to-br from-brand-300 via-brand-100 to-accent-300'} ${className}`}>
      <div className={`overflow-hidden rounded-[calc(1rem-1.5px)] ${dark ? 'bg-navy-800' : 'bg-white'}`}>
        <div className={`flex h-8 items-center gap-3 border-b px-3 sm:h-9 ${dark ? 'border-white/10 bg-navy-700' : 'border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-brand-50'}`} aria-hidden="true">
          <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" /></span>
          {/* URL drawn with CSS content: decorative, so it never counts as text inside the zoom button's accessible name */}
          <span data-url={c.ui.browser.url} className={`mx-auto hidden h-5 min-w-0 max-w-[60%] flex-1 items-center justify-center gap-1.5 rounded-full text-[11px] font-medium after:content-[attr(data-url)] sm:flex ${dark ? 'bg-white/5 text-white/75 ring-1 ring-white/10' : 'bg-white text-ink-soft ring-1 ring-slate-200'}`}>
            <Lock className={`h-3 w-3 ${dark ? 'text-accent-300' : 'text-accent-700'}`} />
          </span>
          <span className="w-[42px]" />
        </div>
        <div className="shot-ph">{children}</div>
      </div>
    </div>
  );
}

/** Phone frame for the mobile screenshots (780×1688). */
export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[280px] rounded-[2.4rem] bg-gradient-to-br from-brand-400 via-navy-700 to-accent-500 p-[2px] shadow-shot ${className}`}>
      <div className="rounded-[calc(2.4rem-2px)] bg-navy p-[7px]">
        <div className="relative overflow-hidden rounded-[1.9rem] shot-ph">
          <span className="absolute left-1/2 top-2 z-10 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-navy" aria-hidden="true" />
          {children}
        </div>
      </div>
    </div>
  );
}

/** A screenshot inside the right frame, optionally clickable (lightbox) and captioned. */
export function ShotFrame({ id, priority = false, sizes = '(min-width: 1280px) 1100px, 100vw', onOpen, caption = false, className = '' }: {
  id: ShotId; priority?: boolean; sizes?: string; onOpen?: () => void; caption?: boolean; className?: string;
}) {
  const { c } = useLocale();
  const t = c.shots[id];
  const img = <ShotImg id={id} priority={priority} sizes={isMobileShot(id) ? '280px' : sizes} small={isMobileShot(id)} />;
  const frame = isMobileShot(id) ? <PhoneFrame>{img}</PhoneFrame> : <BrowserFrame>{img}</BrowserFrame>;
  return (
    <figure className={className}>
      {onOpen ? (
        <button type="button" onClick={onOpen} className="group relative block w-full rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1" aria-label={`${c.ui.gallery.open}: ${t?.alt ?? ''}`}>
          {frame}
          <span className="pointer-events-none absolute right-3 top-12 inline-flex items-center gap-1 rounded-full bg-navy/90 px-2.5 py-1 text-xs font-semibold text-white shadow-float opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />{c.ui.gallery.open}
          </span>
        </button>
      ) : frame}
      {caption && t && <figcaption className="mt-3 text-sm leading-relaxed text-ink-muted">{t.caption}</figcaption>}
    </figure>
  );
}

/**
 * Small floating card showing a cropped region of a real screenshot (hero, AI sections).
 * `focus` is the CSS object-position of the crop, e.g. "70% 20%".
 */
export function FloatingShot({ id, title, text, icon, focus = '50% 0%', className = '', tone = 'light' }: {
  id: ShotId; title: string; text?: string; icon?: ReactNode; focus?: string; className?: string; tone?: 'light' | 'dark';
}) {
  const { width, height } = shotSize(id);
  return (
    <div className={`w-[248px] overflow-hidden rounded-2xl shadow-float ring-1 ${tone === 'dark' ? 'bg-navy-800 text-white ring-white/15' : 'bg-white ring-brand-100'} ${className}`}>
      <div className="flex items-center gap-2.5 px-3.5 pb-2.5 pt-3">
        {icon && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white shadow-glow">{icon}</span>}
        <span className="min-w-0">
          <span className={`block font-display text-[13px] font-bold leading-tight ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>{title}</span>
          {text && <span className={`mt-0.5 block text-[11.5px] leading-snug ${tone === 'dark' ? 'text-white/75' : 'text-ink-soft'}`}>{text}</span>}
        </span>
      </div>
      <div className={`mx-2 mb-2 overflow-hidden rounded-xl shot-ph ring-1 ${tone === 'dark' ? 'ring-white/10' : 'ring-slate-200/70'}`}>
        <img src={shotSrc(id, true)} width={width} height={height} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="h-[112px] w-full object-cover" style={{ objectPosition: focus }} data-shot="" onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
      </div>
    </div>
  );
}

/** Compact floating phone card (portrait mobile screenshot), e.g. GPS + face check-in in the home hero. */
export function FloatingPhone({ id, title, text, icon, focus = '50% 50%', className = '' }: {
  id: ShotId; title: string; text?: string; icon?: ReactNode; focus?: string; className?: string;
}) {
  const { width, height } = shotSize(id);
  return (
    <div className={`w-[214px] overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-brand-100 ${className}`}>
      <div className="flex items-center gap-2.5 px-3.5 pb-2.5 pt-3">
        {icon && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white shadow-glow">{icon}</span>}
        <span className="min-w-0">
          <span className="block font-display text-[13px] font-bold leading-tight text-ink">{title}</span>
          {text && <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-soft">{text}</span>}
        </span>
      </div>
      <div className="mx-auto mb-3 w-[150px] rounded-[1.6rem] bg-navy p-[5px] shadow-shot ring-2 ring-brand-500/40">
        <div className="overflow-hidden rounded-[1.3rem] shot-ph">
          <img src={shotSrc(id, true)} width={width} height={height} alt="" aria-hidden="true" loading="lazy" decoding="async"
            className="h-[210px] w-full object-cover" style={{ objectPosition: focus }} data-shot="" onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
        </div>
      </div>
    </div>
  );
}

/** Full-screen viewer with keyboard navigation; focus is trapped and restored. */
export function Lightbox({ ids, index, onClose, onIndex }: { ids: ShotId[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { c } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const id = ids[index];
  const go = useCallback((d: number) => onIndex((index + d + ids.length) % ids.length), [index, ids.length, onIndex]);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
  }, [go, onClose]);
  const { width, height } = shotSize(id);
  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={c.ui.gallery.viewer} className="fixed inset-0 z-[100] flex flex-col bg-navy-900/95 p-3 outline-none sm:p-6" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="flex items-center justify-between gap-4 text-white">
        <p className="text-sm text-white/80" aria-live="polite">{index + 1} {c.ui.gallery.of} {ids.length} — {c.shots[id]?.caption}</p>
        <button type="button" onClick={onClose} className="rounded-full p-2 ring-1 ring-white/15 hover:bg-white/10" aria-label={c.ui.gallery.close}><X className="h-6 w-6" aria-hidden="true" /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-3" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        <img data-shot="" src={shotSrc(id)} width={width} height={height} alt={c.shots[id]?.alt ?? ''} className="max-h-full w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl ring-1 ring-white/10" />
        {ids.length > 1 && <>
          <button type="button" onClick={() => go(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-2" aria-label={c.ui.gallery.prev}><ChevronLeft className="h-7 w-7" aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-2" aria-label={c.ui.gallery.next}><ChevronRight className="h-7 w-7" aria-hidden="true" /></button>
        </>}
      </div>
    </div>
  );
}

export function useLightbox(ids: ShotId[]) {
  const [open, setOpen] = useState<number | null>(null);
  const node = open === null ? null : <Lightbox ids={ids} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />;
  return { openAt: (i: number) => setOpen(i), node };
}

/** Grid of screenshots with captions; click opens the lightbox. Mobile shots get their own narrower column. */
export function Gallery({ ids }: { ids: ShotId[] }) {
  const { openAt, node } = useLightbox(ids);
  const desktop = ids.filter(id => !isMobileShot(id));
  const mobile = ids.filter(isMobileShot);
  return (
    <>
      <div className="grid gap-8 md:grid-cols-2">
        {desktop.map(id => <ShotFrame key={id} id={id} caption onOpen={() => openAt(ids.indexOf(id))} sizes="(min-width: 768px) 600px, 100vw" />)}
      </div>
      {mobile.length > 0 && (
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {mobile.map(id => <ShotFrame key={id} id={id} caption onOpen={() => openAt(ids.indexOf(id))} />)}
        </div>
      )}
      {node}
    </>
  );
}

/** Tabbed product preview (home showcase, product tour): accessible tablist with arrow-key navigation. */
export function ShowcaseTabs({ tabs, dark = false }: { tabs: { id: ShotId; label: string; title: string; text: string }[]; dark?: boolean }) {
  const [i, setI] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const ids = tabs.map(t => t.id);
  const { openAt, node } = useLightbox(ids);
  const onKey = (e: ReactKeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    setI(n); refs.current[n]?.focus();
  };
  const t = tabs[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className={`-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1.5 lg:self-start lg:overflow-visible lg:rounded-2xl lg:p-2 lg:ring-1 ${dark ? 'lg:bg-white/[0.04] lg:ring-white/10' : 'lg:bg-white lg:shadow-card lg:ring-slate-200'}`}>
        {tabs.map((x, n) => (
          <button key={x.id} ref={el => { refs.current[n] = el; }} role="tab" type="button" id={`${uid}-t${n}`} aria-selected={n === i} aria-controls={`${uid}-p`} tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
            className={`group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-left font-display text-[14.5px] font-semibold transition-all lg:whitespace-normal lg:py-3 ${n === i
              ? 'bg-brand-gradient text-white shadow-glow'
              : (dark ? 'bg-white/5 text-white/80 ring-1 ring-white/10 hover:bg-white/10 hover:text-white lg:bg-transparent lg:ring-0' : 'bg-white text-ink-muted ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-700 lg:bg-transparent lg:ring-0')}`}>
            <span aria-hidden="true" className={`hidden h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold tabular-nums lg:flex ${n === i ? 'bg-white/20 text-white' : (dark ? 'bg-white/10 text-white/80' : 'bg-brand-50 text-brand-700 group-hover:bg-white')}`}>{String(n + 1).padStart(2, '0')}</span>
            {x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-p`} aria-labelledby={`${uid}-t${i}`}>
        <div className="mb-5 max-w-2xl">
          <h3 className={`font-display text-xl font-bold tracking-tight sm:text-2xl ${dark ? 'text-white' : 'text-ink'}`}>{t.title}</h3>
          <p className={`mt-2 text-[15.5px] leading-relaxed ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{t.text}</p>
        </div>
        <ShotFrame key={t.id} id={t.id} onOpen={() => openAt(i)} sizes="(min-width: 1280px) 900px, 100vw" />
      </div>
      {node}
    </div>
  );
}
