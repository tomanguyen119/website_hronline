/**
 * Phone-only (below `sm`) layout helpers for the industry and module pages. Everything stays in the SSR HTML:
 * - `Swipe`: a wide grid becomes a horizontal snap row on phones (visible hint, peek of the next card, focusable region);
 * - `useMore` + `MoreButton`: a long list shows its first items on phones, the rest behind an aria-expanded "Show more".
 * From `sm` up nothing changes: the classes are all `max-sm:` and the buttons and hints are `sm:hidden`.
 */
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, MoveHorizontal } from 'lucide-react';
import { useLocale } from '../../i18n/context';

/** Classes for the list inside `Swipe` and for each of its items. */
export const swipeList = 'max-sm:flex max-sm:w-max max-sm:gap-3 max-sm:space-y-0 max-sm:divide-y-0';
export const swipeSnap = 'max-sm:shrink-0 max-sm:snap-start';
export const swipeItem = `max-sm:w-[min(80vw,330px)] ${swipeSnap}`;
/** Section padding on phones (Section size="lg" is py-20). */
export const tightPy = 'max-sm:py-12';

const txt = {
  vi: { swipe: (n: number) => `Vuốt ngang để xem ${n} mục`, more: 'Xem thêm', less: 'Thu gọn' },
  en: { swipe: (n: number) => `Swipe to see all ${n}`, more: 'Show more', less: 'Show less' },
};
const useTxt = () => txt[useLocale().locale === 'en' ? 'en' : 'vi'];

/** Horizontal swipe row on phones. `label` names the scroll region (it becomes focusable once it actually scrolls). */
export function Swipe({ label, count, children, className = '', light = false }: { label: string; count: number; children: ReactNode; className?: string; light?: boolean }) {
  const t = useTxt();
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const check = () => setScrolls(el.scrollWidth > el.clientWidth + 2);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={className}>
      <div ref={ref} role={scrolls ? 'region' : undefined} aria-label={scrolls ? label : undefined} tabIndex={scrolls ? 0 : undefined}
        className={`max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-2 max-sm:[scrollbar-width:thin] ${count <= 1 ? 'max-sm:[&>*>*]:w-full max-sm:[&>*]:w-full' : ''} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${light ? 'focus-visible:outline-accent-300' : 'focus-visible:outline-brand'}`}>
        {children}
      </div>
      {count > 1 && <p className={`mt-3 flex items-center gap-2 text-[13px] font-medium sm:hidden ${light ? 'text-white/80' : 'text-ink-muted'}`} aria-hidden="true"><MoveHorizontal className="h-4 w-4 shrink-0" />{t.swipe(count)}</p>}
    </div>
  );
}

/** Collapse state of a list on phones: items at index >= `show` get `hide(i)` until the button is pressed. */
export function useMore(count: number, show: number) {
  const [open, setOpen] = useState(false);
  const id = useId().replace(/:/g, '');
  return { open, id, extra: Math.max(0, count - show), toggle: () => setOpen(o => !o), hide: (i: number) => (!open && i >= show ? 'max-sm:hidden' : '') };
}

export function MoreButton({ m, light = false, className = '' }: { m: ReturnType<typeof useMore>; light?: boolean; className?: string }) {
  const t = useTxt();
  if (!m.extra) return null;
  return (
    <button type="button" aria-expanded={m.open} aria-controls={m.id} onClick={m.toggle}
      className={`mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 text-[14.5px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:hidden ${light ? 'border-white/30 text-white hover:bg-white/10 focus-visible:outline-accent-300' : 'border-brand-200 bg-white text-brand-700 hover:border-brand-400 focus-visible:outline-brand'} ${className}`}>
      {m.open ? t.less : `${t.more} (${m.extra})`}
      <ChevronDown className={`h-4 w-4 transition-transform ${m.open ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  );
}
