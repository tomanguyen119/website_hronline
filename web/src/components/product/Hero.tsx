import type { ReactNode } from 'react';
import { useLocale } from '../../i18n/context';
import type { Crumb } from '../../seo/head';
import { Breadcrumbs } from '../Breadcrumbs';
import { Container } from '../ui';

/**
 * Hero for module / industry / agent / technology pages. Light: canvas with a faint engineering grid and one soft brand
 * glow behind the visual. Dark (AI, security): navy with a teal glow. No gradient blobs, no motion.
 */
export function ProductHero({ trail, kicker, title, lead, children, aside, below, dark = false, wideAside = true }: {
  trail: Crumb[]; kicker?: ReactNode; title: string; lead?: string; children?: ReactNode; aside?: ReactNode; below?: ReactNode; dark?: boolean; wideAside?: boolean;
}) {
  const { c } = useLocale();
  return (
    <section className={`relative overflow-hidden border-b ${dark ? 'border-white/5 bg-navy text-white' : 'border-slate-200 bg-canvas'}`}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? 'bg-grid-dark' : 'bg-grid'} [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]`} aria-hidden="true" />
      {aside && <div className={`pointer-events-none absolute -right-40 top-10 hidden h-[560px] w-[760px] rounded-full blur-3xl lg:block ${dark ? 'bg-accent-500/[0.10]' : 'bg-brand-200/40'}`} aria-hidden="true" />}
      <Container className="relative pb-12 pt-6 sm:pb-16 sm:pt-8 lg:pb-20">
        <Breadcrumbs trail={trail} label={c.ui.breadcrumbHome} light={dark} />
        <div className={aside ? `grid items-center gap-10 lg:gap-14 ${wideAside ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]' : 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'}` : 'max-w-[52rem]'}>
          <div className="min-w-0">
            {kicker}
            <h1 className={`font-display text-[31px] font-extrabold leading-[1.16] tracking-[-0.02em] sm:text-[44px] lg:text-[48px] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h1>
            {lead && <p className={`mt-5 max-w-[62ch] text-[16.5px] leading-[1.7] sm:text-[18px] ${dark ? 'text-white/70' : 'text-ink-muted'}`}>{lead}</p>}
            {children}
          </div>
          {aside && <div className="min-w-0">{aside}</div>}
        </div>
        {below}
      </Container>
    </section>
  );
}

/** Small pill above the H1: icon + family label. */
export function Kicker({ icon, children, dark = false }: { icon?: ReactNode; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-5 inline-flex max-w-full items-center gap-2 rounded-full py-1 pr-3.5 ${icon ? 'pl-1' : 'pl-3.5'} text-[13px] font-semibold ring-1 ${dark ? 'bg-white/[0.06] text-white/85 ring-white/15' : 'bg-white text-ink ring-slate-200 shadow-sm'}`}>
      {icon && <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-accent/20 text-accent-300' : 'bg-brand-50 text-brand'}`}>{icon}</span>}
      <span className="truncate">{children}</span>
    </p>
  );
}
