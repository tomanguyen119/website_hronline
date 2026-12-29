import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Expand, Monitor, Smartphone, X } from 'lucide-react';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { shotsFor, shotsManifest, type ShotEntry } from '../../content/shots-manifest';
import { Section } from '../ui';
import { BandHead } from '../product/bands';
import { useCopy } from '../product/copy';
import { ShotNote } from '../shots/RealShot';
import { Swipe, swipeSnap, swipeList, tightPy } from '../industry/mobile';
import { galleryOrder, shotId } from './galleryOrder';
import { heroShots } from '../shots/heroShots';

type Device = 'desktop' | 'mobile';
const src = (s: ShotEntry, d: Device) => (d === 'desktop' ? s.desktop : s.mobile);
const size = (s: ShotEntry, d: Device): [number, number] => (d === 'desktop' ? s.desktopSize ?? [1600, 1000] : s.mobileSize ?? [780, 1688]);
/** Visible before "show all": one large + two small desktop screens, or one row of five phones. */
const FIRST = { desktop: 3, mobile: 5 } as const;

/** The module's ready shots, curated (galleryOrder.ts): best first, exact duplicates dropped. */
export function useGalleryShots(k: SolutionKey) {
  return useMemo(() => {
    const cfg = galleryOrder[k] ?? {};
    const seen = new Set<string>();
    const extra = (cfg.extra ?? []).map(x => shotsManifest.find(s => s.status === 'ready' && (s.desktop ?? s.mobile)?.startsWith(`/images/shots/${x}-`))).filter((s): s is ShotEntry => !!s);
    const all = [...shotsFor(k), ...extra].filter(s => {
      const id = (s.desktop ?? s.mobile ?? '');
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
    const key = (s: ShotEntry) => (s.module === k ? '' : `${s.module}/`) + shotId(s.module, s.desktop ?? s.mobile);
    const rank = (s: ShotEntry) => { const i = cfg.order?.indexOf(key(s)) ?? -1; return i < 0 ? 999 : i; };
    const sorted = all.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map(x => x.s);
    const hide = new Set(cfg.hideDesktop ?? []);
    // The phone screen already shown in the hero goes last, so the phone row opens on something new.
    const heroPhone = heroShots[k]?.mobile;
    const phones = sorted.filter(s => s.mobile);
    const isHero = (s: ShotEntry) => !!heroPhone && s.mobile === `/images/shots/${heroPhone}-mobile.webp`;
    return {
      desktop: cfg.phoneOnly ? [] : sorted.filter(s => s.desktop && !hide.has(shotId(k, s.desktop))),
      mobile: [...phones.filter(s => !isHero(s)), ...phones.filter(isHero)],
    };
  }, [k]);
}

/**
 * Real screenshots of a module (content/shots-manifest.ts), curated by galleryOrder.ts. Renders nothing while the module
 * has no ready entries. From `sm`: a featured layout (one large screen + smaller ones), a desktop / phone toggle and a
 * "show all" button. On phones: one swipe row of phone screens (or desktop screens when there are none). Lightbox with
 * keyboard navigation (← → to move, Esc to close; focus returns to the thumbnail). `children` goes below (e.g. a CTA).
 */
export function ScreenshotGallery({ k, id = 'shots', tone = 'white', children }: { k: SolutionKey; id?: string; tone?: 'white' | 'tint'; children?: ReactNode }) {
  const lists = useGalleryShots(k);
  const hasDesktop = lists.desktop.length > 0, hasMobile = lists.mobile.length > 0;
  const [device, setDevice] = useState<Device>(hasDesktop ? 'desktop' : 'mobile');
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<{ d: Device; i: number } | null>(null);
  const { locale } = useLocale();
  const tc = useCopy();
  const t = tc.m;
  const shots = lists[device];
  const compactDevice: Device = hasMobile ? 'mobile' : 'desktop';
  const thumbs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastOpen = useRef<string | null>(null);
  const en = locale === 'en';
  const title = (s: ShotEntry) => (en ? s.title_en : s.title_vi);
  const caption = (s: ShotEntry) => (en ? s.caption_en : s.caption_vi);
  const lb = open ? lists[open.d] : [];

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d: number) => setOpen(o => (o === null ? o : { d: o.d, i: (o.i + d + lists[o.d].length) % lists[o.d].length })), [lists]);

  useEffect(() => {
    if (open === null) {
      if (lastOpen.current !== null) thumbs.current[lastOpen.current]?.focus();
      return;
    }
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

  if (!hasDesktop && !hasMobile) return null;
  const phone = device === 'mobile';
  const first = FIRST[device];
  const visible = all ? shots : shots.slice(0, first);
  const cur = open ? lb[open.i] : undefined;
  const show = (d: Device, i: number, key: string) => { lastOpen.current = key; setOpen({ d, i }); };

  const thumb = (s: ShotEntry, i: number, d: Device, scope: string, big = false) => {
    const [w, h] = size(s, d);
    const key = `${scope}-${d}-${i}`;
    return (
      <button type="button" ref={el => { thumbs.current[key] = el; }} onClick={() => show(d, i, key)} aria-label={t.open(title(s))}
        className="group block w-full text-left focus-visible:outline-none">
        <span className={`relative block overflow-hidden border border-line bg-white shadow-card ring-brand-500 ring-offset-2 transition-shadow group-hover:shadow-lg group-focus-visible:ring-2 ${d === 'mobile' ? 'rounded-[1.4rem]' : big ? 'rounded-3xl' : 'rounded-2xl'}`}>
          <img src={src(s, d)} alt="" width={w} height={h} loading="lazy" decoding="async" className="block h-auto w-full" />
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-brand-700 opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true"><Expand className="h-4 w-4" /></span>
        </span>
        <span className={`block font-semibold text-ink group-hover:text-brand-700 ${big ? 'mt-4 text-[18px]' : 'mt-3 text-[15px]'}`}>{title(s)}</span>
        {big && caption(s) && <span className="mt-1 block max-w-xl text-[14.5px] leading-relaxed text-ink-muted">{caption(s)}</span>}
      </button>
    );
  };

  const compact = lists[compactDevice].slice(0, 8);
  return (
    <Section tone={tone} labelledBy={`h-${id}`} size="md" id={id} className={`scroll-mt-[124px] ${tightPy}`}>
      <BandHead id={`h-${id}`} eyebrow={t.shotsEyebrow} title={t.shotsTitle} lead={t.shotsLead}
        aside={hasDesktop && hasMobile ? (
          <div role="group" aria-label={t.viewLabel} className="mt-6 hidden rounded-full border border-line bg-white p-1 sm:inline-flex">
            {([['desktop', t.desktop, Monitor], ['mobile', t.phone, Smartphone]] as const).map(([d, l, I]) => (
              <button key={d} type="button" aria-pressed={device === d} onClick={() => { setDevice(d); setAll(false); }}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors ${device === d ? 'bg-brand-600 text-white' : 'text-ink-muted hover:text-brand-700'}`}>
                <I className="h-4 w-4" aria-hidden="true" />{l}
              </button>
            ))}
          </div>
        ) : undefined} />

      {/* sm+: featured layout */}
      <ul id={`${id}-list`} className={`mt-12 grid gap-x-6 gap-y-8 max-sm:hidden lg:mt-14 ${phone ? 'grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 lg:grid-cols-3'}`}>
        {visible.map((s, i) => (
          <li key={`${s.feature}-${s.order}-${device}`} className={!phone && i === 0 ? 'col-span-2 lg:row-span-2' : ''}>
            {thumb(s, i, device, 'g', !phone && i === 0)}
          </li>
        ))}
      </ul>
      {shots.length > first && (
        <div className="mt-10 hidden justify-center sm:flex">
          <button type="button" aria-expanded={all} aria-controls={`${id}-list`} onClick={() => setAll(a => !a)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-200 bg-white px-5 text-[14.5px] font-semibold text-brand-700 transition-colors hover:border-brand-400">
            {all ? t.fewer : t.showAll(shots.length)}<ChevronDown className={`h-4 w-4 transition-transform ${all ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Phones: one swipe row */}
      <Swipe label={t.shotsTitle} count={compact.length} className="mt-8 sm:hidden">
        <ul className={swipeList}>
          {compact.map((s, i) => (
            <li key={`${s.feature}-${s.order}-c`} className={`${swipeSnap} ${compactDevice === 'mobile' ? 'w-[min(56vw,210px)]' : 'w-[min(84vw,340px)]'}`}>
              {thumb(s, i, compactDevice, 'c')}
            </li>
          ))}
        </ul>
      </Swipe>

      <ShotNote map={[...lists.desktop, ...lists.mobile].some(x => (x.mobile ?? x.desktop ?? '').includes('/gps-checkin/'))} className="mt-10 max-sm:mt-6" />
      {children}

      {cur && open && (
        <div role="dialog" aria-modal="true" aria-label={title(cur)} className="fixed inset-0 z-[80] flex flex-col bg-navy-900/95 p-4 text-white sm:p-8" onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 truncate text-[15px] font-semibold">{title(cur)}<span className="ml-3 font-normal text-white/70">{t.of(open.i + 1, lb.length)}</span></p>
            <button ref={closeBtn} type="button" onClick={close} aria-label={t.close} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><X className="h-5 w-5" aria-hidden="true" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={e => { if (e.target === e.currentTarget) close(); }}>
            <img src={src(cur, open.d)} alt={caption(cur) || title(cur)} className={`max-h-full max-w-full rounded-xl object-contain shadow-2xl ${open.d === 'mobile' ? 'sm:max-w-[420px]' : ''}`} />
          </div>
          {lb.length > 1 && (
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
