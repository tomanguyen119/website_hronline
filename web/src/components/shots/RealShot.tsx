import type { CSSProperties, ReactNode } from 'react';
import { useLocale } from '../../i18n/context';
import { shotsManifest, type ShotEntry } from '../../content/shots-manifest';

/**
 * Real HROnline screens (content/shots-manifest.ts) in calm, consistent frames: a thin browser window, a slim phone,
 * and the "duo" (desktop with the phone overlapping its lower corner) used by the home, module and industry heroes.
 *
 * A shot is referenced by its path under /images/shots without the device suffix, e.g. 'payroll/reports/01-tong-quan'.
 * Width and height come from the manifest (no layout shift), alt text from the manifest title. Images are never shown
 * larger than their natural size (desktop 1600×1000, phone 780×1688). All data on the screens is sample data.
 */
export type ShotKey = string;
type Device = 'desktop' | 'mobile';
/**
 * Optional zoom into part of a shot, as fractions of the full image: x/y = top-left corner, w/h = size of the region.
 * The region fills the frame width; use it to cut away menus and blank areas so the interesting part stays legible.
 */
export interface Zoom { x: number; y: number; w: number; h: number }
export interface DuoSpec { desktop: ShotKey; mobile?: ShotKey; /** zoom into the desktop shot (md+ duo only) */ zoom?: Zoom }

const BASE = '/images/shots/';
const byPath = new Map<string, ShotEntry>();
for (const s of shotsManifest) {
  if (s.status !== 'ready') continue;
  if (s.desktop) byPath.set(s.desktop, s);
  if (s.mobile) byPath.set(s.mobile, s);
}
const pathOf = (k: ShotKey, d: Device) => `${BASE}${k}-${d}.webp`;
export function findShot(k: ShotKey, d: Device): { src: string; w: number; h: number; entry: ShotEntry } | undefined {
  const src = pathOf(k, d);
  const entry = byPath.get(src);
  if (!entry) return undefined;
  const [w, h] = (d === 'desktop' ? entry.desktopSize : entry.mobileSize) ?? (d === 'desktop' ? [1600, 1000] : [780, 1688]);
  return { src, w, h, entry };
}

/** GPS check-in screens show an OpenStreetMap tile: those need the map attribution next to them. */
export const hasMap = (k?: ShotKey) => !!k && k.startsWith('attendance/gps-checkin/');

const T = {
  vi: { note: 'Ảnh chụp hệ thống · dữ liệu mẫu', map: 'Bản đồ © OpenStreetMap contributors', group: (a: string) => `Ảnh chụp màn hình HROnline: ${a}` },
  en: { note: 'Real screen · sample data', map: 'Map © OpenStreetMap contributors', group: (a: string) => `HROnline screenshots: ${a}` },
};
export const useShotT = () => {
  const { locale } = useLocale();
  const en = locale === 'en';
  return { t: en ? T.en : T.vi, title: (e: ShotEntry) => (en ? e.title_en : e.title_vi) };
};

/** Layered soft shadow shared by every frame (hairline, contact shadow, long ambient shadow). */
export const shadowLight = 'shadow-[0_0_0_1px_rgba(11,37,69,.07),0_1px_2px_rgba(11,37,69,.06),0_12px_24px_-12px_rgba(11,37,69,.18),0_40px_80px_-36px_rgba(11,37,69,.34)]';
export const shadowDark = 'shadow-[0_0_0_1px_rgba(255,255,255,.10),0_1px_2px_rgba(3,14,32,.30),0_16px_32px_-14px_rgba(3,14,32,.55),0_48px_96px_-40px_rgba(3,14,32,.75)]';

export function Img({ src, w, h, alt, priority, crop, position = 'top', zoom, className = '' }: {
  src: string; w: number; h: number; alt: string; priority?: boolean; crop?: string; position?: string; zoom?: Zoom; className?: string;
}) {
  const common = { src, width: w, height: h, alt, decoding: 'async' as const, loading: (priority ? 'eager' : 'lazy') as 'eager' | 'lazy', ...(priority ? { fetchpriority: 'high' } : {}) };
  if (zoom) {
    // The frame keeps the region's aspect ratio; the image is scaled up and shifted so only the region shows.
    const ratio = (zoom.w * w) / (zoom.h * h);
    return (
      <div className={`relative w-full overflow-hidden bg-white ${className}`} style={{ aspectRatio: String(ratio) }}>
        <img {...common} className="absolute block h-auto max-w-none"
          style={{ width: `${100 / zoom.w}%`, left: `${(-zoom.x / zoom.w) * 100}%`, top: `${(-zoom.y / zoom.h) * 100}%` }} />
      </div>
    );
  }
  const style: CSSProperties | undefined = crop ? { aspectRatio: crop, objectPosition: position } : undefined;
  return <img {...common} style={style} className={`block h-auto w-full bg-white ${crop ? 'object-cover' : ''} ${className}`} />;
}

