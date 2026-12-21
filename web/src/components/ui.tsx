import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import type { FeatureStatus } from '../content/types';
import { useLocale } from '../i18n/context';
import { track } from '../lib/analytics';
import { AccentTail } from './brand/Highlight';
import { BrandWaves } from './brand/Wave';

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>
);

export type Tone = 'white' | 'canvas' | 'navy' | 'soft' | 'dark';
const toneBg: Record<Tone, string> = {
  white: 'bg-white',
  canvas: 'bg-canvas',
  soft: 'bg-brand-gradient-soft',
  navy: 'bg-navy text-white',
  dark: 'bg-brand-gradient-dark text-white',
};
/** Page section. Tones: white, canvas (light neutral), soft (pale blue→teal tint), navy, dark (deep brand gradient). `waves` adds the brand wave motif at the bottom. */
export function Section({ children, className = '', tone = 'white', id, labelledBy, waves = false }: { children: ReactNode; className?: string; tone?: Tone; id?: string; labelledBy?: string; waves?: boolean }) {
  const dark = tone === 'navy' || tone === 'dark';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${toneBg[tone]} ${waves ? 'relative overflow-hidden' : ''} py-16 sm:py-24 ${className}`}>
      {waves && <BrandWaves tone={dark ? 'dark' : 'light'} className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />}
      <Container className={waves ? 'relative' : ''}>{children}</Container>
    </section>
  );
}

export const Eyebrow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <p className={`mb-3 inline-flex items-center gap-2.5 font-display text-[12.5px] font-bold uppercase tracking-[0.16em] ${light ? 'text-accent-300' : 'text-accent-700'}`}>
    <span className={`h-1 w-7 rounded-full ${light ? 'bg-gradient-to-r from-brand-300 to-accent-300' : 'bg-brand-gradient-vivid'}`} aria-hidden="true" />{children}
  </p>
);

/**
 * Section heading. `accent` highlights the end of the title in the brand gradient:
 * a number = last N words, a string = that exact substring. Text content is unchanged.
 */
export function SectionHead({ eyebrow, title, lead, id, light = false, center = false, accent, children }: { eyebrow?: string; title: string; lead?: string; id?: string; light?: boolean; center?: boolean; accent?: number | string; children?: ReactNode }) {
  const heading = accent === undefined ? title
    : typeof accent === 'number' ? <AccentTail text={title} words={accent} light={light} />
    : <AccentTail text={title} accent={accent} light={light} />;
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`font-display text-[28px] font-bold leading-[1.18] tracking-tight sm:text-[38px] ${light ? 'text-white' : 'text-ink'}`}>{heading}</h2>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-ink-muted'}`}>{lead}</p>}
      {children}
    </div>
  );
}

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'white' | 'light';
const variants: Record<Variant, string> = {
  primary: 'btn-gradient text-white shadow-glow hover:-translate-y-px',
  accent: 'bg-accent-700 text-white shadow-sm hover:bg-accent-800 hover:-translate-y-px',
  outline: 'border-[1.5px] border-brand-200 bg-white text-brand-700 shadow-sm hover:border-brand hover:bg-brand-50',
  ghost: 'text-brand-700 hover:bg-brand-50',
  white: 'border-[1.5px] border-white/50 text-white hover:border-white hover:bg-white/10',
  light: 'bg-white text-brand-700 shadow-float hover:-translate-y-px hover:bg-brand-50',
};

