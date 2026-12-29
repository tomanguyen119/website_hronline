import type { ReactNode } from 'react';
import { AlertTriangle, BarChart3, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import type { SolutionKey } from '../../i18n/routes';
import { SolutionIcon } from '../icons';
import { findShot, hasMap, Img, shadowDark, shadowLight, ShotNote, useShotT, type ShotKey, type Zoom } from './RealShot';

/**
 * Catalog-style compositions built in code from the real screenshots (content/shots-manifest.ts): laptop + phone,
 * browser + floating detail card (a zoomed region of a real screen), phone + detail card, three phones, stacked
 * dashboards, a drawn GPS map + phone, the profile "orbit" and the Excel-file pile. Crisp at any DPI, sample data only.
 *
 * Every child is positioned in % of one aspect-ratio box so the whole scene scales as a unit. Below `sm` the scenes that
 * would shrink too far switch to a compact version (one large phone or one zoomed screen + a callout chip).
 * Only the main image of a hero gets `priority` (eager + fetchpriority=high); the rest load lazily.
 */
type Txt = { vi: string; en: string };
type Icon = 'alert' | 'check' | 'pin' | 'chart' | 'clock' | 'spark';
export interface Callout { text: Txt | string; icon?: Icon; tone?: 'warn' | 'ok' | 'info' }
export interface Card { shot: ShotKey; device: 'desktop' | 'mobile'; zoom: Zoom; label?: Txt }
export type Comp =
  | { kind: 'laptop-phone'; desktop: ShotKey; mobile: ShotKey; zoom?: Zoom; callout?: Callout }
  | { kind: 'browser-phone'; desktop: ShotKey; mobile?: ShotKey; zoom?: Zoom; callout?: Callout }
  | { kind: 'browser-card'; desktop: ShotKey; zoom?: Zoom; card: Card; callout?: Callout }
  | { kind: 'phone-card'; mobile: ShotKey; card: Card; card2?: Card; callout?: Callout }
  | { kind: 'trio'; phones: [ShotKey, ShotKey, ShotKey]; callout?: Callout }
  | { kind: 'stack'; shots: [ShotKey, ShotKey, ShotKey]; zooms?: [Zoom?, Zoom?, Zoom?]; callout?: Callout }
  | { kind: 'pair'; back: ShotKey; front: ShotKey; backZoom?: Zoom; frontZoom?: Zoom; callout?: Callout }
  | { kind: 'gps'; mobile: ShotKey; callout?: Callout };

const useTxt = () => {
  const { locale } = useLocale();
  return (t: Txt | string) => (typeof t === 'string' ? t : locale === 'en' ? t.en : t.vi);
};

/** Keys of every real screen a composition shows (for the accessible label and the map attribution). */
function shotsOf(c: Comp): { k: ShotKey; d: 'desktop' | 'mobile' }[] {
  switch (c.kind) {
    case 'laptop-phone': return [{ k: c.desktop, d: 'desktop' }, { k: c.mobile, d: 'mobile' }];
    case 'browser-phone': return [{ k: c.desktop, d: 'desktop' }, ...(c.mobile ? [{ k: c.mobile, d: 'mobile' as const }] : [])];
    case 'browser-card': return [{ k: c.desktop, d: 'desktop' }];
    case 'phone-card': return [{ k: c.mobile, d: 'mobile' }];
    case 'trio': return c.phones.map(k => ({ k, d: 'mobile' as const }));
    case 'stack': return c.shots.map(k => ({ k, d: 'desktop' as const }));
    case 'pair': return [{ k: c.back, d: 'desktop' }, { k: c.front, d: 'desktop' }];
    case 'gps': return [{ k: c.mobile, d: 'mobile' }];
  }
}

/* ── Frames ─────────────────────────────────────────────────────────────────── */

/** Browser window with a quiet chrome bar; `zoom` shows only a region of the screen. */
function Browser({ shot, zoom, priority, dark, className = '' }: { shot: ShotKey; zoom?: Zoom; priority?: boolean; dark?: boolean; className?: string }) {
  const s = findShot(shot, 'desktop');
  if (!s) return null;
  return (
    <div className={`overflow-hidden rounded-[10px] bg-white sm:rounded-[12px] ${dark ? shadowDark : shadowLight} ${className}`}>
      <div className="flex h-[12px] items-center gap-[3px] border-b border-slate-200/80 bg-[#F6F8FB] px-2 sm:h-[18px] sm:gap-[4px] sm:px-2.5" aria-hidden="true">
        <span className="h-[5px] w-[5px] rounded-full bg-[#FF5F57]/70 sm:h-[6px] sm:w-[6px]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#FEBC2E]/70 sm:h-[6px] sm:w-[6px]" />
        <span className="h-[5px] w-[5px] rounded-full bg-[#28C840]/70 sm:h-[6px] sm:w-[6px]" />
      </div>
      <Img src={s.src} w={s.w} h={s.h} alt="" priority={priority} zoom={zoom} />
    </div>
  );
}

/** Slim phone; radii are % of the frame so it looks right at any size. `crop` = CSS aspect ratio of the visible screen. */
function Phone({ shot, priority, dark, crop, className = '' }: { shot: ShotKey; priority?: boolean; dark?: boolean; crop?: string; className?: string }) {
  const s = findShot(shot, 'mobile');
  if (!s) return null;
  return (
    <div className={`rounded-[15%/7%] bg-[#0E1B2E] p-[2.6%] ring-1 ring-inset ring-white/10 ${dark ? shadowDark : shadowLight} ${className}`}>
      <div className="relative overflow-hidden rounded-[12.5%/5.8%] bg-white">
        <Img src={s.src} w={s.w} h={s.h} alt="" priority={priority} crop={crop} />
      </div>
    </div>
  );
}

/** Laptop: dark bezel around the screen and a light base with a notch. */
function Laptop({ shot, zoom, priority, dark, className = '' }: { shot: ShotKey; zoom?: Zoom; priority?: boolean; dark?: boolean; className?: string }) {
  const s = findShot(shot, 'desktop');
  if (!s) return null;
  return (
    <div className={className}>
      <div className={`mx-[6%] rounded-t-[3.2%/5%] bg-[#0E1B2E] p-[1.6%] pb-[2.2%] ring-1 ring-inset ring-white/10 ${dark ? shadowDark : shadowLight}`}>
        <div className="overflow-hidden rounded-[3px] bg-white"><Img src={s.src} w={s.w} h={s.h} alt="" priority={priority} zoom={zoom} /></div>
      </div>
      <div aria-hidden="true" className="relative h-[clamp(7px,2.1vw,16px)] rounded-b-[40%/100%] bg-[linear-gradient(180deg,#E9EEF4_0%,#C9D3DF_100%)] shadow-[0_18px_30px_-16px_rgba(11,37,69,.45)]">
        <span className="absolute left-1/2 top-0 h-[38%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[#B9C4D2]" />
      </div>
    </div>
  );
}

/** Floating white card that shows a zoomed region of a real screen (desktop or phone). */
function DetailCard({ card, dark, className = '' }: { card: Card; dark?: boolean; className?: string }) {
  const tx = useTxt();
  const s = findShot(card.shot, card.device);
  if (!s) return null;
  return (
    <div className={`overflow-hidden rounded-[12px] bg-white ring-1 ring-black/5 shadow-[0_2px_4px_rgba(11,37,69,.06),0_24px_48px_-18px_rgba(11,37,69,.40)] sm:rounded-[16px] ${dark ? 'ring-white/20' : ''} ${className}`}>
      {card.label && <p className="border-b border-line bg-[#F7FAFD] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-brand-700 sm:px-4 sm:py-2 sm:text-[11.5px]">{tx(card.label)}</p>}
      <Img src={s.src} w={s.w} h={s.h} alt="" zoom={card.zoom} />
    </div>
  );
}

const icons = { alert: AlertTriangle, check: CheckCircle2, pin: MapPin, chart: BarChart3, clock: Clock, spark: Sparkles };
const tones = { warn: 'bg-amber-100 text-amber-700', ok: 'bg-mint text-accent-700', info: 'bg-brand-100 text-brand-700' };

/** Small white pill that names what the scene shows (HTML text, always legible). */
function Chip({ c, className = '' }: { c: Callout; className?: string }) {
  const tx = useTxt();
  const I = icons[c.icon ?? 'check'];
  return (
    <p aria-hidden="true" className={`inline-flex w-max items-center gap-2 whitespace-nowrap rounded-full bg-white/95 py-1 pl-1 pr-3 text-[11.5px] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(3,14,32,.45)] ring-1 ring-black/5 sm:py-1.5 sm:pl-1.5 sm:pr-3.5 sm:text-[12.5px] ${className}`}>
      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full sm:h-6 sm:w-6 ${tones[c.tone ?? 'ok']}`}><I className="h-3 w-3 sm:h-3.5 sm:w-3.5" /></span>
      <span>{tx(c.text)}</span>
    </p>
  );
}

/* ── Stage: the soft blue gradient behind every scene (grid + thin waves) ──────── */
export function StageBg({ dark = false, boxed = false }: { dark?: boolean; boxed?: boolean }) {
  const line = dark ? 'rgba(255,255,255,.10)' : 'rgba(40,120,200,.16)';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute -z-10 ${boxed ? 'inset-0' : '-inset-x-[8%] -inset-y-[10%]'}`}>
      {boxed && <div className={`absolute inset-0 ${dark ? 'bg-white/[.04]' : 'bg-[linear-gradient(140deg,#F4F9FE_0%,#E6F2FC_52%,#E2F5F2_100%)]'}`} />}
      <div className={`absolute inset-0 ${dark ? 'bg-[radial-gradient(closest-side,rgba(90,162,221,.30),transparent)]' : 'bg-[radial-gradient(closest-side,rgba(40,120,200,.16),rgba(0,169,157,.06)_55%,transparent)]'}`} />
      {!dark && <div className="absolute inset-[6%] bg-[linear-gradient(to_right,rgba(40,120,200,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(40,120,200,.07)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(closest-side,black,transparent)]" />}
      <svg viewBox="0 0 800 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[4%] h-[34%] w-full" focusable="false">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <path key={i} d={`M0 ${120 + i * 9}C160 ${70 + i * 8} 300 ${170 + i * 5} 460 ${120 + i * 7}S700 ${60 + i * 9} 800 ${90 + i * 8}`} fill="none" stroke={line} strokeWidth="1.2" />
        ))}
      </svg>
    </div>
  );
}