/** Thin browser window: light chrome bar with three quiet dots, rounded 15px, hairline ring, layered shadow. */
export function BrowserShot({ shot, priority = false, crop, position, zoom, dark = false, decorative = false, className = '' }: {
  shot: ShotKey; priority?: boolean; crop?: string; position?: string; zoom?: Zoom; dark?: boolean; decorative?: boolean; className?: string;
}) {
  const { title } = useShotT();
  const s = findShot(shot, 'desktop');
  if (!s) return null;
  return (
    <div className={`overflow-hidden rounded-[15px] bg-white ${dark ? shadowDark : shadowLight} ${className}`}>
      <div className="flex h-[22px] items-center gap-[5px] border-b border-slate-200/80 bg-[#F6F8FB] px-3 sm:h-[26px]" aria-hidden="true">
        <span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF] ring-1 ring-inset ring-black/5" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF] ring-1 ring-inset ring-black/5" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF] ring-1 ring-inset ring-black/5" />
      </div>
      <Img src={s.src} w={s.w} h={s.h} alt={decorative ? '' : title(s.entry)} priority={priority} crop={crop} position={position} zoom={zoom} />
    </div>
  );
}

/** Slim phone: dark bezel ~6px, rounded 36px, same shadow language as the browser frame. */
export function PhoneShot({ shot, priority = false, crop, dark = false, decorative = false, fade = false, className = '' }: {
  shot: ShotKey; priority?: boolean; crop?: string; dark?: boolean; decorative?: boolean; fade?: boolean; className?: string;
}) {
  const { title } = useShotT();
  const s = findShot(shot, 'mobile');
  if (!s) return null;
  return (
    <div className={`rounded-[36px] bg-[#0E1B2E] p-[5px] ring-1 ring-inset ring-white/10 ${dark ? shadowDark : shadowLight} ${fade ? '[mask-image:linear-gradient(to_bottom,black_78%,transparent)]' : ''} ${className}`}>
      <div className="overflow-hidden rounded-[31px] bg-white">
        <Img src={s.src} w={s.w} h={s.h} alt={decorative ? '' : title(s.entry)} priority={priority} crop={crop} />
      </div>
    </div>
  );
}

/** Small discreet label under a composition: "Real screen · sample data" (+ map attribution when needed). */
export function ShotNote({ dark = false, map = false, className = '' }: { dark?: boolean; map?: boolean; className?: string }) {
  const { t } = useShotT();
  return (
    <p className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[12px] ${dark ? 'text-white/70' : 'text-ink-soft'} ${className}`}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium ring-1 ring-inset ${dark ? 'bg-white/[.06] ring-white/15' : 'bg-white/80 ring-line'}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-accent-300' : 'bg-accent-500'}`} aria-hidden="true" />{t.note}
      </span>
      {map && <span>{t.map}</span>}
    </p>
  );
}

/** Very subtle backdrop: a soft brand halo and a faint grid that fades out. Decorative only. */
function Halo({ dark }: { dark: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[8%] -inset-y-[10%] -z-10">
      <div className={`absolute inset-0 ${dark ? 'bg-[radial-gradient(closest-side,rgba(90,162,221,.30),transparent)]' : 'bg-[radial-gradient(closest-side,rgba(40,120,200,.16),rgba(0,169,157,.06)_55%,transparent)]'}`} />
      {!dark && <div className="absolute inset-[12%] bg-[linear-gradient(to_right,rgba(40,120,200,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(40,120,200,.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(closest-side,black,transparent)]" />}
    </div>
  );
}

/**
 * Desktop + phone composition. md and up: the browser window fills ~88% of the width and the phone (24%) overlaps its
 * lower-right corner, slightly raised. Below md: one framed image only (the phone, cropped to its upper part with a soft
 * fade, or the desktop when there is no phone shot), so the hero stays compact with no horizontal overflow.
 * At most two images load eagerly with `priority` (the compact image reuses one of the same URLs).
 */
