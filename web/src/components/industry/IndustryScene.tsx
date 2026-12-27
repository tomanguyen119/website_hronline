/**
 * One parametrised, code-built hero scene for all industry pages (data in ./data.ts). Not a screenshot: sample data only.
 * Sized in `em`; `.scene` sets 1em = container width / 40 (index.css), so the scene scales with its column down to 320 px.
 * The scene is one role="img" with a label; a visible caption says "Minh hoạ · dữ liệu mẫu".
 */
import type { ReactNode } from 'react';
import { AlertTriangle, BarChart3, Bell, Camera, Check, ChevronRight, Clock4, FileText, Home, LayoutGrid, MapPin, Search, ShieldCheck, Users, Wallet } from 'lucide-react';
import type { IndustryKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { MobileScene, type MRow } from '../product/scenes/mobileKit';
import { industryView, weekDays, type Accent, type FloatIcon, type SceneFloat, type SceneSpec, type T, type Tone } from './data';

export const accentCls: Record<Accent, { soft: string; solid: string; text: string; tint: string; hex: string; ring: string }> = {
  brand: { soft: 'bg-brand-100 text-brand-800', solid: 'bg-brand-600', text: 'text-brand-700', tint: 'bg-brand-50', hex: '#2878C8', ring: 'ring-brand-200' },
  teal: { soft: 'bg-accent-50 text-accent-800', solid: 'bg-accent-600', text: 'text-accent-700', tint: 'bg-mint', hex: '#00968B', ring: 'ring-accent-200' },
  amber: { soft: 'bg-amber-100 text-amber-900', solid: 'bg-amber-500', text: 'text-amber-800', tint: 'bg-amber-50', hex: '#D97706', ring: 'ring-amber-200' },
  violet: { soft: 'bg-violet-100 text-violet-800', solid: 'bg-violet-600', text: 'text-violet-700', tint: 'bg-violet-50', hex: '#7C3AED', ring: 'ring-violet-200' },
  rose: { soft: 'bg-rose-100 text-rose-800', solid: 'bg-rose-500', text: 'text-rose-700', tint: 'bg-rose-50', hex: '#E11D48', ring: 'ring-rose-200' },
  emerald: { soft: 'bg-emerald-100 text-emerald-900', solid: 'bg-emerald-600', text: 'text-emerald-700', tint: 'bg-emerald-50', hex: '#059669', ring: 'ring-emerald-200' },
  sky: { soft: 'bg-sky-100 text-sky-900', solid: 'bg-sky-600', text: 'text-sky-700', tint: 'bg-sky-50', hex: '#0284C7', ring: 'ring-sky-200' },
};
type A = (typeof accentCls)[Accent];

const toneCls: Record<Tone, string> = {
  ok: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  wait: 'bg-amber-50 text-amber-800 ring-amber-200',
  warn: 'bg-rose-50 text-rose-800 ring-rose-200',
  info: 'bg-brand-50 text-brand-800 ring-brand-200',
};
const floatIcons: Record<FloatIcon, typeof Check> = { alert: AlertTriangle, check: Check, gps: MapPin, wallet: Wallet, clock: Clock4, shield: ShieldCheck, chart: BarChart3, doc: FileText, users: Users };
const shadow = 'shadow-[0_0.2em_0.5em_rgba(11,37,69,.06),0_1.6em_3em_-1.2em_rgba(11,37,69,.35)]';
const avTone = ['bg-brand-100 text-brand-800', 'bg-mint text-accent-800', 'bg-amber-100 text-amber-900', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800'];
const initials = (n: string) => n.split(' ').filter(Boolean).slice(-2).map(w => w[0]).join('').toUpperCase();
const Av = ({ n, i }: { n: string; i: number }) => <span className={`flex h-[1.7em] w-[1.7em] shrink-0 items-center justify-center rounded-full text-[0.58em] font-bold ${avTone[i % avTone.length]}`}>{initials(n)}</span>;
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-[0.6em] py-[0.12em] text-[0.56em] font-semibold ring-1 ring-inset ${toneCls[tone]}`}>{children}</span>;
const fmt = (n: number) => n.toLocaleString('vi-VN');

function Win({ crumb, title, children }: { crumb: string; title: string; children: ReactNode }) {
  const rail = [Home, Users, Clock4, Wallet, BarChart3];
  return (
    <div className={`absolute left-0 top-[4.4em] w-[31em] overflow-hidden rounded-[1.1em] border border-line bg-white text-ink ${shadow}`}>
      <div className="flex items-center gap-[0.4em] border-b border-line bg-canvas px-[0.9em] py-[0.6em]">
        {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-[0.55em] w-[0.55em] rounded-full ${c}`} />)}
        <span className="ml-[0.8em] flex items-center gap-[0.3em] text-[0.62em] text-ink-muted">HROnline<ChevronRight className="h-[1em] w-[1em]" />{crumb}</span>
        <span className="ml-auto flex items-center gap-[0.5em] text-ink-soft"><Search className="h-[0.85em] w-[0.85em]" /><Bell className="h-[0.85em] w-[0.85em]" /></span>
      </div>
      <div className="flex">
        <div className="flex w-[2.5em] shrink-0 flex-col items-center gap-[0.85em] border-r border-line py-[0.9em] text-ink-soft">
          {rail.map((I, i) => <I key={i} className={`h-[0.95em] w-[0.95em] ${i === 2 ? 'text-brand-600' : ''}`} />)}
        </div>
        <div className="min-w-0 flex-1 p-[0.95em]">
          <p className="truncate text-[0.9em] font-bold tracking-[-0.01em]">{title}</p>
          <div className="mt-[0.7em]">{children}</div>
        </div>
      </div>
    </div>
  );
}