/* ── Drawn map for the GPS scene (no map tiles: streets, blocks, river, check-in radius) ── */
function DrawnMap({ label }: { label: string }) {
  // A quiet city grid: main avenues, side streets, blocks, a park and a river bend. Generated once, deterministic.
  const cols = [0, 46, 96, 150, 196, 246, 300], rows = [0, 40, 92, 138, 186, 236, 284, 340];
  const blocks: [number, number, number, number][] = [];
  for (let i = 0; i < cols.length - 1; i++) for (let j = 0; j < rows.length - 1; j++) blocks.push([cols[i] + 6, rows[j] + 6, cols[i + 1] - cols[i] - 12, rows[j + 1] - rows[j] - 12]);
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-[#F3F6FA] ring-1 ring-black/5 shadow-[0_2px_4px_rgba(11,37,69,.05),0_24px_48px_-24px_rgba(11,37,69,.35)] sm:rounded-[22px]">
      <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
        <rect width="400" height="340" fill="#F3F6FA" />
        {blocks.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill={i === 9 || i === 10 ? '#DDF1E4' : i % 5 === 2 ? '#E6EBF2' : '#EBEFF5'} />)}
        <path d="M318 0C300 60 336 110 326 176S352 290 344 340H400V0Z" fill="#D6E8F7" />
        <path d="M318 0C300 60 336 110 326 176S352 290 344 340" fill="none" stroke="#C3DBF1" strokeWidth="2" />
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
          {cols.slice(1, -1).map(x => <path key={x} d={`M${x} 0V340`} strokeWidth="5" />)}
          {rows.slice(1, -1).map(y => <path key={y} d={`M0 ${y}H320`} strokeWidth="5" />)}
          <path d="M0 138H320M150 0V340" strokeWidth="10" />
          <path d="M-10 318L300 26" strokeWidth="11" />
        </g>
        <path d="M-10 318L300 26" fill="none" stroke="#F6D88A" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 138H320M150 0V340" fill="none" stroke="#E7ECF3" strokeWidth="1" />
        {[[70, 64, '#F59E0B'], [228, 60, '#2878C8'], [88, 210, '#00A99D'], [272, 260, '#E1477E'], [222, 206, '#2878C8']].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={c as string} stroke="#fff" strokeWidth="2" />)}
      </svg>
      <span aria-hidden="true" className="absolute left-[46%] top-[47%] h-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-brand-500/60 bg-brand-500/[.10] [aspect-ratio:1]" />
      <span aria-hidden="true" className="absolute left-[46%] top-[47%] h-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/[.10] [aspect-ratio:1]" />
      <span aria-hidden="true" className="absolute left-[46%] top-[47%] flex -translate-x-1/2 -translate-y-full flex-col items-center text-brand-600">
        <MapPin className="h-[clamp(28px,5vw,46px)] w-[clamp(28px,5vw,46px)] fill-brand-600 text-white drop-shadow-[0_6px_10px_rgba(11,37,69,.35)]" strokeWidth={1.6} />
      </span>
      <p aria-hidden="true" className="absolute bottom-[6%] left-[5%] whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100 sm:text-[12.5px]">{label}</p>
    </div>
  );
}

