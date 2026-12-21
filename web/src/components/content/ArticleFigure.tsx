import { Check, ChevronDown, X } from 'lucide-react';
import type { FigureSpec } from '../diagrams/types';

/**
 * Article concept figures rendered as real, responsive HTML (tables, lists) instead of a bitmap:
 * crisp at any width, readable on a 360 px phone, searchable, translatable and accessible.
 * Same data spec as components/diagrams (validated by scripts/validate-articles.mjs).
 */
export function ArticleFigure({ spec, locale, n, label }: { spec: FigureSpec; locale: 'vi' | 'en'; n: number; label: string }) {
  return (
    <figure className="my-10 sm:my-12" data-figure={spec.id}>
      <div className="relative overflow-hidden rounded-2xl bg-brand-gradient-soft shadow-card ring-1 ring-brand-100">
        <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
        <div className="flex items-start gap-3 border-b border-brand-100 bg-white px-5 pb-4 pt-5 sm:px-6">
          <span className="mt-0.5 shrink-0 rounded-md bg-brand-gradient px-2 py-0.5 font-display text-[11.5px] font-bold uppercase tracking-wider text-white">{label} {n}</span>
          <p className="font-display text-[16px] font-bold leading-snug text-navy sm:text-[17px]">{spec.title}</p>
        </div>
        <div className="p-4 sm:p-6">{body(spec, locale)}</div>
        {spec.note && <p className="border-t border-brand-100 bg-white/60 px-5 py-3 text-[13px] italic leading-relaxed text-ink-muted sm:px-6">{spec.note}</p>}
      </div>
      <figcaption className="mt-3 flex gap-2 px-1 text-[14px] leading-relaxed text-ink-muted"><span className="mt-[0.6em] h-0.5 w-4 shrink-0 rounded-full bg-brand-gradient-vivid" aria-hidden="true" /><span>{spec.caption}</span></figcaption>
    </figure>
  );
}

function body(s: FigureSpec, locale: 'vi' | 'en') {
  switch (s.kind) {
    case 'flow': return <Flow steps={s.steps} highlight={s.highlight} />;
    case 'tree': return <Tree root={s.root} items={s.children} />;
    case 'matrix': return <Matrix corner={s.corner} columns={s.columns} rows={s.rows} />;
    case 'compare': return <Compare left={s.left} right={s.right} />;
    case 'bars': return <Bars unit={s.unit} items={s.items} locale={locale} />;
    case 'stack': return <Stack layers={s.layers} />;
  }
}

const numbered = (label: string, fallback: number) => {
  const m = /^(\d+)[.)]\s+(.*)$/.exec(label);
  return m ? { n: m[1], text: m[2] } : { n: String(fallback), text: label };
};
const box = 'rounded-xl bg-white shadow-sm ring-1 ring-brand-100';