const FIcon = ({ i }: { i: FloatIcon }) => { const I = floatIcons[i]; return <I />; };

function Float({ f, a, L, className }: { f: SceneFloat; a: A; L: (t: T) => string; className: string }) {
  const I = floatIcons[f.icon];
  return (
    <div className={`absolute rounded-[1em] border border-line bg-white p-[0.85em] text-ink ${shadow} ${className}`}>
      <div className="flex items-start gap-[0.6em]">
        <span className={`flex h-[2.1em] w-[2.1em] shrink-0 items-center justify-center rounded-[0.6em] ${a.soft}`}><I className="h-[1.05em] w-[1.05em]" /></span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[0.78em] font-semibold">{L(f.t)}</span>
          <span className="mt-[0.25em] block text-[0.64em] text-ink-muted">{L(f.s)}</span>
          {f.badge && <span className="mt-[0.45em] block"><Pill tone={f.tone ?? 'info'}>{L(f.badge)}</Pill></span>}
        </span>
      </div>
    </div>
  );
}

/* ── Scene bodies ─────────────────────────────────────────────────────────── */
function Board({ s, a, L }: { s: Extract<SceneSpec, { kind: 'board' }>; a: A; L: (t: T) => string }) {
  const codes = s.legend.map(l => l[0]);
  const cell = (c: string) => c === codes[0] ? a.soft : c === codes[1] ? 'bg-white text-ink ring-1 ring-inset ring-slate-300' : c === 'Đ' ? 'bg-navy text-white' : c === codes[3] ? 'bg-amber-100 text-amber-900' : codes.includes(c) ? 'bg-slate-200 text-ink' : 'bg-slate-50 text-ink-soft';
  return (
    <div>
      <div className="grid gap-[0.25em]" style={{ gridTemplateColumns: '7.4em repeat(7, minmax(0,1fr))' }}>
        <span />
        {weekDays.map(d => <span key={d[0]} className="text-center text-[0.56em] font-semibold text-ink-muted">{L(d)}</span>)}
        {s.rows.map(([t, cells]) => (
          <div key={t[0]} className="contents">
            <span className="truncate text-[0.6em] font-medium leading-[3.1em]">{L(t)}</span>
            {[...cells].map((c, i) => <span key={i} className={`flex h-[1.85em] items-center justify-center rounded-[0.35em] text-[0.58em] font-semibold ${cell(c)}`}>{c === '-' ? '·' : c}</span>)}
          </div>
        ))}
      </div>
      <div className="mt-[0.8em] flex flex-wrap gap-x-[0.9em] gap-y-[0.3em]">
        {s.legend.map(([c, t]) => <span key={c} className="flex items-center gap-[0.35em] text-[0.56em] text-ink-muted"><span className={`flex h-[1.5em] w-[1.5em] items-center justify-center rounded-[0.3em] text-[0.9em] font-bold ${cell(c)}`}>{c}</span>{L(t)}</span>)}
      </div>
    </div>
  );
}