/* ── The composition ─────────────────────────────────────────────────────────── */
const T = { area: { vi: 'Phạm vi được chấm công', en: 'Allowed check-in area' } };

/** Absolute child positioned in % of the scene box. */
const At = ({ s, children, className = '' }: { s: string; children: ReactNode; className?: string }) => <div className={`absolute ${s} ${className}`}>{children}</div>;

function Scene({ c, priority, dark }: { c: Comp; priority?: boolean; dark?: boolean }) {
  const tx = useTxt();
  const chip = (cls: string) => c.callout ? <At s={cls} className="z-20"><Chip c={c.callout} /></At> : null;
  switch (c.kind) {
    case 'laptop-phone':
      return (
        <div className="relative aspect-[1.32]">
          <At s="left-0 top-[4%] w-[86%]"><Laptop shot={c.desktop} zoom={c.zoom} priority={priority} dark={dark} /></At>
          <At s="bottom-0 right-[1%] w-[24%]"><Phone shot={c.mobile} dark={dark} /></At>
          {chip('left-[2%] bottom-[8%]')}
        </div>
      );
    case 'browser-phone':
      return (
        <div className={`relative ${c.mobile ? 'aspect-[1.38]' : 'aspect-[1.55]'}`}>
          <At s={`left-0 top-0 ${c.mobile ? 'w-[86%]' : 'w-full'}`}><Browser shot={c.desktop} zoom={c.zoom} priority={priority} dark={dark} /></At>
          {c.mobile && <At s="bottom-0 right-0 w-[25%]"><Phone shot={c.mobile} dark={dark} /></At>}
          {chip('left-[3%] bottom-[3%]')}
        </div>
      );
    case 'browser-card':
      return (
        <div className="relative aspect-[1.36]">
          <At s="left-0 top-0 w-[84%]"><Browser shot={c.desktop} zoom={c.zoom} priority={priority} dark={dark} /></At>
          <At s="bottom-0 right-0 w-[50%]"><DetailCard card={c.card} dark={dark} /></At>
          {chip('left-[3%] bottom-[4%]')}
        </div>
      );
    case 'phone-card':
      return (
        <div className="relative aspect-[1.16]">
          <At s="left-[8%] top-0 w-[38%]"><Phone shot={c.mobile} priority={priority} dark={dark} crop="780 / 1500" /></At>
          <At s={`right-0 w-[52%] ${c.card2 ? 'top-[8%]' : 'top-[20%]'}`}><DetailCard card={c.card} dark={dark} /></At>
          {c.card2 && <At s="bottom-[6%] right-[4%] w-[46%]"><DetailCard card={c.card2} dark={dark} /></At>}
          {chip('left-0 bottom-[2%]')}
        </div>
      );
    case 'trio':
      return (
        <div className="relative aspect-[1.3]">
          <At s="left-[5%] top-[11%] w-[27%]"><Phone shot={c.phones[0]} dark={dark} crop="780 / 1500" /></At>
          <At s="right-[5%] top-[11%] w-[27%]"><Phone shot={c.phones[2]} dark={dark} crop="780 / 1500" /></At>
          <At s="left-1/2 top-0 z-10 w-[31%] -translate-x-1/2"><Phone shot={c.phones[1]} priority={priority} dark={dark} crop="780 / 1500" /></At>
          {chip('left-1/2 -translate-x-1/2 bottom-[1%]')}
        </div>
      );
    case 'stack':
      return (
        <div className="relative aspect-[1.4]">
          <At s="left-0 top-0 w-[60%]"><Browser shot={c.shots[0]} zoom={c.zooms?.[0]} dark={dark} /></At>
          <At s="right-0 top-[5%] w-[56%]"><Browser shot={c.shots[1]} zoom={c.zooms?.[1]} dark={dark} /></At>
          <At s="bottom-0 left-[17%] z-10 w-[66%]"><Browser shot={c.shots[2]} zoom={c.zooms?.[2]} priority={priority} dark={dark} /></At>
          {chip('right-[2%] bottom-[6%]')}
        </div>
      );
    case 'pair':
      return (
        <div className="relative aspect-[1.36]">
          <At s="left-0 top-0 w-[76%]"><Browser shot={c.back} zoom={c.backZoom} priority={priority} dark={dark} /></At>
          <At s="bottom-0 right-0 z-10 w-[64%]"><Browser shot={c.front} zoom={c.frontZoom} dark={dark} /></At>
          {chip('left-[3%] bottom-[4%]')}
        </div>
      );
    case 'gps':
      return (
        <div className="relative aspect-[1.2]">
          <At s="left-0 top-[9%] h-[78%] w-[74%]"><DrawnMap label={tx(T.area)} /></At>
          <At s="right-[2%] top-0 z-10 w-[37%]"><Phone shot={c.mobile} priority={priority} dark={dark} crop="780 / 1560" /></At>
          {chip('left-[3%] top-[2%]')}
        </div>
      );
  }
}

