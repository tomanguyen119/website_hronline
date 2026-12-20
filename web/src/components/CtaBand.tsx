import { Mail, Phone } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Container, Eyebrow, LinkButton } from './ui';
import { CallbackForm } from './CallbackForm';

/** Closing call-to-action used at the end of every content page. */
export function CtaBand({ title, text }: { title?: string; text?: string }) {
  const { c, path } = useLocale();
  const { phone, email } = site.contact;
  const chip = 'inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-white/80 hover:text-white';
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20" aria-labelledby="cta-band-title">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
      <Container className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow light>{c.ui.ctaBand.eyebrow}</Eyebrow>
            <h2 id="cta-band-title" className="font-display text-[28px] font-bold leading-tight sm:text-[38px]">{title ?? c.ui.ctaBand.title}</h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/70">{text ?? c.ui.ctaBand.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to={path('consultation')} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('demo')} variant="white" size="lg" event="click_demo">{c.ui.cta.demo}</LinkButton>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {phone && <a className={chip} href={telHref(phone)} onClick={() => track('click_phone', { placement: 'cta_band' })}><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.hotline} {phone}</a>}
              {email && <a className={chip} href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'cta_band' })}><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{email}</a>}
            </div>
          </div>
          <CallbackForm placement="cta_band" />
        </div>
      </Container>
    </section>
  );
}
