import type { ReactNode } from 'react';
import { useLocale } from '../../i18n/context';
import type { Crumb } from '../../seo/head';
import { Breadcrumbs } from '../Breadcrumbs';
import { Container } from '../ui';
import { BrandGlow, BrandWaves } from '../brand/Wave';
import { AccentTail } from '../brand/Highlight';

/**
 * Hero for module / industry / agent / technology pages (brand identity system).
 * Light: white → soft blue/teal wash, blurred brand glow, layered waves at the bottom, gradient accent on the H1 tail.
 * Dark (AI, security): deep navy with brand glow and dark waves. Decorative layers are aria-hidden and static.
 */
export function ProductHero({ trail, kicker, title, lead, children, aside, below, dark = false, wideAside = true, accent, accentWords = 2 }: {
  trail: Crumb[]; kicker?: ReactNode; title: string; lead?: string; children?: ReactNode; aside?: ReactNode; below?: ReactNode; dark?: boolean; wideAside?: boolean;
  /** Exact substring of `title` to render in the brand gradient (default: the last `accentWords` words). */
  accent?: string; accentWords?: number;
}) {
  const { c } = useLocale();
  return (
    <section className={`relative isolate overflow-hidden ${dark ? 'bg-navy text-white' : 'bg-white'}`}>
      {!dark && <div className="pointer-events-none absolute inset-0 -z-10 bg-brand-gradient-soft [mask-image:linear-gradient(to_bottom,rgba(0,0,0,.35),black_70%)]" aria-hidden="true" />}
      <div className={`pointer-events-none absolute inset-0 -z-10 ${dark ? 'bg-grid-dark' : 'bg-grid'} [mask-image:linear-gradient(to_bottom,black_10%,transparent_75%)]`} aria-hidden="true" />
      <BrandGlow className={`-z-10 ${dark ? 'opacity-60' : 'opacity-90'}`} />
      <BrandWaves tone={dark ? 'dark' : 'light'} className="absolute inset-x-0 bottom-0 -z-10 h-24 sm:h-32 lg:h-40" />
      <Container className="relative pb-16 pt-6 sm:pb-20 sm:pt-8 lg:pb-24">
        <Breadcrumbs trail={trail} label={c.ui.breadcrumbHome} light={dark} />
        <div className={aside ? `grid items-center gap-10 lg:gap-14 ${wideAside ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]' : 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'}` : 'max-w-[52rem]'}>
          <div className="min-w-0">
            {kicker}
            <h1 className={`font-display text-[31px] font-extrabold leading-[1.16] tracking-[-0.025em] sm:text-[44px] lg:text-[50px] ${dark ? 'text-white' : 'text-ink'}`}>
              <AccentTail text={title} words={accentWords} accent={accent} light={dark} />
            </h1>
            {lead && <p className={`mt-5 max-w-[62ch] text-[16.5px] leading-[1.7] sm:text-[18px] ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{lead}</p>}
            {children}
          </div>
          {aside && <div className="relative min-w-0">
            <div className={`pointer-events-none absolute -inset-6 -z-10 hidden rounded-[2.5rem] blur-2xl lg:block ${dark ? 'bg-accent-500/10' : 'bg-brand-gradient-vivid opacity-[0.12]'}`} aria-hidden="true" />
            {aside}
          </div>}
        </div>
        {below}
      </Container>
    </section>
  );
}

/** Eyebrow above the H1: short gradient bar, optional gradient icon tile, small caps label in accent-700 (accent-300 on dark). */
export function Kicker({ icon, children, dark = false }: { icon?: ReactNode; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-5 flex max-w-full items-center gap-2.5 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] ${dark ? 'text-accent-300' : 'text-accent-700'}`}>
      <span className="h-[3px] w-8 shrink-0 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />
      {icon && <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white shadow-glow">{icon}</span>}
      <span className="min-w-0 leading-snug">{children}</span>
    </p>
  );
}
