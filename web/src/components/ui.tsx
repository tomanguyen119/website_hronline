import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check, Info, Lightbulb, Plus, Scale } from 'lucide-react';
import type { FeatureStatus } from '../content/types';
import { useLocale } from '../i18n/context';
import { track } from '../lib/analytics';
import { AccentTail } from './brand/Highlight';
import { BrandWaves } from './brand/Wave';

/*
 * HROnline UI primitives (brand identity v2). Guide: docs/DESIGN_SYSTEM.md.
 * Restraint: white space, one accent per block, flat cards (1px border + soft shadow), no gradient text.
 */

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>
);

/** Section tones: white, tint (#E8F5FC), mint (#E3F8F3), dark (navy). Legacy aliases: canvas → tint-light, soft → tint, navy → dark. */
export type Tone = 'white' | 'tint' | 'mint' | 'dark' | 'canvas' | 'soft' | 'navy';
const toneBg: Record<Tone, string> = {
  white: 'bg-white',
  tint: 'bg-tint',
  mint: 'bg-mint',
  canvas: 'bg-canvas',
  soft: 'bg-brand-gradient-soft',
  navy: 'bg-navy text-white',
  dark: 'bg-navy text-white',
};
export const isDark = (t: Tone) => t === 'dark' || t === 'navy';

/** Page section. `wave` (alias `waves`) adds the brand wave motif along the bottom edge. `size` sets the vertical rhythm. */
export function Section({ children, className = '', tone = 'white', id, labelledBy, wave, waves, size = 'md', bleed = false }: {
  children: ReactNode; className?: string; tone?: Tone; id?: string; labelledBy?: string; wave?: boolean; waves?: boolean; size?: 'sm' | 'md' | 'lg'; bleed?: boolean;
}) {
  const w = wave ?? waves ?? false;
  const py = size === 'lg' ? 'py-20 sm:py-28 lg:py-32' : size === 'sm' ? 'py-12 sm:py-16' : 'py-16 sm:py-24';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${toneBg[tone]} ${w ? 'relative overflow-hidden' : ''} ${py} ${w ? 'pb-28 sm:pb-36' : ''} ${className}`}>
      {w && <BrandWaves tone={isDark(tone) ? 'dark' : 'light'} className="absolute inset-x-0 bottom-0 h-20 sm:h-28" />}
      {bleed ? children : <Container className={w ? 'relative' : ''}>{children}</Container>}
    </section>
  );
}

export const Eyebrow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <p className={`mb-4 inline-flex items-center gap-2 text-eyebrow font-semibold uppercase ${light ? 'text-accent-300' : 'text-accent-700'}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-accent-300' : 'bg-accent-500'}`} aria-hidden="true" />{children}
  </p>
);

/**
 * Section heading. `accent` colours the end of the title in the primary colour:
 * a number = last N words, a string = that exact substring. Text content is unchanged.
 */
export function SectionHead({ eyebrow, title, lead, id, light = false, center = false, accent, children, className = '' }: {
  eyebrow?: string; title: string; lead?: string; id?: string; light?: boolean; center?: boolean; accent?: number | string; children?: ReactNode; className?: string;
}) {
  const heading = accent === undefined ? title
    : typeof accent === 'number' ? <AccentTail text={title} words={accent} light={light} />
    : <AccentTail text={title} accent={accent} light={light} />;
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`text-h2 font-bold ${light ? 'text-white' : 'text-ink'}`}>{heading}</h2>
      {lead && <p className={`mt-5 text-[17px] leading-relaxed sm:text-lead ${light ? 'text-white/75' : 'text-ink-muted'}`}>{lead}</p>}
      {children}
    </div>
  );
}

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'white' | 'light';
const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white shadow-glow hover:bg-brand-700',
  accent: 'bg-accent-700 text-white shadow-sm hover:bg-accent-800',
  outline: 'border border-line bg-white text-ink shadow-card hover:border-brand-300 hover:text-brand-700',
  ghost: 'text-brand-700 hover:bg-brand-50',
  white: 'border border-white/30 text-white hover:border-white/70 hover:bg-white/10',
  light: 'bg-white text-navy shadow-float hover:bg-brand-50',
};
const sizes = { sm: 'h-10 px-4 text-[14px]', md: 'h-11 px-5 text-[15px]', lg: 'h-12 px-6 text-[15.5px]' } as const;
const btnBase = 'group/btn inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-[-0.01em] transition-colors duration-200 motion-reduce:transition-none';
const ArrowIcon = () => <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />;