export function LinkButton({ to, children, variant = 'primary', size = 'md', event, className = '', arrow = false }: {
  to: string; children: ReactNode; variant?: Variant; size?: 'sm' | 'md' | 'lg'; event?: string; className?: string; arrow?: boolean;
}) {
  const sz = size === 'lg' ? 'h-12 px-6 text-[15.5px]' : size === 'sm' ? 'h-10 px-4 text-[14px]' : 'h-11 px-5 text-[15px]';
  const cls = `group/btn inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold tracking-[-0.005em] transition-all duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${sz} ${variants[variant]} ${className}`;
  const onClick = event ? () => track(event, { link_url: to }) : undefined;
  const inner = <>{children}{arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />}</>;
  if (/^(https?:|tel:|mailto:)/.test(to)) return <a href={to} className={cls} onClick={onClick} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  return <Link to={to} className={cls} onClick={onClick}>{inner}</Link>;
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link to={to} className={`group/tl inline-flex items-center gap-1.5 font-display text-[15px] font-semibold underline-offset-4 hover:underline ${light ? 'text-accent-300' : 'text-brand-700'}`}>{children}<ArrowRight className="h-4 w-4 transition-transform group-hover/tl:translate-x-0.5" aria-hidden="true" /></Link>;
}

const statusCls: Record<FeatureStatus, string> = {
  live: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
  partial: 'bg-amber-50 text-amber-900 ring-amber-600/35',
  roadmap: 'bg-slate-100 text-slate-700 ring-slate-500/30',
};
const statusDot: Record<FeatureStatus, string> = {
  live: 'bg-emerald-500',
  partial: 'bg-amber-500',
  roadmap: 'bg-slate-400',
};
export function StatusBadge({ status }: { status: FeatureStatus }) {
  const { c } = useLocale();
  return <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] font-semibold ring-1 ring-inset ${statusCls[status]}`}><span className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} aria-hidden="true" />{c.ui.status[status]}</span>;
}

/** Visible FAQ (the FAQPage JSON-LD in seo/head.ts is only emitted for pages that render one of these). */
export function FaqList({ title, faq, id, light = false }: { title?: string; faq: { q: string; a: string }[]; id?: string; light?: boolean }) {
  return (
    <div>
      {title && <h2 id={id} className={`mb-6 font-display text-2xl font-bold sm:text-[30px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>}
      <div className={`divide-y overflow-hidden rounded-2xl border ${light ? 'divide-white/10 border-white/15 bg-white/[0.03]' : 'divide-slate-200 border-slate-200 bg-white shadow-card'}`}>
        {faq.map(f => (
          <details key={f.q} className={`group px-5 py-4 transition-colors sm:px-6 ${light ? 'open:bg-white/[0.04]' : 'open:bg-brand-50/50'}`}>
            <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 py-1 font-display text-[16px] font-semibold ${light ? 'text-white' : 'text-ink group-open:text-brand-700'}`}>
              {f.q}<span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${light ? 'bg-white/10 text-accent-300' : 'bg-brand-50 text-brand group-open:bg-brand-gradient-vivid group-open:text-white'}`}><Plus className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" /></span>
            </summary>
            <p className={`mt-2 pb-1 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-ink-muted'}`}>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Small iconed feature tile used across pages. `variant`: "solid" = gradient icon tile (default), "tint" = pale tinted icon tile. */
export function IconTile({ icon, title, text, light = false, variant = 'solid' }: { icon: ReactNode; title: string; text: string; light?: boolean; variant?: 'solid' | 'tint' }) {
  const tile = light ? 'bg-gradient-to-br from-brand-500/30 to-accent-500/30 text-accent-200 ring-1 ring-white/15'
    : variant === 'tint' ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-100' : 'bg-brand-gradient-vivid text-white shadow-glow';
  return (
    <div className={`group h-full rounded-2xl border p-6 transition duration-200 motion-reduce:transition-none ${light ? 'border-white/10 bg-white/[0.05] hover:border-accent-300/40 hover:bg-white/[0.08]' : 'border-slate-200 bg-white shadow-card hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float motion-reduce:hover:translate-y-0'}`}>
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tile}`}>{icon}</span>
      <h3 className={`mt-5 font-display text-[17px] font-bold leading-snug ${light ? 'text-white' : 'text-ink'}`}>{title}</h3>
      <p className={`mt-2 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-ink-muted'}`}>{text}</p>
    </div>
  );
}