/** Below `sm`: one large, legible element (+ a detail card or chip) instead of a tiny full scene. */
function Compact({ c, priority, dark }: { c: Comp; priority?: boolean; dark?: boolean }) {
  const tx = useTxt();
  const phone = (k: ShotKey) => <Phone shot={k} priority={priority} dark={dark} crop="780 / 1180" className="mx-auto w-[min(60vw,236px)] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]" />;
  const chip = c.callout ? <div className="relative z-10 -mt-6 flex justify-center"><Chip c={c.callout} /></div> : null;
  switch (c.kind) {
    case 'laptop-phone': return <>{phone(c.mobile)}{chip}</>;
    case 'trio': return <>{phone(c.phones[1])}{chip}</>;
    case 'gps':
      return (
        <div className="relative mx-auto aspect-[1.05] max-w-[360px]">
          <At s="left-0 top-[12%] h-[74%] w-[70%]"><DrawnMap label={tx(T.area)} /></At>
          <At s="right-0 top-0 z-10 w-[46%]"><Phone shot={c.mobile} priority={priority} dark={dark} crop="780 / 1500" /></At>
        </div>
      );
    case 'browser-phone': return c.mobile ? <>{phone(c.mobile)}{chip}</> : <><Browser shot={c.desktop} zoom={c.zoom} priority={priority} dark={dark} />{chip}</>;
    case 'stack': return <><Browser shot={c.shots[2]} zoom={c.zooms?.[2]} priority={priority} dark={dark} />{chip}</>;
    case 'pair': return <><Browser shot={c.front} zoom={c.frontZoom} priority={priority} dark={dark} />{chip}</>;
    case 'browser-card':
      return (
        <div className="relative pb-[30%]">
          <Browser shot={c.desktop} zoom={c.zoom} priority={priority} dark={dark} />
          <At s="bottom-0 right-0 w-[72%]"><DetailCard card={c.card} dark={dark} /></At>
        </div>
      );
    case 'phone-card':
      return (
        <div className="relative mx-auto aspect-[1.05] max-w-[380px]">
          <At s="left-[2%] top-0 w-[48%]"><Phone shot={c.mobile} priority={priority} dark={dark} crop="780 / 1500" /></At>
          <At s="right-0 top-[24%] w-[60%]"><DetailCard card={c.card} dark={dark} /></At>
        </div>
      );
  }
}

