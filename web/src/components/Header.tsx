import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Building2, ChevronDown, Cloud, Download, Gift, Globe, Handshake, LayoutGrid, Mail, Menu, Network, Phone, Server, ShieldCheck, X } from 'lucide-react';
import { industryKeys, alternatePath, matchPath } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { useLocale } from '../i18n/context';
import { loadContent, sectionsFor } from '../content';
import { campaignActive, promoActive, site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { LinkButton, TextLink } from './ui';
import { knowledgeKinds, navKnowledgeLinks } from './knowledgeLinks';
import { SolutionIcon } from './icons';

type MenuId = 'product' | 'industries' | 'knowledge' | 'resources' | null;

export function Header() {
  const { c, locale, path } = useLocale();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState<MenuId>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(68);
  const other = locale === 'vi' ? 'en' : 'vi';
  const n = c.ui.nav;

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname, hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Return focus to the trigger of the panel that was open, if focus was inside it.
      const panel = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>('[id^="menu-"]');
      if (panel) document.querySelector<HTMLElement>(`[data-menu-trigger="${panel.id.slice(5)}"]`)?.focus();
      setOpen(null); setMobile(false);
    };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
    if (mobile && headerRef.current) setMenuTop(Math.round(headerRef.current.getBoundingClientRect().bottom));
  }, [mobile]);

  const current = matchPath(pathname)?.page;
  const isActive = (...kinds: string[]) => !!current && kinds.includes(current.kind);
  // Home: the header sits transparently over the dark hero until the page scrolls or a menu opens.
  const overHero = current?.kind === 'home' && !scrolled && !open && !mobile;
  const navLink = (active: boolean) => `relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors xl:px-3 ${overHero ? 'text-white hover:bg-white/10' : `hover:bg-canvas hover:text-ink ${active ? 'text-brand-700' : 'text-ink/85'}`}`;
  const toggle = (m: MenuId) => setOpen(o => (o === m ? null : m));
  const trigger = (m: Exclude<MenuId, null>, label: string, active: boolean) => (
    <button type="button" aria-expanded={open === m} aria-controls={`menu-${m}`} data-menu-trigger={m}
      onClick={e => {
        // Opened from the keyboard (Enter/Space give detail 0): the panel is rendered after the menu bar, so move focus into it.
        const kb = e.detail === 0 && open !== m;
        toggle(m);
        if (kb) requestAnimationFrame(() => document.querySelector<HTMLElement>(`#menu-${m} a`)?.focus());
      }}
      className={`inline-flex items-center gap-1 ${navLink(active || open === m)}`}>
      {label}<ChevronDown className={`h-4 w-4 opacity-70 transition-transform ${open === m ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  );
  const preloadOther = () => void loadContent(other, sectionsFor(matchPath(pathname)?.page.kind)).catch(() => {});
  const langLink = (
    <Link to={alternatePath(pathname, other)} hrefLang={other} title={c.ui.switchLabel}
      onClick={() => track('switch_language', { to: other })}
      onMouseEnter={preloadOther} onFocus={preloadOther} onTouchStart={preloadOther}
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[13px] max-lg:min-h-[44px] max-lg:px-2.5 max-[359px]:px-2 font-semibold ring-1 transition-colors ${overHero ? 'text-white ring-white/35 hover:ring-white/70' : 'text-ink-muted ring-slate-200 hover:text-brand-700 hover:ring-brand-300'}`}>
      <Globe className="h-4 w-4" aria-hidden="true" />{other.toUpperCase()}<span className="sr-only" lang={other}> – {c.ui.switchTo}</span>
    </Link>
  );
  const resourceLinks = [
    { id: 'resources', label: n.freeResources, desc: n.freeResourcesDesc, Icon: Download },
    { id: 'security', label: n.security, desc: n.securityDesc, Icon: ShieldCheck },
    { id: 'architecture', label: n.architecture, desc: n.architectureDesc, Icon: Network },
    { id: 'about', label: n.about, desc: n.aboutDesc, Icon: Building2 },
    { id: 'partners', label: n.partners, desc: n.partnersDesc, Icon: Handshake },
  ];
  const kLinks = navKnowledgeLinks(locale);
  const kHub = kLinks.find(k => k.key === 'hub');
  const kFuture = kLinks.find(k => k.key === 'future');
  const t = locale === 'vi'
    ? { knowledge: 'Kiến thức', kTitle: 'Nơi người làm nhân sự học mỗi ngày', kText: 'Kiến thức chuyên sâu, biểu mẫu, văn bản luật và công cụ tính – cập nhật theo quy định hiện hành.', kCta: 'Vào trung tâm kiến thức', promo: 'Tặng miễn phí 1 năm sử dụng HROnline cho doanh nghiệp dưới 100 nhân viên', promoShort: 'Miễn phí 1 năm cho doanh nghiệp dưới 100 nhân viên', promoUntil: 'Đến hết 31/03/2027', promoCta: 'Đăng ký ngay', promoLabel: 'Ưu đãi', deploy: 'Hai hình thức triển khai', deployText: 'On Cloud hoặc On Premise – cùng một nền tảng, báo giá theo quy mô.' }
    : { knowledge: 'Knowledge', kTitle: 'Where HR people learn every day', kText: 'In-depth guides, templates, labour law and calculators – kept current with Vietnamese regulations.', kCta: 'Open the knowledge centre', promo: '1 year of HROnline free for businesses with fewer than 100 employees', promoShort: '1 year free under 100 employees', promoUntil: 'Until 31/03/2027', promoCta: 'Claim the offer', promoLabel: 'Offer', deploy: 'Two ways to deploy', deployText: 'On Cloud or On Premise – one platform, quoted by size.' };
  const promoHref = `${path('consultation')}?promo=free-1-year`;
  const migration = campaignActive(site.campaigns.dataMigration) ? c.pages.home.migration : null;
  const mega = 'absolute inset-x-0 top-full border-y border-line bg-white shadow-float';
  const colHead = 'mb-3 text-eyebrow font-semibold uppercase text-ink-soft';
  const item = 'group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-canvas';
  const itemIcon = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white';

  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow">{c.ui.skip}</a>
    {(promoActive() || migration) && (
      <aside aria-label={t.promoLabel} className="relative z-[51] bg-navy text-white">
        <div className="mx-auto flex min-h-[40px] max-w-site flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-2 text-center sm:gap-x-3 sm:px-4 text-[13px] leading-snug sm:px-8 sm:text-[13.5px]">
          {promoActive() && (<>
            <Gift className="hidden h-4 w-4 shrink-0 text-accent-300 sm:block" aria-hidden="true" />
            <span className="font-medium [text-wrap:balance]"><span className="hidden sm:inline">{t.promo}</span><span className="sm:hidden">{t.promoShort}</span></span>
            <span className="hidden text-white/65 md:inline">· {t.promoUntil}</span>
            <Link to={promoHref} onClick={() => track('click_promo', { placement: 'promo_bar' })} className="-my-[13px] inline-flex items-center gap-1 py-[13px] font-semibold text-accent-300 underline-offset-4 hover:underline">{t.promoCta}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
          </>)}
          {migration && (
            <Link to={path('migration')} onClick={() => track('click_campaign_header', { placement: 'promo_bar' })}
              className={`${promoActive() ? 'hidden border-l border-white/25 pl-3 xl:inline-flex' : 'inline-flex'} items-center gap-1 font-semibold text-white underline-offset-4 hover:underline`}>
              {migration.headerLink}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </aside>
    )}
    <header ref={headerRef} className={`sticky top-0 z-50 border-b transition-[box-shadow,background-color] ${overHero ? 'bg-transparent' : mobile || open ? 'bg-white' : 'bg-white/90 backdrop-blur-lg backdrop-saturate-150'} ${scrolled || open ? 'border-line shadow-[0_8px_24px_-18px_rgba(11,37,69,0.35)]' : 'border-transparent'}`}>
      <div className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-2 px-4 min-[360px]:gap-3 sm:px-8 xl:gap-6">
        <Link to={path('home')} className="flex min-h-[44px] shrink-0 items-center rounded max-[359px]:[&>svg]:h-[22px] max-[359px]:[&>svg]:w-auto" aria-label={`HROnline – ${n.home}`}>
          <Logo height={26} inverted={overHero} />
        </Link>

        <nav ref={navRef} aria-label={n.main} className="hidden lg:block" onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
          <ul className="flex items-center">
            <li>{trigger('product', n.product, isActive('product', 'features', 'solution'))}</li>
            <li>{trigger('industries', n.industries, isActive('industries', 'industry'))}</li>
            <li>{trigger('knowledge', t.knowledge, isActive(...knowledgeKinds))}</li>
            <li><Link to={path('pricing')} onClick={() => track('click_pricing', { placement: 'header' })} className={navLink(isActive('pricing', 'quote'))}>{n.pricing}</Link></li>
            <li><Link to={path('customers')} className={navLink(isActive('customers', 'story'))}>{n.customers}</Link></li>
            <li>{trigger('resources', n.resources, isActive('security', 'architecture', 'about', 'partners'))}</li>
          </ul>

          {open === 'product' && (
            <div id="menu-product" className={`${mega} max-h-[calc(100vh-120px)] overflow-y-auto`}>
              <div className="mx-auto grid max-w-site grid-cols-[1fr_280px] gap-8 px-8 py-7">
                <div>
                  <div className="mb-6 flex items-center justify-between border-b border-line pb-5">
                    <Link to={path('product')} className="group flex items-center gap-3">
                      <span className={itemIcon}><LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                      <span><span className="block text-[15px] font-semibold text-ink group-hover:text-brand-700">{n.productOverview}</span><span className="block text-[13.5px] text-ink-muted">{n.productOverviewDesc}</span></span>
                    </Link>
                    <Link to={path('features')} className="text-[14px] font-semibold text-brand-700 underline-offset-4 hover:underline">{n.allFeatures} →</Link>
                  </div>
                  <div className="grid grid-cols-5 gap-6">
                    {moduleGroups.map(g => (
                      <div key={g.id}>
                        <p className={colHead}>{c.ui.groups[g.id].title}</p>
                        <ul className="space-y-0.5">
                          {g.keys.map(k => (
                            <li key={k}><Link to={path(`solution:${k}`)} className="-mx-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-[14px] text-ink transition-colors hover:bg-canvas hover:text-brand-700">
                              <SolutionIcon k={k} className="h-4 w-4 shrink-0 text-brand-600" />{c.solutions[k].name}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col rounded-2xl bg-navy p-6 text-white">
                  <p className="text-eyebrow font-semibold uppercase text-accent-300">{t.deploy}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{t.deployText}</p>
                  <ul className="mt-5 space-y-2 text-[14px] font-medium">
                    <li className="flex items-center gap-2"><Cloud className="h-4 w-4 text-accent-300" aria-hidden="true" />On Cloud</li>
                    <li className="flex items-center gap-2"><Server className="h-4 w-4 text-accent-300" aria-hidden="true" />On Premise</li>
                  </ul>
                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <LinkButton to={path('pricing')} variant="light" size="sm" arrow>{n.pricing}</LinkButton>
                    <LinkButton to={path('demo')} variant="white" size="sm" event="click_demo">{c.ui.cta.demo}</LinkButton>
                  </div>
                </div>
              </div>
            </div>
          )}
          {open === 'industries' && (
            <div id="menu-industries" className={mega}>
              <div className="mx-auto max-w-site px-8 py-7">
                <ul className="grid grid-cols-4 gap-x-6 gap-y-0.5">
                  {industryKeys.map(k => <li key={k}><Link to={path(`industry:${k}`)} className="-mx-2 block rounded-lg px-2 py-2 text-[14.5px] text-ink transition-colors hover:bg-canvas hover:text-brand-700">{c.industries[k].name}</Link></li>)}
                </ul>
                <Link to={path('industries')} className="mt-4 inline-block border-t border-line pt-4 text-[14px] font-semibold text-brand-700 underline-offset-4 hover:underline">{n.allIndustries} →</Link>
              </div>
            </div>
          )}
          {open === 'knowledge' && (
            <div id="menu-knowledge" className={mega}>
              <div className="mx-auto grid max-w-site grid-cols-[300px_1fr] gap-8 px-8 py-7">
                <div className="flex flex-col rounded-2xl bg-tint p-6">
                  <p className="text-eyebrow font-semibold uppercase text-accent-700">{t.knowledge}</p>
                  <p className="mt-3 text-[18px] font-semibold leading-snug text-ink">{t.kTitle}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{t.kText}</p>
                  {kFuture && (
                    <Link to={path(kFuture.id)} className="group mt-5 flex items-start gap-3 rounded-xl bg-white p-3 ring-1 ring-brand-100 transition-colors hover:ring-brand-300">
                      <span className={itemIcon}><kFuture.Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                      <span><span className="block text-[14.5px] font-semibold text-ink group-hover:text-brand-700">{kFuture.label}</span><span className="block text-[13px] leading-snug text-ink-muted">{kFuture.desc}</span></span>
                    </Link>
                  )}
                  {kHub && <div className="mt-auto pt-5"><TextLink to={path(kHub.id)}>{t.kCta}</TextLink></div>}
                </div>
                <ul className="grid grid-cols-2 content-start gap-1 xl:grid-cols-3">
                  {kLinks.filter(k => k !== kFuture).map(({ key, id, hash, label, desc, Icon }) => (
                    <li key={key}><Link to={path(id) + hash} className={item}>
                      <span className={itemIcon}><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                      <span><span className="block text-[14.5px] font-semibold text-ink group-hover:text-brand-700">{label}</span><span className="block text-[13px] leading-snug text-ink-muted">{desc}</span></span>
                    </Link></li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {open === 'resources' && (
            <div id="menu-resources" className={mega}>
              <ul className="mx-auto grid max-w-site grid-cols-3 gap-2 px-8 py-6 xl:grid-cols-5">
                {resourceLinks.map(({ id, label, desc, Icon }) => (
                  <li key={id}><Link to={path(id)} className={item}>
                    <span className={itemIcon}><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                    <span><span className="block text-[14.5px] font-semibold text-ink group-hover:text-brand-700">{label}</span><span className="block text-[13px] leading-snug text-ink-muted">{desc}</span></span>
                  </Link></li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 lg:flex xl:gap-1.5">
          <span className="hidden xl:inline-flex">{langLink}</span>
          {site.appUrl && <a href={site.appUrl} className={`hidden px-2 text-[14px] font-semibold xl:inline ${overHero ? 'text-white hover:underline' : 'text-ink-muted hover:text-brand-700'}`} rel="noopener">{n.signIn}</a>}
          <LinkButton to={path('demo')} variant={overHero ? 'white' : 'outline'} size="sm" event="click_demo" className="hidden whitespace-nowrap xl:inline-flex">{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('consultation')} variant={overHero ? 'light' : 'primary'} size="sm" event="click_consultation" className="whitespace-nowrap">{c.ui.cta.consult}</LinkButton>
        </div>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {langLink}
          <LinkButton to={path('consultation')} variant={overHero ? 'light' : 'primary'} size="sm" event="click_consultation" className="ml-1 hidden whitespace-nowrap md:inline-flex">{c.ui.cta.consult}</LinkButton>
          <button type="button" onClick={() => setMobile(m => !m)} aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? n.close : n.menu} className={`flex h-11 w-11 items-center justify-center rounded-lg ring-1 transition-colors ${overHero ? 'text-white ring-white/35 hover:ring-white/70' : 'text-ink ring-slate-200 hover:text-brand-700 hover:ring-brand-300'}`}>
            {mobile ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobile && (
        <nav id="mobile-menu" aria-label={n.main} style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 overflow-y-auto border-t border-brand-100 bg-white px-5 pb-28 pt-3 lg:hidden">
          <details className="group border-b border-slate-100 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold text-ink group-open:text-brand-700">{n.product}<ChevronDown className="h-5 w-5 text-brand-600 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <Link to={path('product')} className="mb-2 flex min-h-[44px] items-center rounded-xl bg-tint px-3 py-2.5 text-[15px] font-semibold text-brand-700 ring-1 ring-brand-100">{n.productOverview}</Link>
            {moduleGroups.map(g => (
              <div key={g.id} className="pb-2">
                <p className="px-1 pb-1 pt-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-700">{c.ui.groups[g.id].title}</p>
                <ul className="grid grid-cols-2 gap-0.5">
                  {g.keys.map(k => <li key={k}><Link to={path(`solution:${k}`)} className="flex min-h-[44px] items-center gap-2 rounded-md px-1 py-1.5 text-[14.5px] leading-snug text-ink"><SolutionIcon k={k} className="h-4 w-4 shrink-0 text-brand-600" />{c.solutions[k].name}</Link></li>)}
                </ul>
              </div>
            ))}
            <Link to={path('features')} className="mb-2 flex min-h-[44px] items-center px-1 text-[14.5px] font-semibold text-brand-700">{n.allFeatures} →</Link>
          </details>
          <details className="group border-b border-slate-100 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold text-ink group-open:text-brand-700">{n.industries}<ChevronDown className="h-5 w-5 text-brand-600 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <ul className="grid grid-cols-1 gap-0.5 pb-3 sm:grid-cols-2">
              {industryKeys.map(k => <li key={k}><Link to={path(`industry:${k}`)} className="flex min-h-[44px] items-center rounded-md px-1 py-1.5 text-[14.5px] text-ink">{c.industries[k].name}</Link></li>)}
              <li><Link to={path('industries')} className="flex min-h-[44px] items-center px-1 text-[14.5px] font-semibold text-brand-700">{n.allIndustries} →</Link></li>
            </ul>
          </details>
          <details className="group border-b border-slate-100 py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[16px] font-semibold text-ink group-open:text-brand-700">{t.knowledge}<ChevronDown className="h-5 w-5 text-brand-600 transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <ul className="grid gap-0.5 pb-3 sm:grid-cols-2">
              {kLinks.map(({ key, id, hash, label, Icon }) => <li key={key}><Link to={path(id) + hash} className="flex min-h-[44px] items-center gap-2.5 rounded-md px-1 py-1.5 text-[15px] text-ink"><Icon className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{label}</Link></li>)}
            </ul>
          </details>
          <ul className="border-b border-slate-100 py-1">
            <li><Link to={path('pricing')} className="block py-3 text-[16px] font-semibold text-ink">{n.pricing}</Link></li>
            <li><Link to={path('customers')} className="block py-3 text-[16px] font-semibold text-ink">{n.customers}</Link></li>
          </ul>
          <p className="px-1 pb-1 pt-4 text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-700">{n.resources}</p>
          <ul>
            {resourceLinks.map(({ id, label, Icon }) => <li key={id}><Link to={path(id)} className="flex min-h-[44px] items-center gap-2.5 py-1.5 text-[15px] text-ink"><Icon className="h-4 w-4 text-brand-600" aria-hidden="true" />{label}</Link></li>)}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <LinkButton to={path('consultation')} variant="primary" event="click_consultation">{c.ui.cta.consult}</LinkButton>
            <LinkButton to={path('demo')} variant="outline" event="click_demo">{c.ui.cta.demo}</LinkButton>
          </div>
          <div className="mt-6 rounded-2xl bg-tint p-4 ring-1 ring-brand-100">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-700">{c.ui.mobileBar.contact}</p>
            <ul className="mt-2 space-y-1">
              {site.contact.phone && <li><a href={telHref(site.contact.phone)} className="flex min-h-[44px] items-center gap-2.5 py-1.5 text-[15px] font-semibold text-ink"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white"><Phone className="h-4 w-4" aria-hidden="true" /></span>{site.contact.phone}</a></li>}
              <li><a href={`mailto:${site.contact.email}`} className="flex min-h-[44px] items-center gap-2.5 py-1.5 text-[15px] font-medium text-ink"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-brand-100"><Mail className="h-4 w-4" aria-hidden="true" /></span><span className="min-w-0 break-all">{site.contact.email}</span></a></li>
            </ul>
          </div>
          {site.appUrl && <a href={site.appUrl} className="mt-4 flex min-h-[44px] items-center justify-center text-[15px] font-medium text-ink-muted" rel="noopener">{n.signIn}</a>}
        </nav>
      )}
    </header>
    </>
  );
}
