import type { ReactNode } from 'react';
import { useLocale } from '../i18n/context';
import type { Crumb } from '../seo/head';
import { Breadcrumbs } from './Breadcrumbs';
import { Container, Eyebrow } from './ui';

/** Inner-page hero: breadcrumb, eyebrow, H1, lead, actions; optional visual on the right. `dark` for AI / technology pages. */
export function PageHero({ trail, eyebrow, title, lead, children, aside, dark = false }: { trail: Crumb[]; eyebrow?: string; title: string; lead?: string; children?: ReactNode; aside?: ReactNode; dark?: boolean }) {
  const { c } = useLocale();
  return (
    <section className={`relative overflow-hidden border-b pb-14 pt-8 sm:pb-20 sm:pt-10 ${dark ? 'border-white/5 bg-navy text-white' : 'border-slate-200 bg-canvas'}`}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? 'bg-grid-dark' : 'bg-grid'} [mask-image:linear-gradient(to_bottom,black,transparent_85%)]`} aria-hidden="true" />
      <Container className="relative">
        <Breadcrumbs trail={trail} label={c.ui.breadcrumbHome} light={dark} />
        <div className={aside ? 'grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]' : 'max-w-3xl'}>
          <div>
            {eyebrow && <Eyebrow light={dark}>{eyebrow}</Eyebrow>}
            <h1 className={`font-display text-[32px] font-extrabold leading-[1.14] tracking-tight sm:text-[46px] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h1>
            {lead && <p className={`mt-5 text-[17px] leading-relaxed sm:text-lg ${dark ? 'text-white/70' : 'text-ink-muted'}`}>{lead}</p>}
            {children}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
