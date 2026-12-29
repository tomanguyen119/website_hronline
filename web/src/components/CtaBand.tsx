import { Check, Mail, Phone } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Container, Eyebrow, LinkButton } from './ui';
import { CallbackForm } from './CallbackForm';
import { AccentTail } from './brand/Highlight';
import { BrandWaves } from './brand/Wave';

/** Closing call-to-action used at the end of every content page. */
export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const { c, path } = useLocale();
  const { phone, email } = site.contact;
  const chip = 'inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/[0.06] px-4 text-[15px] font-medium text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/20';
  return (
    <section className="relative overflow-hidden bg-navy py-12 pb-20 text-white sm:py-24 sm:pb-36" aria-labelledby="cta-band-title">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-20 sm:h-28" />
      <Container className="relative">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <Eyebrow light>{c.ui.ctaBand.eyebrow}</Eyebrow>
            <h2 id="cta-band-title" className="text-h2 font-bold"><AccentTail text={title ?? c.ui.ctaBand.title} words={2} light /></h2>
            <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-white/85 sm:text-[17px]">{text ?? c.ui.ctaBand.text}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px] font-medium text-white/90">
              {c.ui.ctaBand.points.map(p => <li key={p} className="flex items-center gap-2"><span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-300/25 text-accent-300"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}
            </ul>
            {/* Phones: the sticky bar already carries both buttons, so the band leads with the call-back form. */}
            <div className="mt-7 flex flex-wrap gap-3 max-sm:hidden">
              <LinkButton to={path('consultation')} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('demo')} variant="white" size="lg" event="click_demo">{c.ui.cta.demo}</LinkButton>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 sm:mt-6 sm:gap-y-3">
              {phone && <a className={chip} href={telHref(phone)} onClick={() => track('click_phone', { placement: 'cta_band' })}><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.hotline} {phone}</a>}
              {email && <a className={`${chip} max-sm:hidden`} href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'cta_band' })}><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{email}</a>}
            </div>
          </div>
          <div className="relative"><CallbackForm placement="cta_band" layout="row-xl" /></div>
        </div>
      </Container>
    </section>
  );
}