export function LinkButton({ to, children, variant = 'primary', size = 'md', event, className = '', arrow = false }: {
  to: string; children: ReactNode; variant?: Variant; size?: 'sm' | 'md' | 'lg'; event?: string; className?: string; arrow?: boolean;
}) {
  const cls = `${btnBase} ${sizes[size]} ${variants[variant]} ${className}`;
  const onClick = event ? () => track(event, { link_url: to }) : undefined;
  const inner = <>{children}{arrow && <ArrowIcon />}</>;
  if (/^(https?:|tel:|mailto:)/.test(to)) return <a href={to} className={cls} onClick={onClick} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  return <Link to={to} className={cls} onClick={onClick}>{inner}</Link>;
}

/** Real <button>. For navigation use LinkButton. */
export function Button({ children, variant = 'primary', size = 'md', className = '', arrow = false, type = 'button', onClick, disabled }: {
  children: ReactNode; variant?: Variant; size?: 'sm' | 'md' | 'lg'; className?: string; arrow?: boolean; type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean;
}) {
  return <button type={type} onClick={onClick} disabled={disabled} className={`${btnBase} ${sizes[size]} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}>{children}{arrow && <ArrowIcon />}</button>;
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link to={to} className={`group/tl -my-[10.5px] inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline ${light ? 'text-accent-300' : 'text-brand-700'}`}>{children}<ArrowRight className="h-4 w-4 transition-transform group-hover/tl:translate-x-0.5" aria-hidden="true" /></Link>;
}

/** Flat card: 1px border, soft shadow. With `to` it becomes a link with a hover lift. */
export function Card({ children, to, className = '', pad = 'md', tone = 'white' }: { children: ReactNode; to?: string; className?: string; pad?: 'none' | 'sm' | 'md' | 'lg'; tone?: 'white' | 'tint' | 'dark' }) {
  const p = { none: '', sm: 'p-5', md: 'p-6 sm:p-7', lg: 'p-8 sm:p-10' }[pad];
  const t = tone === 'dark' ? 'border-white/10 bg-white/[0.04] text-white' : tone === 'tint' ? 'border-brand-200/70 bg-tint' : 'border-line bg-white shadow-card';
  const cls = `group relative flex h-full flex-col rounded-2xl border ${t} ${p} ${className}`;
  if (to) return <Link to={to} className={`${cls} transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0`}>{children}</Link>;
  return <div className={cls}>{children}</div>;
}

/** Square icon holder. One per card; keep icons meaningful (no icon soup). */
export function IconBox({ children, tone = 'brand', size = 'md' }: { children: ReactNode; tone?: 'brand' | 'accent' | 'navy' | 'light' | 'solid'; size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: 'h-9 w-9 rounded-lg', md: 'h-11 w-11 rounded-xl', lg: 'h-14 w-14 rounded-2xl' }[size];
  const t = { brand: 'bg-brand-100 text-brand-700', accent: 'bg-mint text-accent-700', navy: 'bg-navy text-accent-300', light: 'bg-white/10 text-accent-300 ring-1 ring-inset ring-white/15', solid: 'bg-brand-600 text-white' }[tone];
  return <span className={`flex shrink-0 items-center justify-center ${s} ${t}`} aria-hidden="true">{children}</span>;
}

export function Tag({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'accent' | 'neutral' | 'dark' }) {
  const t = { brand: 'bg-brand-100 text-brand-800', accent: 'bg-mint text-accent-800', neutral: 'bg-slate-100 text-slate-700', dark: 'bg-white/10 text-white' }[tone];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold leading-none ${t}`}>{children}</span>;
}

/** A verified figure with its label. Never use invented numbers (see BRIEF_V3). */
export function Stat({ value, label, light = false }: { value: ReactNode; label: string; light?: boolean }) {
  return (
    <div>
      <p className={`text-display font-bold ${light ? 'text-white' : 'text-ink'}`}>{value}</p>
      <p className={`mt-2 text-small ${light ? 'text-white/70' : 'text-ink-muted'}`}>{label}</p>
    </div>
  );
}

