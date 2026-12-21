import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, MessageSquareText, Phone } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';

/** Fixed bottom bar on small screens: square call button, consultation (outline), book a demo (filled). */
export function MobileCtaBar({ hidden = false }: { hidden?: boolean }) {
  const { c, path } = useLocale();
  if (hidden) return null;
  const phone = site.contact.phone;
  const btn = 'flex h-12 min-w-0 flex-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 font-display text-[14px] font-semibold leading-tight';
  const label = (full: string, short: string) => <><span className="max-[359px]:hidden">{full}</span><span className="hidden max-[359px]:inline">{short}</span></>;
  return (
    <aside aria-label={c.ui.floating.label} className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-6px_rgba(30,58,138,0.18)] backdrop-blur lg:hidden">
      {phone && (
        <a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'mobile_bar' })} aria-label={`${c.ui.floating.call} ${phone}`} title={`${c.ui.floating.call} ${phone}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-brand-700 ring-1 ring-brand-200 transition-colors hover:bg-brand-50">
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      )}
      <Link to={path('consultation')} onClick={() => track('click_consultation', { placement: 'mobile_bar' })} className={`${btn} text-ink ring-1 ring-slate-300 hover:ring-brand-300`}>
        <MessageSquareText className="h-[18px] w-[18px] shrink-0 text-brand-600 max-[399px]:hidden" aria-hidden="true" />{label(c.ui.mobileBar.consult, c.ui.mobileBar.consultShort)}
      </Link>
      <Link to={path('demo')} onClick={() => track('click_demo', { placement: 'mobile_bar' })} className={`${btn} btn-gradient text-white shadow-glow`}>
        <CalendarCheck className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />{label(c.ui.mobileBar.demo, c.ui.mobileBar.demoShort)}
      </Link>
    </aside>
  );
}

/** Desktop floating contact button (bottom right): hotline + consultation. Hidden on form pages. */
export function FloatingCta({ hidden = false }: { hidden?: boolean }) {
  const { c, path } = useLocale();
  // Appears once the visitor has scrolled past the first screen, so it never covers the hero.
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const on = () => setShown(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (hidden) return null;
  const phone = site.contact.phone;
  return (
    <aside aria-label={c.ui.floating.label} className={`fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2 transition-all duration-300 motion-reduce:transition-none lg:flex ${shown ? 'translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'}`}>
      {phone && (
        <a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'floating' })} title={c.ui.floating.call}
          className="inline-flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 font-display text-[14px] font-semibold text-ink shadow-float ring-1 ring-brand-100 transition-colors hover:text-brand-700">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient-vivid text-white"><Phone className="h-4 w-4" aria-hidden="true" /></span>{phone}
        </a>
      )}
      <Link to={path('consultation')} onClick={() => track('click_consultation', { placement: 'floating' })}
        className="btn-gradient inline-flex items-center gap-2 rounded-full py-2.5 pl-3.5 pr-4 font-display text-[14px] font-semibold text-white shadow-glow">
        <MessageSquareText className="h-4 w-4" aria-hidden="true" />{c.ui.floating.consult}
      </Link>
    </aside>
  );
}
