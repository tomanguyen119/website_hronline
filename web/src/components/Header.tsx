import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Building2, ChevronDown, Download, Globe, LayoutGrid, Menu, Network, ShieldCheck, X } from 'lucide-react';
import { agentKeys, industryKeys, alternatePath, matchPath } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { agentCard } from '../content/agentCard';
import { agentIcons } from './agentIcons';
import { useLocale } from '../i18n/context';
import { loadContent, sectionsFor } from '../content';
import { site } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { LinkButton } from './ui';
import { SolutionIcon } from './icons';

type MenuId = 'product' | 'industries' | 'resources' | null;

export function Header() {
  const { c, locale, path } = useLocale();
  const { pathname } = useLocation();
  const [open, setOpen] = useState<MenuId>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const other = locale === 'vi' ? 'en' : 'vi';
  const n = c.ui.nav;

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; }, [mobile]);

  const current = matchPath(pathname)?.page;
  const isActive = (...kinds: string[]) => !!current && kinds.includes(current.kind);
  const navLink = (active: boolean) => `whitespace-nowrap rounded-md px-2.5 py-2 text-[14.5px] font-medium transition-colors hover:text-brand ${active ? 'text-brand' : 'text-ink'}`;
  const toggle = (m: MenuId) => setOpen(o => (o === m ? null : m));
  const trigger = (m: Exclude<MenuId, null>, label: string, active: boolean) => (
    <button type="button" aria-expanded={open === m} aria-controls={`menu-${m}`} onClick={() => toggle(m)}
      className={`inline-flex items-center gap-1 ${navLink(active || open === m)}`}>
      {label}<ChevronDown className={`h-4 w-4 opacity-70 transition-transform ${open === m ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  );
  const preloadOther = () => void loadContent(other, sectionsFor(matchPath(pathname)?.page.kind)).catch(() => {});
  const langLink = (
    <Link to={alternatePath(pathname, other)} hrefLang={other} title={c.ui.switchLabel}
      onClick={() => track('switch_language', { to: other })}
      onMouseEnter={preloadOther} onFocus={preloadOther} onTouchStart={preloadOther}
      className="inline-flex items-center gap-1.5 rounded-md px-2 py-2 text-[13.5px] font-semibold text-ink-muted hover:text-brand">
      <Globe className="h-4 w-4" aria-hidden="true" />{other.toUpperCase()}<span className="sr-only" lang={other}> – {c.ui.switchTo}</span>
    </Link>
  );
  const resourceLinks = [
    { id: 'insights', label: n.insights, desc: n.insightsDesc, Icon: BookOpen },
    { id: 'resources', label: n.freeResources, desc: n.freeResourcesDesc, Icon: Download },
    { id: 'security', label: n.security, desc: n.securityDesc, Icon: ShieldCheck },
    { id: 'architecture', label: n.architecture, desc: n.architectureDesc, Icon: Network },
    { id: 'about', label: n.about, desc: n.aboutDesc, Icon: Building2 },
  ];
  const panel = 'absolute top-full mt-2 rounded-xl border border-slate-200 bg-white shadow-xl';

  return (
    <header className={`sticky top-0 z-50 border-b transition-shadow ${mobile ? 'bg-white' : 'bg-white/95 backdrop-blur'} ${scrolled ? 'border-slate-200 shadow-[0_1px_12px_rgba(11,27,51,0.06)]' : 'border-slate-100'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow">{c.ui.skip}</a>
      <div className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-4 px-5 sm:px-8">
        <Link to={path('home')} className="shrink-0 rounded" aria-label={`HROnline – ${n.home}`}>
          <Logo height={26} />
        </Link>

        <nav ref={navRef} aria-label={n.main} className="relative hidden lg:block">
          <ul className="flex items-center">
            <li>{trigger('product', n.product, isActive('product', 'features', 'solution'))}</li>
            <li>{trigger('industries', n.industries, isActive('industries', 'industry'))}</li>
            <li><Link to={path('ai-agents')} className={navLink(isActive('agents', 'agent'))}>{n.agents}</Link></li>
            <li><Link to={path('pricing')} onClick={() => track('click_pricing', { placement: 'header' })} className={navLink(isActive('pricing', 'quote'))}>{n.pricing}</Link></li>
            <li><Link to={path('customers')} className={navLink(isActive('customers', 'story'))}>{n.customers}</Link></li>
            <li>{trigger('resources', n.resources, isActive('insights', 'category', 'article', 'resources', 'security', 'architecture', 'about'))}</li>
          </ul>

          {open === 'product' && (
            <div id="menu-product" className="fixed left-1/2 top-[68px] mt-1 max-h-[calc(100vh-84px)] w-[min(1200px,calc(100vw-48px))] -translate-x-1/2 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="grid grid-cols-[1fr_300px]">
                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                    <Link to={path('product')} className="group flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white"><LayoutGrid className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-[15px] font-bold text-ink group-hover:text-brand">{n.productOverview}</span><span className="block text-[13px] text-ink-muted">{n.productOverviewDesc}</span></span>
                    </Link>
                    <Link to={path('features')} className="text-[13.5px] font-semibold text-brand hover:underline">{n.allFeatures} →</Link>
                  </div>
                  <div className="grid grid-cols-5 gap-5">
                    {moduleGroups.map(g => (
                      <div key={g.id}>
                        <p className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink-soft">{c.ui.groups[g.id].title}</p>
                        <ul className="space-y-0.5">
                          {g.keys.map(k => (
                            <li key={k}><Link to={path(`solution:${k}`)} className="-mx-2 flex items-center gap-2 rounded-md px-2 py-1.5 text-[13.5px] font-medium text-ink hover:bg-canvas hover:text-brand">
                              <SolutionIcon k={k} className="h-4 w-4 shrink-0 text-brand" />{c.solutions[k].name}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-r-xl bg-navy p-5 text-white">
                  <p className="flex items-center justify-between pb-2">
                    <Link to={path('ai-agents')} className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-300 hover:text-white">{n.agents}</Link>
                    <Link to={path('ai-agents')} className="text-[12.5px] font-semibold text-white/70 hover:text-white">{n.allAgents} →</Link>
                  </p>
                  <ul className="space-y-0.5">
                    {agentKeys.map(k => { const ag = agentCard(c, k); const I = agentIcons[ag.icon]; return (
                      <li key={k}><Link to={path(`agent:${k}`)} className="flex items-center gap-2 rounded-md px-2 py-1 text-[13px] text-white/80 hover:bg-white/10 hover:text-white"><I className="h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" /><span className="line-clamp-1">{ag.name}</span></Link></li>
                    ); })}
                  </ul>
                </div>
              </div>
            </div>
          )}
          {open === 'industries' && (
            <div id="menu-industries" className={`${panel} left-0 w-[560px] p-3`}>
              <ul className="grid grid-cols-2 gap-0.5">
                {industryKeys.map(k => <li key={k}><Link to={path(`industry:${k}`)} className="block rounded-md px-3 py-2 text-[14px] font-medium text-ink hover:bg-canvas hover:text-brand">{c.industries[k].name}</Link></li>)}
              </ul>
              <Link to={path('industries')} className="mt-1 block rounded-md border-t border-slate-100 px-3 pb-1 pt-3 text-[14px] font-semibold text-brand hover:underline">{n.allIndustries} →</Link>
            </div>
          )}
          {open === 'resources' && (
            <div id="menu-resources" className={`${panel} right-0 w-[380px] p-2`}>
              <ul>
                {resourceLinks.map(({ id, label, desc, Icon }) => (
                  <li key={id}><Link to={path(id)} className="flex items-start gap-3 rounded-lg p-3 hover:bg-canvas">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                    <span><span className="block text-[14.5px] font-semibold text-ink">{label}</span><span className="block text-[13px] text-ink-muted">{desc}</span></span>
                  </Link></li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          <span className="hidden xl:inline-flex">{langLink}</span>
          {site.appUrl && <a href={site.appUrl} className="hidden px-2 text-[14px] font-medium text-ink-muted hover:text-brand xl:inline" rel="noopener">{n.signIn}</a>}
          <LinkButton to={path('demo')} variant="outline" size="sm" event="click_demo" className="hidden whitespace-nowrap xl:inline-flex">{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('consultation')} variant="primary" size="sm" event="click_consultation" className="whitespace-nowrap">{c.ui.cta.consult}</LinkButton>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {langLink}
          <LinkButton to={path('consultation')} variant="primary" size="sm" event="click_consultation" className="ml-1 hidden whitespace-nowrap md:inline-flex">{c.ui.cta.consult}</LinkButton>
          <button type="button" onClick={() => setMobile(m => !m)} aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? n.close : n.menu} className="rounded-md p-2 text-ink">
            {mobile ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobile && (
        <nav id="mobile-menu" aria-label={n.main} className="fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-28 pt-3 lg:hidden">
          <details className="group border-b border-slate-100 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold text-ink">{n.product}<ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <Link to={path('product')} className="mb-2 block rounded-md bg-canvas px-3 py-2.5 text-[15px] font-semibold text-brand">{n.productOverview}</Link>
            {moduleGroups.map(g => (
              <div key={g.id} className="pb-2">
                <p className="px-1 pb-1 pt-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink-soft">{c.ui.groups[g.id].title}</p>
                <ul className="grid grid-cols-2 gap-0.5">
                  {g.keys.map(k => <li key={k}><Link to={path(`solution:${k}`)} className="flex items-center gap-2 rounded-md px-1 py-2 text-[14.5px] text-ink"><SolutionIcon k={k} className="h-4 w-4 shrink-0 text-brand" />{c.solutions[k].name}</Link></li>)}
                </ul>
              </div>
            ))}
            <Link to={path('features')} className="block px-1 pb-3 text-[14.5px] font-semibold text-brand">{n.allFeatures} →</Link>
          </details>
          <details className="group border-b border-slate-100 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold text-ink">{n.industries}<ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <ul className="grid grid-cols-1 gap-0.5 pb-3 sm:grid-cols-2">
              {industryKeys.map(k => <li key={k}><Link to={path(`industry:${k}`)} className="block rounded-md px-1 py-2 text-[14.5px] text-ink">{c.industries[k].name}</Link></li>)}
              <li><Link to={path('industries')} className="block px-1 py-2 text-[14.5px] font-semibold text-brand">{n.allIndustries} →</Link></li>
            </ul>
          </details>
          <ul className="border-b border-slate-100 py-1">
            <li><Link to={path('ai-agents')} className="block py-3 text-[16px] font-semibold text-ink">{n.agents}</Link></li>
            <li><Link to={path('pricing')} className="block py-3 text-[16px] font-semibold text-ink">{n.pricing}</Link></li>
            <li><Link to={path('customers')} className="block py-3 text-[16px] font-semibold text-ink">{n.customers}</Link></li>
          </ul>
          <p className="px-1 pb-1 pt-4 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink-soft">{n.resources}</p>
          <ul>
            {resourceLinks.map(({ id, label, Icon }) => <li key={id}><Link to={path(id)} className="flex items-center gap-2.5 py-2.5 text-[15px] text-ink"><Icon className="h-4 w-4 text-brand" aria-hidden="true" />{label}</Link></li>)}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <LinkButton to={path('consultation')} variant="primary" event="click_consultation">{c.ui.cta.consult}</LinkButton>
            <LinkButton to={path('demo')} variant="outline" event="click_demo">{c.ui.cta.demo}</LinkButton>
          </div>
          {site.appUrl && <a href={site.appUrl} className="mt-4 block text-center text-[15px] font-medium text-ink-muted" rel="noopener">{n.signIn}</a>}
        </nav>
      )}
    </header>
  );
}