export function CheckList({ items, light = false, className = '', cols = 1 }: { items: ReactNode[]; light?: boolean; className?: string; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 ${cols === 2 ? 'sm:grid-cols-2 sm:gap-x-8' : ''} ${className}`}>
      {items.map((it, i) => (
        <li key={i} className={`flex gap-3 text-[15.5px] leading-relaxed ${light ? 'text-white/85' : 'text-ink-muted'}`}>
          <span className={`mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${light ? 'bg-accent-300/20 text-accent-300' : 'bg-mint text-accent-700'}`}><Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" /></span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered process. */
export function Steps({ items, light = false }: { items: { title: string; text?: string }[]; light?: boolean }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className={`relative border-t pt-5 ${light ? 'border-white/15' : 'border-line'}`}>
          <span className={`text-[13px] font-semibold tabular-nums ${light ? 'text-accent-300' : 'text-brand-600'}`}>{String(i + 1).padStart(2, '0')}</span>
          <h3 className={`mt-2 text-h4 font-semibold ${light ? 'text-white' : 'text-ink'}`}>{s.title}</h3>
          {s.text && <p className={`mt-1.5 text-[15px] leading-relaxed ${light ? 'text-white/70' : 'text-ink-muted'}`}>{s.text}</p>}
        </li>
      ))}
    </ol>
  );
}

/** Accessible tabs (WAI-ARIA tabs pattern, arrow keys move between tabs). */
export function Tabs({ tabs, label, className = '' }: { tabs: { id: string; label: string; content: ReactNode }[]; label: string; className?: string }) {
  const [active, setActive] = useState(0);
  const uid = useId().replace(/:/g, '');
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + tabs.length) % tabs.length;
    setActive(n); refs.current[n]?.focus();
  };
  return (
    <div className={className}>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-white p-1 shadow-card">
        {tabs.map((t, i) => (
          <button key={t.id} ref={el => { refs.current[i] = el; }} type="button" role="tab" id={`${uid}-t-${t.id}`} aria-selected={i === active} aria-controls={`${uid}-p-${t.id}`} tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)} className={`whitespace-nowrap rounded-lg px-4 py-2 text-[14px] font-semibold transition-colors ${i === active ? 'bg-navy text-white' : 'text-ink-muted hover:text-ink'}`}>{t.label}</button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`${uid}-p-${t.id}`} aria-labelledby={`${uid}-t-${t.id}`} hidden={i !== active} tabIndex={0} className="mt-6 focus-visible:outline-offset-4">{t.content}</div>
      ))}
    </div>
  );
}

const calloutTone = {
  info: { cls: 'border-brand-200 bg-brand-50', icon: Info, ic: 'text-brand-700' },
  tip: { cls: 'border-accent-200 bg-mint', icon: Lightbulb, ic: 'text-accent-700' },
  warn: { cls: 'border-amber-300 bg-amber-50', icon: AlertTriangle, ic: 'text-amber-700' },
  law: { cls: 'border-navy/15 bg-white', icon: Scale, ic: 'text-navy' },
} as const;
export function Callout({ tone = 'info', title, children }: { tone?: keyof typeof calloutTone; title?: string; children: ReactNode }) {
  const t = calloutTone[tone];
  const I = t.icon;
  return (
    <div className={`flex gap-4 rounded-2xl border p-5 sm:p-6 ${t.cls}`}>
      <I className={`mt-0.5 h-5 w-5 shrink-0 ${t.ic}`} aria-hidden="true" />
      <div className="min-w-0 text-[15.5px] leading-relaxed text-ink-muted">
        {title && <p className="mb-1 font-semibold text-ink">{title}</p>}
        {children}
      </div>
    </div>
  );
}

/** Responsive table: scrolls horizontally inside a focusable region on small screens. */
export function DataTable({ caption, columns, rows, className = '' }: { caption: string; columns: string[]; rows: ReactNode[][]; className?: string }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className={`overflow-x-auto rounded-2xl border border-line bg-white shadow-card ${className}`}>
      <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-canvas text-[13px] font-semibold text-ink">
          <tr>{columns.map(c => <th key={c} scope="col" className="border-b border-line px-4 py-3">{c}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line text-ink-muted">
          {rows.map((r, i) => <tr key={i} className="align-top">{r.map((cell, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-medium text-ink">{cell}</th> : <td key={j} className="px-4 py-3">{cell}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

/** Long-form reading typography (styles: .prose-hr in index.css). */
export const Prose = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`prose-hr ${className}`}>{children}</div>;

/**
 * Chips. Link mode: items with `to`. Toggle mode: pass `selected` + `onToggle`; the list is wrapped in
 * <div role="group" aria-label> (a <ul> must only contain <li>, axe "listitem").
 */
export function Chips({ items, label, selected, onToggle, light = false }: {
  items: { id: string; label: string; to?: string }[]; label: string; selected?: string[]; onToggle?: (id: string) => void; light?: boolean;
}) {
  const base = `inline-flex min-h-[44px] items-center rounded-full sm:min-h-[36px] px-3.5 text-[14px] font-medium transition-colors`;
  const idle = light ? 'bg-white/[0.06] text-white/85 ring-1 ring-inset ring-white/15 hover:bg-white/10' : 'bg-white text-ink ring-1 ring-inset ring-line hover:text-brand-700 hover:ring-brand-300';
  const on = 'bg-navy text-white ring-1 ring-inset ring-navy';
  if (onToggle) {
    return (
      <div role="group" aria-label={label}>
        <ul className="flex flex-wrap gap-2">
          {items.map(it => { const a = !!selected?.includes(it.id); return (
            <li key={it.id}><button type="button" aria-pressed={a} onClick={() => onToggle(it.id)} className={`${base} ${a ? on : idle}`}>{it.label}</button></li>
          ); })}
        </ul>
      </div>
    );
  }
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map(it => <li key={it.id}>{it.to ? <Link to={it.to} className={`${base} ${idle}`}>{it.label}</Link> : <span className={`${base} ${idle}`}>{it.label}</span>}</li>)}
    </ul>
  );
}

const statusCls: Record<FeatureStatus, string> = {
  live: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
  setup: 'bg-amber-50 text-amber-900 ring-amber-600/35',
  soon: 'bg-slate-100 text-slate-700 ring-slate-500/30',
};
const statusDot: Record<FeatureStatus, string> = { live: 'bg-emerald-500', setup: 'bg-amber-500', soon: 'bg-slate-400' };
/**
 * The one status badge used on feature lists: "Có sẵn" / "Cần cấu hình" / "Sắp ra mắt" (Available / Needs setup / Coming soon).
 * Lists show it on SETUP and SOON items only; LIVE items carry it only where a list mixes statuses.
 */
export function StatusBadge({ status, light = false, className = '' }: { status: FeatureStatus; light?: boolean; className?: string }) {
  const { c } = useLocale();
  const cls = light ? 'bg-white/10 text-white ring-white/30' : statusCls[status];
  return <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 align-[1px] text-[11.5px] font-semibold leading-[1.45] ring-1 ring-inset ${cls} ${className}`}><span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} aria-hidden="true" />{c.ui.status[status]}</span>;
}