function Line({ s, a, L }: { s: Extract<SceneSpec, { kind: 'line' }>; a: A; L: (t: T) => string }) {
  return (
    <div className="space-y-[0.55em]">
      {s.rows.map(r => {
        const pct = Math.min(100, Math.round((r.done / r.target) * 100));
        return (
          <div key={r.t[0]} className="rounded-[0.55em] border border-line px-[0.6em] py-[0.45em]">
            <div className="flex items-baseline justify-between gap-[0.6em] text-[0.62em]">
              <span className="truncate font-semibold">{L(r.t)}</span>
              <span className="shrink-0 tabular-nums text-ink-muted">{fmt(r.done)} / {fmt(r.target)} {L(s.unit)} · {r.rate} đ</span>
            </div>
            <div className="mt-[0.35em] h-[0.42em] overflow-hidden rounded-full bg-canvas"><span style={{ width: `${pct}%` }} className={`block h-full rounded-full ${a.solid}`} /></div>
          </div>
        );
      })}
    </div>
  );
}

function MapBody({ s, a, L }: { s: Extract<SceneSpec, { kind: 'map' }>; a: A; L: (t: T) => string }) {
  return (
    <div className="grid grid-cols-[12em_1fr] gap-[0.8em]">
      <div className="relative h-[13.4em] overflow-hidden rounded-[0.7em] bg-canvas ring-1 ring-inset ring-line">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 40 C 30 35, 50 55, 100 45" stroke="#C8E2F5" strokeWidth="5" fill="none" />
          <path d="M35 0 C 40 40, 30 70, 45 100" stroke="#DCE8F2" strokeWidth="3" fill="none" />
          <path d="M70 0 C 65 30, 80 60, 72 100" stroke="#DCE8F2" strokeWidth="2.5" fill="none" />
          <path d="M0 80 C 30 75, 60 88, 100 78" stroke="#E3F8F3" strokeWidth="6" fill="none" />
        </svg>
        {s.sites.map((p, i) => (
          <span key={i} style={{ left: `${p.x}%`, top: `${p.y}%` }} className="absolute -translate-x-1/2 -translate-y-full">
            <span className="relative flex flex-col items-center">
              <span className={`flex h-[1.7em] w-[1.7em] items-center justify-center rounded-full text-[0.6em] font-bold text-white ring-2 ring-white ${p.on < p.plan ? 'bg-rose-500' : a.solid}`}>{i + 1}</span>
              <span className={`h-[0.5em] w-[0.12em] ${p.on < p.plan ? 'bg-rose-500' : a.solid}`} />
            </span>
          </span>
        ))}
      </div>
      <ul className="space-y-[0.45em]">
        {s.sites.map((p, i) => (
          <li key={i} className="rounded-[0.55em] border border-line px-[0.55em] py-[0.4em]">
            <p className="flex items-center gap-[0.4em] text-[0.6em] font-semibold"><span className={`flex h-[1.5em] w-[1.5em] shrink-0 items-center justify-center rounded-full text-[0.9em] text-white ${p.on < p.plan ? 'bg-rose-500' : a.solid}`}>{i + 1}</span><span className="truncate">{L(p.t)}</span></p>
            <div className="mt-[0.3em] flex items-center gap-[0.5em]">
              <span className="h-[0.38em] flex-1 overflow-hidden rounded-full bg-canvas"><span style={{ width: `${(p.on / p.plan) * 100}%` }} className={`block h-full rounded-full ${p.on < p.plan ? 'bg-rose-500' : a.solid}`} /></span>
              <span className="text-[0.56em] tabular-nums text-ink-muted">{p.on}/{p.plan}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Route({ s, a, L }: { s: Extract<SceneSpec, { kind: 'route' }>; a: A; L: (t: T) => string }) {
  const pts = [[8, 70], [36, 30], [64, 62], [92, 26]];
  return (
    <div>
      <div className="relative h-[4.8em] overflow-hidden rounded-[0.7em] bg-canvas ring-1 ring-inset ring-line">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 55 C 25 50, 45 80, 100 60" stroke="#E3EEF7" strokeWidth="6" fill="none" />
          <polyline points={pts.map(p => p.join(',')).join(' ')} stroke={a.hex} strokeWidth="2.2" strokeDasharray="4 3" fill="none" />
        </svg>
        {pts.map(([x, y], i) => (
          <span key={i} style={{ left: `${x}%`, top: `${y}%` }} className={`absolute flex h-[1.5em] w-[1.5em] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.58em] font-bold ring-2 ring-white ${s.stops[i]?.ok ? `${a.solid} text-white` : 'bg-white text-ink-muted ring-line'}`}>{i + 1}</span>
        ))}
      </div>
      <ul className="mt-[0.5em] space-y-[0.32em]">
        {s.stops.map((st, i) => (
          <li key={i} className="flex items-center gap-[0.55em] rounded-[0.55em] border border-line px-[0.55em] py-[0.38em]">
            <span className={`flex h-[1.9em] w-[1.9em] shrink-0 items-center justify-center rounded-[0.45em] ${st.ok ? a.tint : 'bg-slate-50'} ${st.ok ? a.text : 'text-ink-soft'}`}>{st.ok ? <Camera className="h-[1em] w-[1em]" /> : <MapPin className="h-[1em] w-[1em]" />}</span>
            <span className="min-w-0 flex-1 truncate text-[0.6em] font-semibold">{L(st.t)}</span>
            <span className="text-[0.56em] tabular-nums text-ink-muted">{st.time}</span>
            {st.ok ? <Pill tone="ok">GPS + {L(['ảnh', 'photo'])}</Pill> : <Pill tone="wait">{L(['Chưa đến', 'Upcoming'])}</Pill>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hours({ s, a, L }: { s: Extract<SceneSpec, { kind: 'hours' }>; a: A; L: (t: T) => string }) {
  const span = s.to - s.from;
  const ticks = Array.from({ length: Math.floor(span / 3) + 1 }, (_, i) => s.from + i * 3);
  return (
    <div>
      <div className="grid grid-cols-[8.4em_1fr] gap-x-[0.5em]">
        <span />
        <div className="relative h-[1.1em]">{ticks.map(h => <span key={h} style={{ left: `${((h - s.from) / span) * 100}%` }} className="absolute -translate-x-1/2 text-[0.52em] tabular-nums text-ink-soft">{h}h</span>)}</div>
        {s.rows.map((r, j) => (
          <div key={r.who} className="contents">
            <span className="flex min-w-0 items-center gap-[0.4em] py-[0.32em]"><Av n={r.who} i={j} /><span className="min-w-0 leading-tight"><span className="block truncate text-[0.58em] font-semibold">{r.who}</span><span className="block truncate text-[0.5em] text-ink-muted">{L(r.role)}</span></span></span>
            <div className="relative my-[0.32em] rounded-[0.35em] bg-canvas">
              {ticks.map(h => <span key={h} style={{ left: `${((h - s.from) / span) * 100}%` }} className="absolute inset-y-0 w-px bg-line" />)}
              {r.bars.map(([f, t], i) => <span key={i} style={{ left: `${((f - s.from) / span) * 100}%`, width: `${((t - f) / span) * 100}%` }} className={`absolute inset-y-[0.2em] rounded-[0.3em] ${i ? 'bg-navy' : a.solid}`} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tree({ s, a, L }: { s: Extract<SceneSpec, { kind: 'tree' }>; a: A; L: (t: T) => string }) {
  return (
    <div className="pt-[0.3em]">
      <div className={`mx-auto flex w-[17em] items-center gap-[0.55em] rounded-[0.7em] px-[0.7em] py-[0.55em] ring-1 ring-inset ${a.tint} ${a.ring}`}>
        <span className={`flex h-[2em] w-[2em] shrink-0 items-center justify-center rounded-[0.5em] text-white ${a.solid}`}><LayoutGrid className="h-[1em] w-[1em]" /></span>
        <span className="text-[0.64em] font-semibold leading-snug">{L(s.root)}</span>
      </div>
      <svg viewBox="0 0 300 30" className="mx-auto block h-[2.2em] w-[90%]" preserveAspectRatio="none">
        <path d="M150 0 V12 M50 12 H250 M50 12 V30 M150 12 V30 M250 12 V30" stroke="#C8D6E5" strokeWidth="1.5" fill="none" />
      </svg>
      <div className="grid grid-cols-3 gap-[0.5em]">
        {s.nodes.map((n, i) => (
          <div key={i} className="rounded-[0.65em] border border-line p-[0.6em]">
            <p className="truncate text-[0.62em] font-semibold">{L(n.t)}</p>
            <p className="mt-[0.2em] truncate text-[0.54em] text-ink-muted">{L(n.sub)}</p>
            <p className="mt-[0.5em] flex items-baseline gap-[0.3em]"><span className="text-[1.05em] font-bold tabular-nums tracking-[-0.02em]">{n.n}</span><span className="text-[0.52em] text-ink-soft">{L(['người', 'people'])}</span></p>
            <div className="mt-[0.4em] flex gap-[0.2em]">{[0, 1, 2, 3].map(k => <span key={k} className={`h-[0.35em] flex-1 rounded-full ${k <= i ? a.solid : 'bg-canvas'}`} />)}</div>
          </div>
        ))}
      </div>
      <div className="mt-[0.7em] grid grid-cols-3 gap-[0.5em] text-[0.54em] text-ink-muted">
        {[L(['Hợp đồng', 'Contracts']), L(['Bảng lương', 'Payroll']), L(['BHXH · thuế', 'Insurance · tax'])].map(x => <span key={x} className="flex items-center gap-[0.35em]"><Check className={`h-[1.1em] w-[1.1em] ${a.text}`} />{x}</span>)}
      </div>
    </div>
  );
}

function Kpi({ s, a, L }: { s: Extract<SceneSpec, { kind: 'kpi' }>; a: A; L: (t: T) => string }) {
  return (
    <ul className="space-y-[0.45em]">
      {s.rows.map((r, j) => (
        <li key={r.who} className="flex items-center gap-[0.55em] rounded-[0.55em] border border-line px-[0.55em] py-[0.42em]">
          <Av n={r.who} i={j} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-[0.5em]"><span className="truncate text-[0.6em] font-semibold">{r.who}</span><span className="text-[0.56em] font-semibold tabular-nums">{r.v}%</span></span>
            <span className="block truncate text-[0.52em] text-ink-muted">{L(r.t)}</span>
            <span className="mt-[0.3em] block h-[0.36em] overflow-hidden rounded-full bg-canvas"><span style={{ width: `${Math.min(100, r.v)}%` }} className={`block h-full rounded-full ${r.v >= 100 ? 'bg-emerald-500' : r.v < 70 ? 'bg-amber-500' : a.solid}`} /></span>
          </span>
          <Pill tone={r.v >= 100 ? 'ok' : r.v < 70 ? 'wait' : 'info'}>{L(r.note)}</Pill>
        </li>
      ))}
    </ul>
  );
}

function Body({ s, a, L }: { s: SceneSpec; a: A; L: (t: T) => string }) {
  switch (s.kind) {
    case 'board': return <Board s={s} a={a} L={L} />;
    case 'line': return <Line s={s} a={a} L={L} />;
    case 'map': return <MapBody s={s} a={a} L={L} />;
    case 'route': return <Route s={s} a={a} L={L} />;
    case 'hours': return <Hours s={s} a={a} L={L} />;
    case 'tree': return <Tree s={s} a={a} L={L} />;
    case 'kpi': return <Kpi s={s} a={a} L={L} />;
  }
}


/** Phone variant (below `sm`): the same scene as a few px-sized rows and one floating card (text >= 12 px). */
function mobileRows(s: SceneSpec, a: A, L: (t: T) => string): MRow[] {
  switch (s.kind) {
    case 'board': {
      const codes = s.legend.map(l => l[0]);
      const cell = (c: string) => c === codes[0] ? a.soft : c === codes[1] ? 'bg-white text-ink ring-1 ring-inset ring-slate-300' : c === 'Đ' ? 'bg-navy text-white' : c === codes[3] ? 'bg-amber-100 text-amber-900' : codes.includes(c) ? 'bg-slate-200 text-ink' : 'bg-slate-50 text-ink-muted';
      return s.rows.slice(0, 3).map(([t, cells]) => ({ t: L(t), chips: [...cells].map(c => ({ c: c === '-' ? '·' : c, cls: cell(c) })) }));
    }
    case 'line': return s.rows.slice(0, 3).map(r => ({ t: L(r.t), s: `${fmt(r.done)} / ${fmt(r.target)} ${L(s.unit)} · ${r.rate} đ`, p: (r.done / r.target) * 100 }));
    case 'map': return s.sites.slice(0, 3).map(p => ({ t: L(p.t), v: `${p.on}/${p.plan}`, p: (p.on / p.plan) * 100, tone: p.on < p.plan ? 'warn' as const : 'ok' as const, hl: p.on < p.plan }));
    case 'route': return s.stops.slice(0, 3).map(st => ({ t: L(st.t), s: st.time, badge: st.ok ? `GPS + ${L(['ảnh', 'photo'])}` : L(['Chưa đến', 'Upcoming']), tone: st.ok ? 'ok' as const : 'wait' as const }));
    case 'hours': return s.rows.slice(0, 3).map(r => ({ who: r.who, t: r.who, s: `${L(r.role)} · ${r.bars.map(([f, t]) => `${f}h–${t}h`).join(', ')}` }));
    case 'tree': return [{ t: L(s.root), s: [L(['Hợp đồng', 'Contracts']), L(['Bảng lương', 'Payroll']), L(['BHXH · thuế', 'Insurance · tax'])].join(' · ') }, ...s.nodes.slice(0, 2).map(n => ({ t: L(n.t), s: L(n.sub), v: `${n.n} ${L(['người', 'people'])}` }))];
    case 'kpi': return s.rows.slice(0, 3).map(r => ({ who: r.who, t: r.who, s: L(r.t), v: `${r.v}%`, p: r.v, tone: r.v >= 100 ? 'ok' as const : r.v < 70 ? 'wait' as const : undefined }));
  }
}

export const sceneCaption = { vi: 'Minh hoạ · dữ liệu mẫu', en: 'Illustration · sample data' };

export function IndustryScene({ k }: { k: IndustryKey }) {
  const { locale } = useLocale();
  const L = (t: T) => (locale === 'en' ? t[1] : t[0]);
  const v = industryView[k];
  const a = accentCls[v.accent];
  const label = locale === 'en' ? `Illustration: ${L(v.scene.title)}, sample data` : `Minh hoạ: ${L(v.scene.title)}, dữ liệu mẫu`;
  return (
    <figure>
      <div className="sm:hidden" role="img" aria-label={label}>
        <div aria-hidden="true">
          <MobileScene crumb={L(v.scene.crumb)} title={L(v.scene.title)} rows={mobileRows(v.scene, a, L)} foot={v.scene.kind === 'board' ? v.scene.legend.map(([c, x]) => `${c} = ${L(x)}`).join(' · ') : undefined} glow={a.tint} bar={a.solid}
            float={{ icon: <FIcon i={v.floats[0].icon} />, t: L(v.floats[0].t), s: L(v.floats[0].s), badge: v.floats[0].badge && L(v.floats[0].badge), tone: v.floats[0].tone ?? 'info' }} />
        </div>
      </div>
      <div className="scene-wrap relative mx-auto hidden w-full max-w-[640px] sm:block" role="img" aria-label={label}>
        <div className="scene relative h-[29.5em]" aria-hidden="true">
          <div className={`absolute -right-[1em] top-[3em] h-[20em] w-[20em] rounded-full opacity-60 blur-[2.5em] ${a.tint}`} />
          <Win crumb={L(v.scene.crumb)} title={L(v.scene.title)}><Body s={v.scene} a={a} L={L} /></Win>
          <div className="float-slow"><Float f={v.floats[0]} a={a} L={L} className="right-0 top-0 w-[15em]" /></div>
          <div className="float-mid"><Float f={v.floats[1]} a={a} L={L} className="right-[1.2em] top-[23em] w-[15.5em]" /></div>
        </div>
      </div>
      <figcaption className="mt-5 flex justify-center"><span className="inline-flex items-center gap-2 text-[13px] text-ink-muted"><LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{sceneCaption[locale === 'en' ? 'en' : 'vi']}</span></figcaption>
    </figure>
  );
}

/** Small decorative glyph of the industry's scene kind (index cards). */
export function IndustryGlyph({ k }: { k: IndustryKey }) {
  const v = industryView[k];
  const c = accentCls[v.accent].hex;
  const kind = v.scene.kind;
  const soft = `${c}22`;
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="120" height="64" rx="10" fill={soft} />
      {kind === 'board' && Array.from({ length: 4 }).map((_, r) => Array.from({ length: 7 }).map((__, d) => (
        <rect key={`${r}-${d}`} x={12 + d * 14} y={10 + r * 12} width="11" height="9" rx="2" fill={(r + d) % 3 === 0 ? c : (r + d) % 3 === 1 ? '#0B2545' : '#ffffff'} opacity={(r + d) % 3 === 1 ? 0.75 : 1} />
      )))}
      {kind === 'line' && [0.9, 0.7, 0.8, 0.55].map((w, i) => (
        <g key={i}><rect x="12" y={11 + i * 12} width="96" height="6" rx="3" fill="#ffffff" /><rect x="12" y={11 + i * 12} width={96 * w} height="6" rx="3" fill={c} /></g>
      ))}
      {kind === 'map' && (<g>
        <path d="M0 30 C 30 26, 60 44, 120 34" stroke="#ffffff" strokeWidth="6" fill="none" />
        <path d="M44 0 C 50 30, 38 50, 52 64" stroke="#ffffff" strokeWidth="4" fill="none" />
        {[[24, 20], [70, 16], [56, 46], [96, 44]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="6" fill={i === 2 ? '#E11D48' : c} stroke="#fff" strokeWidth="2" /><rect x={x - 1} y={y + 5} width="2" height="5" fill={i === 2 ? '#E11D48' : c} /></g>)}
      </g>)}
      {kind === 'route' && (<g>
        <polyline points="12,46 44,20 76,42 108,16" stroke={c} strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
        {[[12, 46], [44, 20], [76, 42], [108, 16]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill={i < 3 ? c : '#ffffff'} stroke={i < 3 ? '#fff' : c} strokeWidth="2" />)}
      </g>)}
      {kind === 'hours' && [[10, 40, 60, 92], [20, 70], [14, 44, 66, 96], [50, 104]].map((b, i) => (
        <g key={i}><rect x="8" y={10 + i * 12} width="104" height="8" rx="3" fill="#ffffff" />{[0, 2].filter(j => b[j + 1] !== undefined).map(j => <rect key={j} x={b[j]} y={10 + i * 12} width={b[j + 1] - b[j]} height="8" rx="3" fill={j ? '#0B2545' : c} />)}</g>
      ))}
      {kind === 'tree' && (<g>
        <rect x="40" y="8" width="40" height="14" rx="4" fill={c} />
        <path d="M60 22 V30 M22 30 H98 M22 30 V38 M60 30 V38 M98 30 V38" stroke={c} strokeWidth="1.6" fill="none" />
        {[8, 46, 84].map(x => <rect key={x} x={x} y="38" width="28" height="16" rx="4" fill="#ffffff" stroke={c} strokeWidth="1.4" />)}
      </g>)}
      {kind === 'kpi' && [0.85, 1, 0.6, 0.75].map((w, i) => (
        <g key={i}><circle cx="16" cy={14 + i * 12} r="4.5" fill="#ffffff" stroke={c} strokeWidth="1.4" /><rect x="26" y={11 + i * 12} width="84" height="6" rx="3" fill="#ffffff" /><rect x="26" y={11 + i * 12} width={84 * w} height="6" rx="3" fill={w >= 1 ? '#10B981' : c} /></g>
      ))}
    </svg>
  );
}
