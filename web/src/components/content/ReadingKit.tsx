import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Link2, Share2 } from 'lucide-react';
import { site } from '../../config/site';
import { track } from '../../lib/analytics';

/** Thin reading-progress bar under the sticky header. Transform-only updates (no layout work); hidden from AT. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.getElementById(targetId);
      if (!el || !bar.current) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [targetId]);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[68px] z-40 h-1 bg-transparent" aria-hidden="true">
      <div ref={bar} className="h-full origin-left rounded-r-full bg-brand-gradient-vivid shadow-[0_0_12px_rgba(37,99,235,.45)]" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}

export interface TocItem { id: string; text: string }

/** Highlights the heading currently being read (scroll-spy). */
function useActiveHeading(items: TocItem[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!items.length || typeof IntersectionObserver === 'undefined') return;
    const els = items.map(i => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-90px 0px -65% 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return active;
}

/** Desktop: sticky list with an active marker. */
export function TocDesktop({ items, title }: { items: TocItem[]; title: string }) {
  const active = useActiveHeading(items);
  if (!items.length) return null;
  return (
    <nav aria-label={title}>
      <p className="inline-flex items-center gap-2 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-brand-700"><span className="h-1 w-5 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{title}</p>
      <ol className="mt-4 space-y-0.5 border-l-2 border-brand-100">
        {items.map(i => {
          const on = active === i.id;
          return (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={on ? 'location' : undefined}
                className={`-ml-[2px] block rounded-r-lg border-l-2 py-1.5 pl-4 pr-2 text-[14px] leading-snug transition-colors ${on ? 'border-brand bg-brand-50 font-semibold text-brand-700' : 'border-transparent text-ink-muted hover:border-brand-300 hover:text-brand-700'}`}>
                {i.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Mobile / tablet: collapsible card above the body. Closes after a jump. */
export function TocMobile({ items, title, count }: { items: TocItem[]; title: string; count: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  if (!items.length) return null;
  return (
    <details ref={ref} className="group overflow-hidden rounded-xl bg-brand-gradient-soft shadow-card ring-1 ring-brand-100 lg:hidden">
      <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-display text-[15px] font-semibold text-navy">
        <span>{title} <span className="font-normal text-ink-soft">· {count}</span></span>
        <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <nav aria-label={title} className="border-t border-brand-100 bg-white/70 px-2 pb-2 pt-1">
        <ol>
          {items.map((i, n) => (
            <li key={i.id}>
              <a href={`#${i.id}`} onClick={() => { if (ref.current) ref.current.open = false; }}
                className="flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-2 text-[14.5px] leading-snug text-ink-muted hover:bg-brand-50 hover:text-brand-700">
                <span className="w-5 shrink-0 text-right font-display text-[12.5px] font-bold tabular-nums text-brand-700">{n + 1}</span>{i.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

/** Copy link + plain share links (no third-party scripts) + native share sheet where available. */
export function ShareBar({ path, title, labels, compact = false }: { path: string; title: string; labels: { share: string; copy: string; copied: string; shareOn: string }; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  useEffect(() => { setNative(typeof navigator !== 'undefined' && typeof navigator.share === 'function'); }, []);
  const url = site.url + path;
  // Official Zalo share SDK (same pattern as the quiz share box): loaded once, re-scanned when the URL changes.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.getElementById('zalo-sdk')) { (window as unknown as { ZaloSocialSDK?: { reload?: () => void } }).ZaloSocialSDK?.reload?.(); return; }
    const sc = document.createElement('script'); sc.id = 'zalo-sdk'; sc.async = true; sc.src = 'https://sp.zalo.me/plugins/sdk.js';
    document.body.appendChild(sc);
  }, [url]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); } catch {
      const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch { /* ignore */ } t.remove();
    }
    setCopied(true); track('share', { method: 'copy', link_url: path });
    window.setTimeout(() => setCopied(false), 2200);
  };
  const btn = 'inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-700 shadow-sm ring-1 ring-brand-100 transition hover:bg-brand-50 hover:ring-brand-300';
  const enc = encodeURIComponent(url);
  return (
    <div className={`flex items-center gap-2 ${compact ? '' : 'flex-wrap'}`}>
      {!compact && <span className="mr-1 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-ink-muted">{labels.share}</span>}
      <button type="button" onClick={copy} className={btn} aria-label={copied ? labels.copied : labels.copy} title={labels.copy}>
        {copied ? <Check className="h-[18px] w-[18px] text-accent-700" aria-hidden="true" /> : <Link2 className="h-[18px] w-[18px]" aria-hidden="true" />}
      </button>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`} target="_blank" rel="noopener noreferrer" aria-label={`${labels.shareOn} LinkedIn`} title="LinkedIn"
        onClick={() => track('share', { method: 'linkedin', link_url: path })}>
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
      </a>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${enc}`} target="_blank" rel="noopener noreferrer" aria-label={`${labels.shareOn} Facebook`} title="Facebook"
        onClick={() => track('share', { method: 'facebook', link_url: path })}>
        <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07z" /></svg>
      </a>
      <div className={`zalo-share-button ${btn} cursor-pointer`} role="button" tabIndex={0} data-href={url} data-oaid={site.contact.zaloOaId} data-layout="1" data-color="blue" data-customize="true"
        aria-label={`${labels.shareOn} Zalo`} title="Zalo" onClick={() => track('share', { method: 'zalo', link_url: path })}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); (e.currentTarget as HTMLElement).click(); } }}>
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true"><path fill="currentColor" d="M12 2C6.2 2 1.5 6 1.5 11c0 2.7 1.4 5.2 3.7 6.8-.2 1.3-.8 2.6-1.8 3.6 1.9-.1 3.6-.8 4.9-1.8 1.2.3 2.4.5 3.7.5 5.8 0 10.5-4 10.5-9S17.8 2 12 2z"/><path fill="#fff" d="M6.2 8.6h3.9v.9l-2.5 3.4h2.5v1.1H6v-.9l2.5-3.4H6.2zm4.6 2c.4-.4.9-.6 1.5-.6.4 0 .7.1 1 .3v-.2h1.1V14h-1.1v-.2c-.3.2-.6.3-1 .3-1.1 0-2-.9-2-1.9 0-.6.2-1.1.5-1.5zm1.6.4c-.5 0-1 .5-1 1s.5 1 1 1 1-.4 1-1-.5-1-1-1zm2.7-2.4h1.1V14h-1.1zm3.2 1.4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 1c-.5 0-1 .5-1 1s.5 1 1 1 1-.4 1-1-.5-1-1-1z"/></svg>
      </div>
      {native && (
        <button type="button" className={`${btn} lg:hidden`} aria-label={labels.share} title={labels.share}
          onClick={() => { navigator.share({ title, url }).then(() => track('share', { method: 'native', link_url: path })).catch(() => undefined); }}>
          <Share2 className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      )}
      <span className="sr-only" aria-live="polite">{copied ? labels.copied : ''}</span>
    </div>
  );
}
