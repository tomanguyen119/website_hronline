import type { ReactNode } from 'react';
import { useLocale } from '../../i18n/context';
import type { Crumb } from '../../seo/head';
import { Breadcrumbs } from '../Breadcrumbs';
import { Container } from '../ui';
import { BrandWaves } from '../brand/Wave';

/**
 * Hero for product, module, industry, agent and technology pages (v3, matches the Home bands):
 * breadcrumb, eyebrow, one large H1 (no gradient text), lead, CTAs, optional illustrative aside.
 * Light: tint wash with the brand wave. Dark: navy with dark waves. Decorative layers are aria-hidden.
 * `accent` / `accentWords` are accepted for compatibility and ignored (one accent per block: the eyebrow).
 */
export function ProductHero({ trail, kicker, title, lead, children, aside, below, dark = false, wideAside = true }: {
  trail: Crumb[]; kicker?: ReactNode; title: string; lead?: string; children?: ReactNode; aside?: ReactNode; below?: ReactNode; dark?: boolean; wideAside?: boolean;
  accent?: string; accentWords?: number;
}) {
  const { c } = useLocale();
  return (
    <section className={`relative isolate overflow-hidden ${dark ? 'bg-navy text-white' : 'bg-tint'}`}>
      {dark
        ? <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-dark [mask-image:linear-gradient(to_bottom,black_10%,transparent_75%)]" aria-hidden="true" />
        : <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />}
      {dark && <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.22),transparent)]" aria-hidden="true" />}
      <BrandWaves tone={dark ? 'dark' : 'light'} className="absolute inset-x-0 bottom-0 -z-10 h-24 sm:h-32" />
      <Container className="relative pb-16 pt-6 sm:pb-24 sm:pt-8">
        <Breadcrumbs trail={trail} label={c.ui.breadcrumbHome} light={dark} />
        <div className={aside ? `grid items-center gap-12 lg:gap-14 ${wideAside ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]' : 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'}` : 'max-w-[54rem]'}>
          <div className="min-w-0">
            {kicker}
            <h1 className={`text-[clamp(2rem,1.35rem+2.5vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.03em] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h1>
            {lead && <p className={`mt-6 max-w-[60ch] text-[17px] leading-relaxed sm:text-[18px] ${dark ? 'text-white/80' : 'text-ink-muted'}`}>{lead}</p>}
            {children}
          </div>
          {aside && <div className="relative min-w-0">{aside}</div>}
        </div>
        {below}
      </Container>
    </section>
  );
}

/** Eyebrow above the H1 (same pattern as the Home bands), with an optional small icon tile. */
export function Kicker({ icon, children, dark = false }: { icon?: ReactNode; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-5 flex max-w-full items-center gap-2.5 text-eyebrow font-semibold uppercase ${dark ? 'text-accent-300' : 'text-accent-700'}`}>
      {icon
        ? <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${dark ? 'bg-white/10 text-accent-300' : 'bg-white text-brand-700 ring-1 ring-brand-100'}`}>{icon}</span>
        : <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? 'bg-accent-300' : 'bg-accent-500'}`} aria-hidden="true" />}
      <span className="min-w-0 leading-snug">{children}</span>
    </p>
  );
}
