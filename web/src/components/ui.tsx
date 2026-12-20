import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import type { FeatureStatus } from '../content/types';
import { useLocale } from '../i18n/context';
import { track } from '../lib/analytics';

export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>
);

export type Tone = 'white' | 'canvas' | 'navy';
export function Section({ children, className = '', tone = 'white', id, labelledBy }: { children: ReactNode; className?: string; tone?: Tone; id?: string; labelledBy?: string }) {
  const bg = tone === 'canvas' ? 'bg-canvas' : tone === 'navy' ? 'bg-navy text-white' : 'bg-white';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${bg} py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export const Eyebrow = ({ children, light = false }: { children: ReactNode; light?: boolean }) => (
  <p className={`mb-3 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.16em] ${light ? 'text-accent-300' : 'text-accent-700'}`}>
    <span className={`h-px w-6 ${light ? 'bg-accent-300' : 'bg-accent-600'}`} aria-hidden="true" />{children}
  </p>
);

export function SectionHead({ eyebrow, title, lead, id, light = false, center = false, children }: { eyebrow?: string; title: string; lead?: string; id?: string; light?: boolean; center?: boolean; children?: ReactNode }) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`font-display text-[28px] font-bold leading-[1.18] tracking-tight sm:text-[38px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-ink-muted'}`}>{lead}</p>}
      {children}
    </div>
  );
}

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'white' | 'light';
const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-700 shadow-sm',
  accent: 'bg-accent-700 text-white hover:bg-accent-800 shadow-sm',
  outline: 'border border-slate-300 bg-white text-ink hover:border-brand hover:text-brand',
  ghost: 'text-brand hover:bg-brand-50',
  white: 'border border-white/30 text-white hover:bg-white/10',
  light: 'bg-white text-navy hover:bg-brand-50 shadow-sm',
};

export function LinkButton({ to, children, variant = 'primary', size = 'md', event, className = '', arrow = false }: {
  to: string; children: ReactNode; variant?: Variant; size?: 'sm' | 'md' | 'lg'; event?: string; className?: string; arrow?: boolean;
}) {
  const sz = size === 'lg' ? 'h-12 px-6 text-[15px]' : size === 'sm' ? 'h-9 px-3.5 text-[14px]' : 'h-11 px-5 text-[15px]';
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors ${sz} ${variants[variant]} ${className}`;
  const onClick = event ? () => track(event, { link_url: to }) : undefined;
  const inner = <>{children}{arrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}</>;
  if (/^(https?:|tel:|mailto:)/.test(to)) return <a href={to} className={cls} onClick={onClick} {...(to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  return <Link to={to} className={cls} onClick={onClick}>{inner}</Link>;
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return <Link to={to} className={`inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline ${light ? 'text-accent-300' : 'text-brand'}`}>{children}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>;
}

const statusCls: Record<FeatureStatus, string> = {
  live: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
  partial: 'bg-amber-50 text-amber-800 ring-amber-600/25',
  roadmap: 'bg-slate-100 text-slate-700 ring-slate-500/20',
};
export function StatusBadge({ status }: { status: FeatureStatus }) {
  const { c } = useLocale();
  return <span className={`inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[11.5px] font-semibold ring-1 ring-inset ${statusCls[status]}`}>{c.ui.status[status]}</span>;
}

/** Visible FAQ (the FAQPage JSON-LD in seo/head.ts is only emitted for pages that render one of these). */
export function FaqList({ title, faq, id, light = false }: { title?: string; faq: { q: string; a: string }[]; id?: string; light?: boolean }) {
  return (
    <div>
      {title && <h2 id={id} className={`mb-6 font-display text-2xl font-bold sm:text-[30px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>}
      <div className={`divide-y rounded-xl border ${light ? 'divide-white/10 border-white/10' : 'divide-slate-200 border-slate-200 bg-white'}`}>
        {faq.map(f => (
          <details key={f.q} className="group px-5 py-4 sm:px-6">
            <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 py-1 text-[16px] font-semibold ${light ? 'text-white' : 'text-ink'}`}>
              {f.q}<Plus className="mt-0.5 h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className={`mt-2 pb-1 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-ink-muted'}`}>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Small numbered/iconed list item used across pages. */
export function IconTile({ icon, title, text, light = false }: { icon: ReactNode; title: string; text: string; light?: boolean }) {
  return (
    <div className={`h-full rounded-xl p-6 ring-1 ${light ? 'bg-white/[0.04] ring-white/10' : 'bg-white ring-slate-200'}`}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${light ? 'bg-accent/15 text-accent-300' : 'bg-brand-50 text-brand'}`}>{icon}</span>
      <h3 className={`mt-4 font-display text-[17px] font-bold ${light ? 'text-white' : 'text-ink'}`}>{title}</h3>
      <p className={`mt-2 text-[15px] leading-relaxed ${light ? 'text-white/70' : 'text-ink-muted'}`}>{text}</p>
    </div>
  );
}
