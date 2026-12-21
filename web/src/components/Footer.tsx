import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import { industryKeys } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { Container } from './ui';
import { BrandWaves } from './brand/Wave';

export function Footer() {
  const { c, locale, path } = useLocale();
  const f = c.ui.footer;
  const { phone, tel, email } = site.contact;
  const link = 'text-[14px] text-white/70 transition-colors hover:text-accent-300';
  const head = 'mb-4 flex items-center gap-2 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-white before:h-1 before:w-4 before:rounded-full before:bg-brand-gradient-vivid';
  const more = 'font-display text-[14px] font-semibold text-accent-300 transition-colors hover:text-white';
  const features = moduleGroups.flatMap(g => g.keys).slice(0, 12);
  return (
    <footer className="relative overflow-hidden bg-navy-900 pb-24 pt-24 text-white sm:pt-28 lg:pb-10">
      <BrandWaves tone="dark" flip className="absolute inset-x-0 top-0 h-16 opacity-70 sm:h-20" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[26rem] w-[26rem] rounded-full bg-brand-600/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[22rem] w-[22rem] rounded-full bg-accent-500/10 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo inverted height={30} />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">{f.tagline}</p>
            <p className="mt-2 font-display text-[14px] font-semibold"><span className="text-gradient-light">{site.tagline}</span></p>
            <ul className="mt-6 space-y-2.5 text-[14px]">
              {phone && <li><a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'footer' })} className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.hotline}: <strong className="font-semibold text-white">{phone}</strong></a></li>}
              {tel && <li><a href={telHref(tel)} className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-accent-300"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.tel}: {tel}</a></li>}
              {email && <li><a href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'footer' })} className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-accent-300"><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{email}</a></li>}
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.features}</h2>
            <ul className="space-y-2.5">
              {features.map(k => <li key={k}><Link className={link} to={path(`solution:${k}`)}>{c.solutions[k].name}</Link></li>)}
              <li><Link className={more} to={path('features')}>{c.ui.nav.allFeatures} →</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.industries}</h2>
            <ul className="space-y-2.5">
              {industryKeys.slice(0, 9).map(k => <li key={k}><Link className={link} to={path(`industry:${k}`)}>{c.industries[k].name}</Link></li>)}
              <li><Link className={more} to={path('industries')}>{c.ui.nav.allIndustries} →</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.company}</h2>
            <ul className="space-y-2.5">
              <li><Link className={link} to={path('product')}>{c.ui.nav.productOverview}</Link></li>
              <li><Link className={link} to={path('ai-agents')}>{c.ui.nav.agents}</Link></li>
              <li><Link className={link} to={path('pricing')}>{c.ui.nav.pricing}</Link></li>
              <li><Link className={link} to={path('customers')}>{c.ui.nav.customers}</Link></li>
              <li><Link className={link} to={path('security')}>{c.ui.nav.security}</Link></li>
              <li><Link className={link} to={path('architecture')}>{c.ui.nav.architecture}</Link></li>
              <li><Link className={link} to={path('insights')}>{c.ui.nav.insights}</Link></li>
              <li><Link className={link} to={path('resources')}>{c.ui.nav.freeResources}</Link></li>
              <li><Link className={link} to={path('about')}>{c.ui.nav.about}</Link></li>
              <li><Link className={link} to={path('consultation')}>{c.ui.nav.contact}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
          {site.offices.map(o => (
            <p key={o.vi} className="flex gap-2 text-[13.5px] leading-relaxed text-white/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HROnline. {f.rights}</p>
          <p className="flex items-center gap-5">
            <span>{f.poweredBy} <span className="font-semibold text-white/80">{site.developer}</span></span>
            <Link to={path('privacy')} className="transition-colors hover:text-accent-300">{f.privacy}</Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
