import type { ReactNode } from 'react';
import { useLocale } from '../i18n/context';
import type { Crumb } from '../seo/head';
import { Breadcrumbs } from './Breadcrumbs';
import { Container, Eyebrow } from './ui';
import { AccentTail } from './brand/Highlight';
import { BrandGlow, BrandWaves } from './brand/Wave';

/**
 * Inner-page hero: breadcrumb, eyebrow, H1, lead, actions; optional visual on the right. `dark` for AI / technology pages.
 * `accent` highlights the end of the H1 in the brand gradient: number of last words (default 2, 0 = none) or an exact substring.
 */
export function PageHero({ trail, eyebrow, title, lead, children, aside, dark = false, accent = 2 }: { trail: Crumb[]; eyebrow?: string; title: string; lead?: string; children?: ReactNode; aside?: ReactNode; dark?: boolean; accent?: number | string }) {
  const { c } = useLocale();
  const heading = accent === 0 ? title
    : typeof accent === 'number' ? <AccentTail text={title} words={accent} light={dark} />
    : <AccentTail text={title} accent={accent} light={dark} />;
  return (
    <section className={`relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-10 ${dark ? 'bg-navy text-white' : 'bg-brand-gradient-soft'}`}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? 'bg-grid-dark' : 'bg-grid'} [mask-image:linear-gradient(to_bottom,black,transparent_75%)]`} aria-hidden="true" />
      <BrandGlow className={dark ? 'opacity-80' : 'opacity-70'} />
      <BrandWaves tone={dark ? 'dark' : 'light'} className="absolute inset-x-0 bottom-0 h-16 sm:h-24" />
      <Container className="relative">
        <Breadcrumbs trail={trail} label={c.ui.breadcrumbHome} light={dark} />
        <div className={aside ? 'grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]' : 'max-w-3xl'}>
          <div>
            {eyebrow && <Eyebrow light={dark}>{eyebrow}</Eyebrow>}
            <h1 className={`font-display text-[32px] font-extrabold leading-[1.14] tracking-tight sm:text-[48px] ${dark ? 'text-white' : 'text-ink'}`}>{heading}</h1>
            {lead && <p className={`mt-5 text-[17px] leading-relaxed sm:text-lg ${dark ? 'text-white/80' : 'text-ink-muted'}`}>{lead}</p>}
            {children && <div className="max-sm:[&_.flex-wrap>a]:flex-auto max-sm:[&_.flex-wrap>a]:justify-center">{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
