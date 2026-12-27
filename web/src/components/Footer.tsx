import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import { industryKeys } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { navKnowledgeLinks } from './knowledgeLinks';
import { Container } from './ui';
import { BrandWaves } from './brand/Wave';

export function Footer() {
  const { c, locale, path } = useLocale();
  const f = c.ui.footer;
  const { phone, tel, email } = site.contact;
  const link = 'inline-flex min-h-[44px] items-center lg:min-h-0 text-[14px] text-white/70 transition-colors hover:text-white';
  const head = 'mb-2 lg:mb-4 text-eyebrow font-semibold uppercase text-white/55';
  const more = 'inline-flex min-h-[44px] items-center lg:min-h-0 text-[14px] font-semibold text-accent-300 transition-colors hover:text-white';
  const features = moduleGroups.flatMap(g => g.keys).slice(0, 10);
  const kLinks = navKnowledgeLinks(locale);
  const fd = site.founder;
  const kTitle = locale === 'vi' ? 'Kiến thức' : 'Knowledge';
  const founderLine = locale === 'vi' ? 'Xây dựng từ thực tiễn nhân sự Việt Nam, hướng ra thế giới.' : 'Built from the reality of Vietnamese HR, for the world.';
  return (
    <footer className="relative overflow-hidden bg-navy-900 pb-28 pt-16 text-white sm:pt-20 lg:pb-10">
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 opacity-60" />
      <Container className="relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div>
            <Logo inverted height={30} />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">{f.tagline}</p>
            <p className="mt-2 text-[14px] font-semibold text-accent-300">{site.tagline}</p>
            <ul className="mt-5 text-[14px] lg:mt-6 lg:space-y-2.5">
              {phone && <li><a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'footer' })} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.hotline}: <strong className="font-semibold text-white">{phone}</strong></a></li>}
              {tel && <li><a href={telHref(tel)} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.tel}: {tel}</a></li>}
              {email && <li><a href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'footer' })} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{email}</a></li>}
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.features}</h2>
            <ul className="lg:space-y-2.5">
              {features.map(k => <li key={k}><Link className={link} to={path(`solution:${k}`)}>{c.solutions[k].name}</Link></li>)}
              <li><Link className={more} to={path('features')}>{c.ui.nav.allFeatures} →</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.industries}</h2>
            <ul className="lg:space-y-2.5">
              {industryKeys.slice(0, 8).map(k => <li key={k}><Link className={link} to={path(`industry:${k}`)}>{c.industries[k].name}</Link></li>)}
              <li><Link className={more} to={path('industries')}>{c.ui.nav.allIndustries} →</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={head}>{kTitle}</h2>
            <ul className="lg:space-y-2.5">
              {kLinks.map(k => <li key={k.key}><Link className={link} to={path(k.id) + k.hash}>{k.label}</Link></li>)}
              <li><Link className={link} to={path('resources')}>{c.ui.nav.freeResources}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={head}>{f.company}</h2>
            <ul className="lg:space-y-2.5">
              <li><Link className={link} to={path('product')}>{c.ui.nav.productOverview}</Link></li>
              <li><Link className={link} to={path('ai-agents')}>{c.ui.nav.agents}</Link></li>
              <li><Link className={link} to={path('pricing')}>{c.ui.nav.pricing}</Link></li>
              <li><Link className={link} to={path('customers')}>{c.ui.nav.customers}</Link></li>
              <li><Link className={link} to={path('security')}>{c.ui.nav.security}</Link></li>
              <li><Link className={link} to={path('architecture')}>{c.ui.nav.architecture}</Link></li>
              <li><Link className={link} to={path('about')}>{c.ui.nav.about}</Link></li>
              <li><Link className={link} to={path('partners')}>{c.ui.nav.partners}</Link></li>
              <li><Link className={link} to={path('consultation')}>{c.ui.nav.contact}</Link></li>
              <li><Link className={link} to={path('demo')}>{c.ui.cta.demo}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:flex-row sm:items-center">
          {fd.photo && <img src={fd.photo.replace('-800.webp', '-400.webp')} width={56} height={56} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white/15" />}
          <p className="text-[14px] leading-relaxed text-white/75"><span className="font-semibold text-white">{fd.name} – {fd.title[locale]}</span><span className="mx-2 hidden text-white/30 sm:inline">·</span><span className="block sm:inline">{founderLine}</span></p>
          <Link to={path('about')} className="inline-flex min-h-[44px] items-center text-[14px] font-semibold text-accent-300 hover:text-white sm:ml-auto">{c.ui.nav.about} →</Link>
        </div>
        <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
          {site.offices.map(o => (
            <p key={o.vi} className="flex gap-2 text-[13.5px] leading-relaxed text-white/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HROnline. {f.rights}</p>
          <p className="flex items-center gap-5">
            <span>{f.poweredBy} <span className="font-semibold text-white/80">{site.developer}</span></span>
            <Link to={path('privacy')} className="inline-flex min-h-[44px] items-center transition-colors hover:text-accent-300">{f.privacy}</Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