/** Steps: vertical timeline on phones, horizontal row (wrapping in 3s) from sm. */
function Flow({ steps, highlight }: { steps: { label: string; detail?: string }[]; highlight?: number }) {
  const cols = steps.length <= 4 ? steps.length : 3;
  const grid = cols === 2 ? 'sm:grid-cols-2' : cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';
  return (
    <ol className={`grid gap-3 ${grid}`}>
      {steps.map((st, i) => {
        const hot = highlight === i;
        const lab = numbered(st.label, i + 1);
        const last = i === steps.length - 1;
        return (
          <li key={i} className={`relative flex gap-3 p-4 sm:flex-col sm:gap-0 ${box} ${hot ? '!bg-navy !ring-navy' : ''}`}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${hot ? 'bg-accent text-navy' : 'bg-brand-gradient text-white'}`} aria-hidden="true">{lab.n}</span>
            <span className="min-w-0 sm:mt-3">
              <span className={`block font-display text-[15px] font-bold leading-snug ${hot ? 'text-white' : 'text-navy'}`}>{lab.text}</span>
              {st.detail && <span className={`mt-1 block text-[13.5px] leading-snug ${hot ? 'text-brand-100' : 'text-ink-muted'}`}>{st.detail}</span>}
            </span>
            {!last && <ChevronDown className="absolute -bottom-[15px] left-[26px] z-10 h-4 w-4 rounded-full bg-[#EBF6F8] text-accent-600 sm:hidden" strokeWidth={3} aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}

function Tree({ root, items }: { root: string; items: { label: string; children?: string[] }[] }) {
  return (
    <div>
      <div className="mx-auto w-fit max-w-full rounded-xl bg-brand-gradient px-5 py-2.5 text-center font-display text-[15.5px] font-bold text-white shadow-glow">{root}</div>
      <div className="mx-auto h-4 w-0.5 bg-brand-300" aria-hidden="true" />
      <ul className={`grid gap-3 border-t-2 border-brand-200 pt-4 sm:grid-cols-2 ${items.length >= 4 ? 'lg:grid-cols-4' : items.length === 3 ? 'lg:grid-cols-3' : ''}`}>
        {items.map(c => (
          <li key={c.label} className={`${box} overflow-hidden border-t-[3px] border-accent`}>
            <p className="px-4 py-3 font-display text-[15px] font-bold leading-snug text-navy">{c.label}</p>
            {c.children && (
              <ul className="space-y-1.5 border-t border-brand-50 px-4 py-3">
                {c.children.map(g => <li key={g} className="flex gap-2 text-[13.5px] leading-snug text-ink-muted"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{g}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Real table; scrolls inside its own box on narrow screens (never the page). */
function Matrix({ corner, columns, rows }: { corner?: string; columns: string[]; rows: { label: string; cells: string[] }[] }) {
  const mark = (v: string) => v === '✓' ? <><Check className="mx-auto h-5 w-5 text-accent-700" strokeWidth={3} aria-hidden="true" /><span className="sr-only">✓</span></>
    : v === '—' || v === '-' ? <span className="text-ink-soft">—</span> : v;
  return (
    <div className={`overflow-x-auto overscroll-x-contain ${box}`} tabIndex={0} role="region" aria-label={corner ?? columns[0]}>
      <table className="w-full min-w-[520px] border-collapse text-[14px]">
        <thead>
          <tr className="bg-brand-700 text-white">
            <th scope="col" className="px-4 py-3 text-left font-display font-bold">{corner ?? ''}</th>
            {columns.map(c => <th key={c} scope="col" className="px-3 py-3 text-left font-display font-bold leading-snug">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.label} className={`transition-colors hover:bg-brand-50 ${i % 2 ? 'bg-brand-50/50' : 'bg-white'}`}>
              <th scope="row" className="border-t border-brand-100 px-4 py-3 text-left font-semibold leading-snug text-navy">{r.label}</th>
              {r.cells.map((v, j) => <td key={j} className="border-t border-brand-100 px-3 py-3 leading-snug text-slate-700">{mark(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Compare({ left, right }: { left: { title: string; items: string[] }; right: { title: string; items: string[] } }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {[{ s: left, good: false }, { s: right, good: true }].map(({ s, good }) => (
        <div key={s.title} className={`${box} overflow-hidden ${good ? '!ring-2 !ring-accent-300' : ''}`}>
          <p className={`px-4 py-3 font-display text-[15.5px] font-bold ${good ? 'bg-brand-gradient text-white' : 'bg-slate-100 text-slate-700'}`}>{s.title}</p>
          <ul className="space-y-2.5 p-4">
            {s.items.map(it => (
              <li key={it} className="flex gap-2.5 text-[14.5px] leading-snug">
                {good
                  ? <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-600"><Check className="h-3 w-3 text-white" strokeWidth={3.5} aria-hidden="true" /></span>
                  : <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-300"><X className="h-3 w-3 text-white" strokeWidth={3.5} aria-hidden="true" /></span>}
                <span className={good ? 'text-navy' : 'text-ink-muted'}>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Bars({ unit, items, locale }: { unit: string; items: { label: string; value: number; tone?: string }[]; locale: 'vi' | 'en' }) {
  const max = Math.max(...items.map(i => i.value), 1);
  const fmt = new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-US');
  const tone = (t?: string) => t === 'accent' ? 'bg-accent-500' : t === 'muted' ? 'bg-brand-200' : 'bg-brand-gradient-vivid';
  return (
    <ul className={`${box} space-y-4 p-4 sm:p-5`}>
      {items.map(i => (
        <li key={i.label} className="grid gap-1.5 sm:grid-cols-[minmax(0,200px)_1fr] sm:items-center sm:gap-4">
          <span className="text-[13.5px] font-semibold leading-snug text-navy sm:text-right">{i.label}</span>
          <span className="flex items-center gap-3">
            <span className="h-6 flex-1 overflow-hidden rounded-md bg-brand-50 ring-1 ring-inset ring-brand-100">
              <span className={`block h-full rounded-md ${tone(i.tone)}`} style={{ width: `${Math.max(2, (i.value / max) * 100)}%` }} />
            </span>
            <span className="min-w-[72px] whitespace-nowrap text-right font-display text-[13.5px] font-bold tabular-nums text-brand-800">{fmt.format(i.value)} {unit}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ layers }: { layers: { label: string; detail?: string }[] }) {
  // Darkest at the base; every step keeps white / brand-100 text ≥ 4.5:1.
  const bg = ['bg-navy', 'bg-brand-900', 'bg-brand-800', 'bg-brand-700'];
  return (
    <ol className="space-y-2">
      {layers.map((l, i) => {
        const lab = numbered(l.label, i + 1);
        const last = i === layers.length - 1;
        return (
          <li key={l.label} className={`mx-auto flex items-center gap-3.5 rounded-xl px-4 py-3.5 ${last ? 'bg-white shadow-sm ring-2 ring-accent-300' : bg[i % bg.length]}`}
            style={{ width: `calc(100% - ${(layers.length - 1 - i) * 4}%)` }}>
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${last ? 'bg-brand-gradient text-white' : 'bg-accent text-navy'}`} aria-hidden="true">{lab.n}</span>
            <span className="min-w-0">
              <span className={`block font-display text-[15px] font-bold leading-snug ${last ? 'text-navy' : 'text-white'}`}>{lab.text}</span>
              {l.detail && <span className={`mt-0.5 block text-[13px] leading-snug ${last ? 'text-ink-muted' : 'text-brand-100'}`}>{l.detail}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

