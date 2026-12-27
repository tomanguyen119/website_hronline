import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Monitor, Smartphone, X } from 'lucide-react';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { shotsFor, type ShotEntry } from '../../content/shots-manifest';
import { Section } from '../ui';
import { BandHead } from '../product/bands';
import { useCopy } from '../product/copy';

type Device = 'desktop' | 'mobile';
const src = (s: ShotEntry, d: Device) => (d === 'desktop' ? s.desktop : s.mobile);
const size = (s: ShotEntry, d: Device) => (d === 'desktop' ? s.desktopSize : s.mobileSize);

/**
 * Real screenshots of a module (content/shots-manifest.ts). Renders nothing while the module has no ready entries.
 * Desktop / phone toggle (only when both exist), lazy-loaded WebP thumbnails, and a lightbox with keyboard navigation
 * (← → to move, Esc to close; focus returns to the thumbnail).
 */
export function ScreenshotGallery({ k, id = 'shots' }: { k: SolutionKey; id?: string }) {
  const all = useMemo(() => shotsFor(k), [k]);
  const hasDesktop = all.some(s => s.desktop), hasMobile = all.some(s => s.mobile);
  const [device, setDevice] = useState<Device>(hasDesktop ? 'desktop' : 'mobile');
  const [open, setOpen] = useState<number | null>(null);
  const { locale } = useLocale();
  const tc = useCopy();
  const t = tc.m;
  const shots = all.filter(s => src(s, device));
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastOpen = useRef<number | null>(null);
  const en = locale === 'en';
  const title = (s: ShotEntry) => (en ? s.title_en : s.title_vi);
  const caption = (s: ShotEntry) => (en ? s.caption_en : s.caption_vi);

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d: number) => setOpen(i => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) {
      if (lastOpen.current !== null) thumbs.current[lastOpen.current]?.focus();
      return;
    }
    lastOpen.current = open;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowLeft') move(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, close, move]);

  if (!all.length) return null;
  const cur = open !== null ? shots[open] : undefined;
  const phone = device === 'mobile';

  return (
    <Section labelledBy={`h-${id}`} size="lg" id={id} className="scroll-mt-[124px]">
      <BandHead id={`h-${id}`} eyebrow={t.shotsEyebrow} title={t.shotsTitle} lead={t.shotsLead}
        aside={hasDesktop && hasMobile ? (
          <div role="group" aria-label={t.viewLabel} className="mt-6 inline-flex rounded-full border border-line bg-white p-1">
            {([['desktop', t.desktop, Monitor], ['mobile', t.phone, Smartphone]] as const).map(([d, l, I]) => (
              <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors ${device === d ? 'bg-brand-600 text-white' : 'text-ink-muted hover:text-brand-700'}`}>
                <I className="h-4 w-4" aria-hidden="true" />{l}
              </button>
            ))}
          </div>
        ) : undefined} />
      <ul className={`mt-12 grid gap-6 lg:mt-16 ${phone ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {shots.map((s, i) => {
          const [w, h] = size(s, device) ?? (phone ? [390, 844] : [1440, 900]);
          return (
            <li key={`${s.feature}-${s.order}`}>
              <button type="button" ref={el => { thumbs.current[i] = el; }} onClick={() => setOpen(i)} aria-label={t.open(title(s))}
                className="group block w-full text-left">
                <span className={`relative block overflow-hidden border border-line bg-canvas shadow-card transition-shadow group-hover:shadow-lg ${phone ? 'rounded-[1.4rem]' : 'rounded-2xl'}`}>
                  <img src={src(s, device)} alt="" width={w} height={h} loading="lazy" decoding="async" className="block h-auto w-full" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand-700 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true"><Expand className="h-4 w-4" /></span>
                </span>
                <span className="mt-3 block text-[15.5px] font-semibold text-ink group-hover:text-brand-700">{title(s)}</span>
                {caption(s) && <span className="mt-1 block text-[14px] leading-relaxed text-ink-muted">{caption(s)}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {cur && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={title(cur)} className="fixed inset-0 z-[80] flex flex-col bg-navy-900/95 p-4 text-white sm:p-8" onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 truncate text-[15px] font-semibold">{title(cur)}<span className="ml-3 font-normal text-white/70">{t.of(open + 1, shots.length)}</span></p>
            <button ref={closeBtn} type="button" onClick={close} aria-label={t.close} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><X className="h-5 w-5" aria-hidden="true" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={e => { if (e.target === e.currentTarget) close(); }}>
            <img src={src(cur, device)} alt={caption(cur) || title(cur)} className={`max-h-full max-w-full rounded-xl object-contain shadow-2xl ${phone ? 'sm:max-w-[420px]' : ''}`} />
          </div>
          {shots.length > 1 && (
            <div className="flex items-center justify-center gap-4">
              <button type="button" onClick={() => move(-1)} aria-label={tc.prev} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
              {caption(cur) && <p className="max-w-2xl text-center text-[14px] text-white/80">{caption(cur)}</p>}
              <button type="button" onClick={() => move(1)} aria-label={tc.next} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