/**
 * A composition with its stage and the "real screen · sample data" note (+ map credit for GPS screens).
 * `boxed`: draw the gradient stage as a rounded panel (in-page sections); otherwise a soft halo (heroes).
 */
export function Composition({ comp, priority = false, dark = false, boxed = false, note = true, className = '' }: {
  comp: Comp; priority?: boolean; dark?: boolean; boxed?: boolean; note?: boolean; className?: string;
}) {
  const { t, title } = useShotT();
  const found = shotsOf(comp).map(x => findShot(x.k, x.d)).filter(Boolean);
  const label = t.group(found.map(s => title(s!.entry)).filter((v, i, a) => a.indexOf(v) === i).join(', '));
  const map = shotsOf(comp).some(x => hasMap(x.k));
  return (
    <figure className={className}>
      <div className={`relative isolate ${boxed ? 'overflow-hidden rounded-[24px] p-5 ring-1 ring-inset sm:rounded-[28px] sm:p-8 lg:p-10 ' + (dark ? 'ring-white/10' : 'ring-brand-100/80') : ''}`}>
        <StageBg dark={dark} boxed={boxed} />
        <div className="sm:hidden" role="img" aria-label={label}><Compact c={comp} priority={priority} dark={dark} /></div>
        <div className="max-sm:hidden" role="img" aria-label={label}><Scene c={comp} priority={priority} dark={dark} /></div>
      </div>
      {note && <figcaption><ShotNote dark={dark} map={map} className={boxed ? 'mt-4' : 'mt-6 md:mt-7'} /></figcaption>}
    </figure>
  );
}