export function ShotDuo({ spec, priority = false, dark = false, note = true, chips, className = '' }: {
  spec: DuoSpec; priority?: boolean; dark?: boolean; note?: boolean; chips?: ReactNode; className?: string;
}) {
  const { t, title } = useShotT();
  const d = findShot(spec.desktop, 'desktop');
  const m = spec.mobile ? findShot(spec.mobile, 'mobile') : undefined;
  if (!d) return null;
  const label = t.group([title(d.entry), m && title(m.entry)].filter(Boolean).join(', '));
  return (
    <figure className={className}>
      {/* Compact: one framed image */}
      <div className="relative isolate mx-auto md:hidden" role="img" aria-label={label}>
        <Halo dark={dark} />
        {m
          ? <PhoneShot shot={spec.mobile!} priority={priority} dark={dark} decorative crop="780 / 1180" fade className="mx-auto w-[min(64vw,236px)]" />
          : <BrowserShot shot={spec.desktop} priority={priority} dark={dark} decorative crop="16 / 11" />}
      </div>
      {/* md+: duo */}
      <div className="relative isolate mx-auto hidden w-full max-w-[680px] md:block" role="img" aria-label={label}>
        <Halo dark={dark} />
        <div className={`relative ${m ? 'pb-[9%] pr-[7%]' : ''}`}>
          <BrowserShot shot={spec.desktop} priority={priority} dark={dark} zoom={spec.zoom} decorative />
          {m && <PhoneShot shot={spec.mobile!} priority={priority} dark={dark} decorative className="absolute bottom-0 right-0 w-[24%] min-w-[124px]" />}
        </div>
        {chips}
      </div>
      {note && <figcaption><ShotNote dark={dark} map={hasMap(spec.mobile)} className="mt-6 md:mt-7" /></figcaption>}
    </figure>
  );
}

/** Two or three phones side by side (mobile app bands). The middle one sits slightly raised; outer ones hide below sm. */
export function PhoneRow({ shots, dark = false, note = true, priority = false, phoneClass = 'w-[min(62vw,230px)] sm:w-[210px] lg:w-[236px]', className = '' }: {
  shots: ShotKey[]; dark?: boolean; note?: boolean; priority?: boolean; phoneClass?: string; className?: string;
}) {
  const { t, title } = useShotT();
  const found = shots.map(k => ({ k, s: findShot(k, 'mobile') })).filter(x => x.s);
  if (!found.length) return null;
  const label = t.group(found.map(x => title(x.s!.entry)).join(', '));
  const mid = found.length === 3 ? 1 : 0;
  return (
    <figure className={className}>
      <div className="relative isolate flex items-start justify-center gap-5 sm:gap-7 lg:gap-9" role="img" aria-label={label}>
        <Halo dark={dark} />
        {found.map((x, i) => (
          <PhoneShot key={x.k} shot={x.k} dark={dark} decorative priority={priority && i === mid}
            className={`${phoneClass} shrink-0 ${i === mid ? (priority ? 'max-sm:h-[380px] max-sm:overflow-hidden max-sm:[mask-image:linear-gradient(to_bottom,black_78%,transparent)]' : '') : 'mt-10 max-sm:hidden'}`} />
        ))}
      </div>
      {note && <figcaption><ShotNote dark={dark} map={shots.some(hasMap)} className="mt-8" /></figcaption>}
    </figure>
  );
}

/** One framed shot (desktop or phone) with the note, e.g. for a hero aside that only needs a single screen. */
export function SingleShot({ shot, device = 'desktop', priority = false, dark = false, crop, zoom, className = '' }: {
  shot: ShotKey; device?: Device; priority?: boolean; dark?: boolean; crop?: string; zoom?: Zoom; className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative isolate mx-auto w-full max-w-[680px]">
        <Halo dark={dark} />
        {device === 'desktop'
          ? <BrowserShot shot={shot} priority={priority} dark={dark} crop={crop} zoom={zoom} />
          : <PhoneShot shot={shot} priority={priority} dark={dark} crop={crop} className="mx-auto w-[min(64vw,250px)]" />}
      </div>
      <figcaption><ShotNote dark={dark} map={hasMap(shot)} className="mt-6" /></figcaption>
    </figure>
  );
}
