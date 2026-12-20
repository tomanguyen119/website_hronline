import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, MessageSquareText, Phone } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';

/** Fixed bottom bar on small screens: call, demo, consultation. */
export function MobileCtaBar({ hidden = false }: { hidden?: boolean }) {
  const { c, path } = useLocale();
  if (hidden) return null;
  const phone = site.contact.phone;
  const cell = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[12.5px] font-semibold';
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(11,27,51,0.08)] backdrop-blur lg:hidden">
      {phone && <a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'mobile_bar' })} className={`${cell} text-brand`}><Phone className="h-5 w-5" aria-hidden="true" />{c.ui.mobileBar.call}</a>}
      <Link to={path('demo')} onClick={() => track('click_demo', { placement: 'mobile_bar' })} className={`${cell} text-brand`}><CalendarCheck className="h-5 w-5" aria-hidden="true" />{c.ui.mobileBar.demo}</Link>
      <Link to={path('consultation')} onClick={() => track('click_consultation', { placement: 'mobile_bar' })} className={`${cell} m-1.5 rounded-lg bg-brand text-white`}><MessageSquareText className="h-5 w-5" aria-hidden="true" />{c.ui.mobileBar.consult}</Link>
    </div>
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
    <div className={`fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2 transition-all duration-300 motion-reduce:transition-none lg:flex ${shown ? 'translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'}`}>
      {phone && (
        <a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'floating' })} title={c.ui.floating.call}
          className="inline-flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 text-[14px] font-semibold text-ink shadow-float ring-1 ring-slate-200 hover:text-brand">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-700 text-white"><Phone className="h-4 w-4" aria-hidden="true" /></span>{phone}
        </a>
      )}
      <Link to={path('consultation')} onClick={() => track('click_consultation', { placement: 'floating' })}
        className="inline-flex items-center gap-2 rounded-full bg-brand py-2.5 pl-3 pr-4 text-[14px] font-semibold text-white shadow-float hover:bg-brand-700">
        <MessageSquareText className="h-4 w-4" aria-hidden="true" />{c.ui.floating.consult}
      </Link>
    </div>
  );
}