/* ── Pure-HTML scenes (no screenshots) ─────────────────────────────────────── */

/** The Excel pile: file-name chips, slightly tilted, as on the catalog's "payroll night" page. */
export function FileChips({ files, dark = false, className = '' }: { files: string[]; dark?: boolean; className?: string }) {
  const tilt = ['-rotate-[3deg] translate-x-[2%]', 'rotate-[2deg] translate-x-[10%]', '-rotate-[1.5deg] translate-x-[1%]', 'rotate-[3deg] translate-x-[12%]', '-rotate-[2deg] translate-x-[3%]', 'rotate-[1deg] translate-x-[11%]'];
  return (
    <div aria-hidden="true" className={`relative isolate [overflow-x:clip] ${className}`}>
      <StageBg dark={dark} />
      <ul className="mx-auto grid max-w-[460px] gap-3 py-4 sm:gap-4">
        {files.map((f, i) => {
          const img = /\.(jpe?g|png)$/i.test(f);
          return (
            <li key={f} className={`flex w-[84%] items-center gap-3 rounded-[14px] bg-white px-4 py-3 shadow-[0_2px_4px_rgba(11,37,69,.06),0_18px_36px_-18px_rgba(11,37,69,.45)] ring-1 ring-black/5 sm:px-5 sm:py-3.5 ${tilt[i % tilt.length]}`}>
              <span className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold text-white sm:text-[11.5px] ${img ? 'bg-[#E07A2E]' : 'bg-[#1D8A4E]'}`}>{img ? 'JPG' : 'XLS'}</span>
              <span className="min-w-0 truncate font-mono text-[13px] font-medium text-ink sm:text-[14.5px]">{f}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** One profile feeds every module: a central profile card with module icons on a dashed orbit (drawn, no photo). */
export function ProfileOrbit({ items, center, sub, className = '' }: { items: { k: SolutionKey; label: string }[]; center: string; sub?: string; className?: string }) {
  const n = items.length;
  return (
    <div aria-hidden="true" className={`relative isolate mx-auto aspect-square w-full max-w-[520px] ${className}`}>
      <StageBg />
      <div className="absolute inset-[10%] rounded-full border-2 border-dashed border-accent-500/50" />
      <div className="absolute inset-[31%] flex flex-col items-center justify-center rounded-[22px] bg-white text-center shadow-[0_2px_4px_rgba(11,37,69,.06),0_28px_56px_-24px_rgba(11,37,69,.45)] ring-1 ring-black/5">
        <span className="flex h-[30%] w-auto items-center justify-center rounded-full bg-brand-gradient-vivid text-white ring-4 ring-brand-100 [aspect-ratio:1]"><SolutionIcon k="core-hr" className="h-[45%] w-[45%]" /></span>
        <span className="mt-[7%] px-2 text-[clamp(12px,2.6vw,17px)] font-bold leading-tight text-ink">{center}</span>
        {sub && <span className="mt-1 px-3 text-[clamp(10.5px,2vw,13px)] leading-snug text-ink-muted">{sub}</span>}
      </div>
      {items.map((it, i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2;
        const x = 50 + 40 * Math.cos(a), y = 50 + 40 * Math.sin(a);
        return (
          <div key={it.k + i} className="absolute flex w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1" style={{ left: `${x}%`, top: `${y}%` }}>
            <span className="flex h-[clamp(34px,8vw,52px)] w-[clamp(34px,8vw,52px)] items-center justify-center rounded-full bg-[linear-gradient(135deg,#2878C8,#00A99D)] text-white shadow-[0_10px_20px_-10px_rgba(11,37,69,.6)] ring-4 ring-white"><SolutionIcon k={it.k} className="h-[45%] w-[45%]" /></span>
            <span className="rounded-md bg-white/85 px-1.5 text-center text-[clamp(10px,1.9vw,12.5px)] font-semibold leading-tight text-ink">{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}