/** A feature line: plain text, or text plus its status badge when the item is not LIVE. */
export function FeatureText({ item, light = false }: { item: string | { text: string; status: FeatureStatus }; light?: boolean }) {
  if (typeof item === 'string') return <>{item}</>;
  return <>{item.text}{item.status !== 'live' && <> <StatusBadge status={item.status} light={light} /></>}</>;
}
export const featureKey = (item: string | { text: string }) => (typeof item === 'string' ? item : item.text);

/** Visible FAQ (the FAQPage JSON-LD in seo/head.ts is only emitted for pages that render one of these). */
export function FaqList({ title, faq, id, light = false }: { title?: string; faq: { q: string; a: string }[]; id?: string; light?: boolean }) {
  return (
    <div>
      {title && <h2 id={id} className={`mb-6 text-2xl font-bold sm:text-[30px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>}
      <div className={`divide-y overflow-hidden rounded-2xl border ${light ? 'divide-white/10 border-white/15 bg-white/[0.03]' : 'divide-line border-line bg-white shadow-card'}`}>
        {faq.map(f => (
          <details key={f.q} className={`group px-5 py-4 transition-colors sm:px-6 ${light ? 'open:bg-white/[0.04]' : 'open:bg-canvas'}`}>
            <summary className={`-my-[5px] flex cursor-pointer list-none items-start justify-between gap-4 py-[9px] text-[16px] font-semibold ${light ? 'text-white' : 'text-ink'}`}>
              {f.q}<span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${light ? 'bg-white/10 text-accent-300' : 'bg-brand-100 text-brand-700 group-open:bg-navy group-open:text-white'}`}><Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" /></span>
            </summary>
            <p className={`mt-2 pb-1 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-ink-muted'}`}>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Iconed feature tile. `variant`: "solid" = filled icon box, "tint" = pale icon box. */
export function IconTile({ icon, title, text, light = false, variant = 'tint' }: { icon: ReactNode; title: string; text: string; light?: boolean; variant?: 'solid' | 'tint' }) {
  return (
    <div className={`h-full rounded-2xl border p-6 ${light ? 'border-white/10 bg-white/[0.04]' : 'border-line bg-white shadow-card'}`}>
      <IconBox tone={light ? 'light' : variant === 'solid' ? 'solid' : 'brand'}>{icon}</IconBox>
      <h3 className={`mt-5 text-h4 font-semibold ${light ? 'text-white' : 'text-ink'}`}>{title}</h3>
      <p className={`mt-2 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-ink-muted'}`}>{text}</p>
    </div>
  );
}
