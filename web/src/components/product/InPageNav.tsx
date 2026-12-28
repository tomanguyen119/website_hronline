import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useCopy } from './copy';

export interface NavItem { id: string; label: string }

/** Tracks which section is in view (client only; the server renders the first item as active). */
function useActive(items: NavItem[]) {
  const [active, setActive] = useState(items[0]?.id);
  const key = items.map(x => x.id).join('|');
  useEffect(() => {
    const els = items.map(x => document.getElementById(x.id)).filter((x): x is HTMLElement => !!x);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) seen.set(e.target.id, e.isIntersecting);
      const first = els.find(el => seen.get(el.id));
      if (first) setActive(first.id);
    }, { rootMargin: '-140px 0px -55% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return active;
}

/**
 * In-page navigation. Below xl: a sticky, horizontally scrollable chip row under the header (44px tap targets).
 * From xl: `side` renders a sticky vertical list (used in the left column of long module pages).
 */
export function ChipNav({ items, className = '', always = false }: { items: NavItem[]; className?: string; always?: boolean }) {
  const t = useCopy();
  const active = useActive(items);
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const r = row.current, a = r?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (r && a) r.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);
  return (
    <nav aria-label={t.onPage} className={`sticky top-[68px] z-30 border-b border-brand-100 bg-white/95 shadow-[0_6px_20px_-16px_rgba(37,99,235,.45)] backdrop-blur supports-[backdrop-filter]:bg-white/85 ${always ? '' : 'xl:hidden'} ${className}`}>
      <div ref={row} className="mx-auto flex max-w-site gap-1.5 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
        {items.map(x => (
          <a key={x.id} data-id={x.id} href={`#${x.id}`} aria-current={active === x.id ? 'location' : undefined}
            className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full px-3.5 font-display text-[13.5px] font-semibold transition ${active === x.id ? 'bg-brand-gradient text-white shadow-[0_6px_16px_-8px_rgba(37,99,235,.6)]' : 'text-ink-muted hover:bg-brand-50 hover:text-brand-700'}`}>
            {x.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function SideNav({ items, children }: { items: NavItem[]; children?: ReactNode }) {
  const t = useCopy();
  const active = useActive(items);
  return (
    <nav aria-label={t.onPage} className="sticky top-[100px]">
      <p className="mb-3 flex items-center gap-2 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-accent-700"><span className="h-[3px] w-5 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{t.onPage}</p>
      <ul className="relative space-y-0.5 border-l-2 border-brand-100">
        {items.map(x => (
          <li key={x.id}>
            <a href={`#${x.id}`} aria-current={active === x.id ? 'location' : undefined}
              className={`relative -ml-[2px] block rounded-r-lg py-1.5 pl-4 pr-2 text-[14px] leading-snug transition-colors before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:rounded-full ${active === x.id ? 'bg-brand-50 font-semibold text-brand-700 before:bg-brand-gradient-vivid' : 'text-ink-muted before:bg-transparent hover:text-brand-700 hover:before:bg-brand-200'}`}>
              {x.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </nav>
  );
}
