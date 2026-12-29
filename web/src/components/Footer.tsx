import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import { industryKeys } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { navKnowledgeLinks } from './knowledgeLinks';
import { Container } from './ui';
import { BrandWaves } from './brand/Wave';

/**
 * A footer link column. Desktop (lg+): heading + list, always open. Phones/tablets: a disclosure button (aria-expanded) that
 * shows the list; closed lists stay in the HTML (display:none), so every link is still in the prerendered page.
 */
function FooterCol({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-white/10 lg:border-0">
      <h2 className="mb-4 hidden text-eyebrow font-semibold uppercase text-white/55 lg:block">{title}</h2>
      <h2 className="lg:hidden">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(o => !o)}
          className="flex min-h-[52px] w-full items-center justify-between text-left text-eyebrow font-semibold uppercase text-white/75">
          {title}<ChevronDown className={`h-5 w-5 text-accent-300 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h2>
      <ul id={id} className={`${open ? 'grid' : 'hidden'} grid-cols-1 pb-3 sm:grid-cols-2 sm:gap-x-6 lg:block lg:space-y-2.5 lg:pb-0`}>
        {children}
      </ul>
    </div>
  );
}

export function Footer() {
  const { c, locale, path } = useLocale();
  const f = c.ui.footer;
  const { phone, tel, email } = site.contact;
  const link = 'inline-flex min-h-[44px] items-center lg:min-h-0 text-[14px] text-white/70 transition-colors hover:text-white';
  const more = 'inline-flex min-h-[44px] items-center lg:min-h-0 text-[14px] font-semibold text-accent-300 transition-colors hover:text-white';
  const features = moduleGroups.flatMap(g => g.keys).slice(0, 10);
  const kLinks = navKnowledgeLinks(locale);
  const fd = site.founder;
  const kTitle = locale === 'vi' ? 'Kiến thức' : 'Knowledge';
  const founderLine = locale === 'vi' ? 'Xây dựng từ thực tiễn nhân sự Việt Nam, hướng ra thế giới.' : 'Built from the reality of Vietnamese HR, for the world.';
  return (
    <footer className="relative overflow-hidden bg-navy-900 pb-28 pt-12 text-white sm:pt-20 lg:pb-10">
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 opacity-60" />
      <Container className="relative">
        <div className="grid gap-0 max-lg:[&>div:last-child]:border-b max-lg:[&>div:last-child]:border-white/10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div className="pb-6 lg:pb-0">
            <Logo inverted height={30} />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75 lg:mt-5">{f.tagline}</p>
            <p className="mt-2 text-[14px] font-semibold text-accent-300">{site.tagline}</p>
            <ul className="mt-5 text-[14px] lg:mt-6 lg:space-y-2.5">
              {phone && <li><a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'footer' })} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.hotline}: <strong className="font-semibold text-white">{phone}</strong></a></li>}
              {tel && <li><a href={telHref(tel)} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{f.tel}: {tel}</a></li>}
              {email && <li><a href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'footer' })} className="inline-flex min-h-[44px] items-center gap-2 text-white/80 lg:min-h-0 transition-colors hover:text-accent-300"><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{email}</a></li>}
            </ul>
          </div>
          <FooterCol id="fc-1" title={f.features}>
              {features.map(k => <li key={k}><Link className={link} to={path(`solution:${k}`)}>{c.solutions[k].name}</Link></li>)}
              <li><Link className={more} to={path('features')}>{c.ui.nav.allFeatures} →</Link></li>
          </FooterCol>
          <FooterCol id="fc-2" title={f.industries}>
              {industryKeys.slice(0, 8).map(k => <li key={k}><Link className={link} to={path(`industry:${k}`)}>{c.industries[k].name}</Link></li>)}
              <li><Link className={more} to={path('industries')}>{c.ui.nav.allIndustries} →</Link></li>
          </FooterCol>
          <FooterCol id="fc-3" title={kTitle}>
              {kLinks.map(k => <li key={k.key}><Link className={link} to={path(k.id) + k.hash}>{k.label}</Link></li>)}
              <li><Link className={link} to={path('resources')}>{c.ui.nav.freeResources}</Link></li>
          </FooterCol>
          <FooterCol id="fc-4" title={f.company}>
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
          </FooterCol>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:flex-nowrap sm:gap-4 sm:p-5 lg:mt-12">
          {fd.photo && <img src={fd.photo.replace('-800.webp', '-400.webp')} width={56} height={56} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-white/15" />}
          <p className="min-w-0 flex-1 text-[14px] leading-relaxed text-white/75"><span className="font-semibold text-white">{fd.name} – {fd.title[locale]}</span><span className="mx-2 hidden text-white/30 sm:inline">·</span><span className="block sm:inline">{founderLine}</span></p>
          <Link to={path('about')} className="inline-flex min-h-[44px] basis-full items-center pl-[72px] text-[14px] font-semibold text-accent-300 hover:text-white sm:ml-auto sm:basis-auto sm:pl-0">{c.ui.nav.about} →</Link>
        </div>
        <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-3 lg:mt-10 lg:pt-8">
          {site.offices.map(o => (
            <p key={o.vi} className="flex gap-2 text-[13.5px] leading-relaxed text-white/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</p>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-1 border-t border-white/10 pt-5 text-[13px] sm:gap-3 lg:mt-8 lg:pt-6 text-white/65 sm:flex-row sm:items-center sm:justify-between">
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
