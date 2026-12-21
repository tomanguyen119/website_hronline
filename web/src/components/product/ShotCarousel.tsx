import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ShotId } from '../../content/shots';
import { useLocale } from '../../i18n/context';
import { useLightbox } from '../Shot';
import { ProductShot } from './ProductShot';
import { useCopy } from './copy';

/**
 * Screenshot gallery: an accessible tablist (arrow keys, Home/End) driving a scroll-snap track that is swipeable on touch.
 * Every slide is in the server HTML (crawlable, no layout shift); scroll position is the single source of truth.
 */
export function ShotCarousel({ ids, dark = false }: { ids: ShotId[]; dark?: boolean }) {
  const { c } = useLocale();
  const t = useCopy();
  const uid = useId();
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablist = useRef<HTMLDivElement>(null);
  const { openAt, node } = useLightbox(ids);

  const go = useCallback((n: number, focus = false) => {
    const k = Math.max(0, Math.min(ids.length - 1, n));
    const el = track.current;
    if (el) el.scrollTo({ left: k * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setI(k);
    if (focus) tabs.current[k]?.focus();
  }, [ids.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setI(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))); };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // keep the active tab visible in the horizontally scrolling tab row (mobile) without moving the page
  useEffect(() => {
    const list = tablist.current, tab = tabs.current[i];
    if (list && tab && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
  }, [i]);

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    go((map[e.key] + ids.length) % ids.length, true);
  };

  const label = (id: ShotId) => (c.shots[id]?.caption ?? '').split(/\s[–-]\s/)[0];
  const arrow = `flex h-11 w-11 items-center justify-center rounded-full ring-1 transition disabled:pointer-events-none disabled:opacity-35 ${dark ? 'bg-white/5 text-white ring-white/15 hover:bg-white/10' : 'bg-white text-brand shadow-card ring-brand-100 hover:bg-brand-gradient hover:text-white hover:shadow-glow hover:ring-transparent'}`;

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div ref={tablist} role="tablist" aria-label={c.ui.solution.gallery} onKeyDown={onKey}
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-3 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {ids.map((id, n) => (
            <button key={id} ref={el => { tabs.current[n] = el; }} type="button" role="tab" id={`${uid}-t${n}`} aria-selected={n === i} aria-controls={`${uid}-p${n}`} tabIndex={n === i ? 0 : -1}
              onClick={() => go(n)}
              className={`min-h-[44px] shrink-0 snap-start rounded-full px-4 font-display text-[13.5px] font-semibold transition ${n === i
                ? (dark ? 'bg-white text-navy' : 'bg-brand-gradient text-white shadow-[0_6px_16px_-8px_rgba(37,99,235,.6)]')
                : (dark ? 'text-white/75 ring-1 ring-white/15 hover:bg-white/10 hover:text-white' : 'bg-white text-ink-muted ring-1 ring-brand-100 hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-200')}`}>
              {label(id)}
            </button>
          ))}
        </div>
        {ids.length > 1 && (
          <div className="hidden shrink-0 gap-2 md:flex">
            <button type="button" className={arrow} onClick={() => go(i - 1)} disabled={i === 0} aria-label={t.prev}><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
            <button type="button" className={arrow} onClick={() => go(i + 1)} disabled={i === ids.length - 1} aria-label={t.next}><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
          </div>
        )}
      </div>

      <div ref={track} className="-mx-5 mt-2 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ids.map((id, n) => (
          <div key={id} id={`${uid}-p${n}`} role="tabpanel" aria-labelledby={`${uid}-t${n}`}
            className="w-full shrink-0 snap-center px-5">
            <ProductShot id={id} dark={dark} soft onOpen={() => openAt(n)} sizes="(min-width: 1280px) 1000px, 100vw" />
            <p className={`mx-auto mt-5 max-w-[65ch] text-center text-[14.5px] leading-relaxed ${dark ? 'text-white/70' : 'text-ink-muted'}`}>{c.shots[id]?.caption}</p>
          </div>
        ))}
      </div>

      {ids.length > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
          {ids.map((id, n) => <span key={id} className={`h-1.5 rounded-full transition-all ${n === i ? `w-8 ${dark ? 'bg-accent-300' : 'bg-brand-gradient-vivid'}` : `w-1.5 ${dark ? 'bg-white/25' : 'bg-brand-200'}`}`} />)}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{t.slide} {i + 1} / {ids.length}</p>
      {node}
    </div>
  );
}
