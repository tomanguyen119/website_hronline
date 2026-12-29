import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Building2, ChevronDown, Cloud, Download, Globe, Handshake, LayoutGrid, Mail, Menu, Network, Phone, Server, ShieldCheck, X } from 'lucide-react';
import { industryKeys, alternatePath, matchPath } from '../i18n/routes';
import { moduleGroups, type ModuleGroupId } from '../content/moduleGroups';
import { shotsManifest } from '../content/shots-manifest';
import { useLocale } from '../i18n/context';
import { loadContent, sectionsFor } from '../content';
import { campaignActive, site, telHref } from '../config/site';
import { track } from '../lib/analytics';
import { Logo } from './Logo';
import { LinkButton, TextLink } from './ui';
import { knowledgeKinds, navKnowledgeLinks } from './knowledgeLinks';
import { SolutionIcon } from './icons';

type MenuId = 'product' | 'industries' | 'knowledge' | 'resources' | null;
type IndustryGroup = 'production' | 'commerce' | 'services' | 'knowledge' | 'enterprise';
const iGroups: IndustryGroup[] = ['production', 'commerce', 'services', 'knowledge', 'enterprise'];
/** Real screen shown beside each module group in the product menu (module, feature). */
const GROUP_SHOT: Record<ModuleGroupId, [string, string]> = {
  core: ['core-hr', 'employee-360'], time: ['payroll', 'reports'], talent: ['performance', 'nine-box'], work: ['tasks', 'reports'], data: ['analytics', 'dashboards'],
};

export function Header() {
  const { c, locale, path } = useLocale();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState<MenuId>(null);
  const [pg, setPg] = useState<ModuleGroupId>('core');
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
    if ((mobile || open) && headerRef.current) setMenuTop(Math.round(headerRef.current.getBoundingClientRect().bottom));
  }, [mobile, open]);

  const current = matchPath(pathname)?.page;
  const isActive = (...kinds: string[]) => !!current && kinds.includes(current.kind);
  // Home: the header sits transparently over the dark hero until the page scrolls or a menu opens.
  const overHero = current?.kind === 'home' && !scrolled && !open && !mobile;
  const navLink = (active: boolean) => `relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[14.5px] font-medium tracking-[-0.01em] transition-colors xl:px-3 ${overHero ? 'text-white hover:bg-white/10' : `hover:bg-canvas hover:text-ink ${active ? 'text-brand-700' : 'text-ink/85'}`}`;
  const toggle = (m: MenuId) => setOpen(o => (o === m ? null : m));
  // Mouse hover opens a menu after a short intent delay; leaving the menu bar and panel closes it. Touch and keyboard keep click/Enter.
  const hoverT = useRef<number | undefined>(undefined);
  const hoverOpen = (m: Exclude<MenuId, null>) => { window.clearTimeout(hoverT.current); hoverT.current = window.setTimeout(() => setOpen(m), open ? 0 : 90); };
  const hoverClose = () => { window.clearTimeout(hoverT.current); hoverT.current = window.setTimeout(() => setOpen(null), 160); };
  const trigger = (m: Exclude<MenuId, null>, label: string, active: boolean) => (
    <button type="button" aria-expanded={open === m} aria-controls={`menu-${m}`} data-menu-trigger={m}
      onPointerEnter={e => { if (e.pointerType === 'mouse') hoverOpen(m); }}
      onClick={e => {
        window.clearTimeout(hoverT.current);
        if (e.detail > 0 && open === m && (e.nativeEvent as PointerEvent).pointerType === 'mouse') return; // already opened by hover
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
    ? { realShot: 'Ảnh chụp hệ thống · dữ liệu mẫu', iTitle: 'Giải pháp theo ngành', iText: 'Mỗi ngành một cách xếp ca, tính công và tính lương riêng. Xem HROnline vận hành thế nào trong ngành của bạn.', iGroup: { production: 'Sản xuất & công trường', commerce: 'Bán lẻ, F&B & phân phối', services: 'Dịch vụ & vận hành 24/7', knowledge: 'Tri thức & tài chính', enterprise: 'Mô hình doanh nghiệp' } as Record<IndustryGroup, string>, knowledge: 'Kiến thức', kTitle: 'Nơi người làm nhân sự học mỗi ngày', kText: 'Kiến thức chuyên sâu, biểu mẫu, văn bản luật và công cụ tính – cập nhật theo quy định hiện hành.', kCta: 'Vào trung tâm kiến thức', barLabel: 'Chương trình hỗ trợ', deploy: 'Hai hình thức triển khai', deployText: 'On Cloud hoặc On Premise – cùng một nền tảng, báo giá theo quy mô.' }
    : { realShot: 'Real screen · sample data', iTitle: 'Solutions by industry', iText: 'Every industry schedules, counts time and pays differently. See how HROnline runs in yours.', iGroup: { production: 'Manufacturing & sites', commerce: 'Retail, F&B & distribution', services: 'Services & 24/7 operations', knowledge: 'Knowledge & finance', enterprise: 'Business models' } as Record<IndustryGroup, string>, knowledge: 'Knowledge', kTitle: 'Where HR people learn every day', kText: 'In-depth guides, templates, labour law and calculators – kept current with Vietnamese regulations.', kCta: 'Open the knowledge centre', barLabel: 'Current programme', deploy: 'Two ways to deploy', deployText: 'On Cloud or On Premise – one platform, quoted by size.' };
  const migration = campaignActive(site.campaigns.dataMigration) ? c.pages.home.migration : null;
  const mega = 'absolute inset-x-0 top-full border-t border-line bg-white shadow-[0_28px_56px_-28px_rgba(11,37,69,.40)] motion-safe:animate-[menuIn_.18s_ease-out]';
  const card = 'mx-auto max-h-[calc(100vh-128px)] max-w-[1180px] overflow-y-auto px-2 py-3';
  const colHead = 'mb-2.5 text-[12.5px] font-semibold text-ink-soft';
  const item = 'group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-canvas';
  const itemIcon = 'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-brand-600 shadow-[0_1px_2px_rgba(11,37,69,.08)] ring-1 ring-line transition-colors group-hover:text-brand-700 group-hover:ring-brand-200';
  const group = moduleGroups.find(g => g.id === pg)!;
  const iShot = shotsManifest.find(e => e.module === 'shifts' && e.desktop);
  const shot = shotsManifest.find(e => e.module === GROUP_SHOT[pg][0] && e.feature === GROUP_SHOT[pg][1] && e.desktop);

  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow">{c.ui.skip}</a>
    {migration && (
      <aside aria-label={t.barLabel} className="relative z-[51] bg-navy text-white">
        <div className="mx-auto flex min-h-[40px] max-w-site flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-2 text-center sm:gap-x-3 sm:px-4 text-[13px] leading-snug sm:px-8 sm:text-[13.5px]">
          <Link to={path('migration')} onClick={() => track('click_campaign_header', { placement: 'promo_bar' })}
            className="inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline">
            {migration.headerLink}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    )}
    <header ref={headerRef} className={`sticky top-0 z-50 border-b transition-[box-shadow,background-color] ${overHero ? 'bg-transparent' : mobile || open ? 'bg-white' : 'bg-white/90 backdrop-blur-lg backdrop-saturate-150'} ${scrolled || open ? 'border-line shadow-[0_8px_24px_-18px_rgba(11,37,69,0.35)]' : 'border-transparent'}`}>
      <div className="mx-auto flex h-[68px] max-w-site items-center justify-between gap-2 px-4 min-[360px]:gap-3 sm:px-8 xl:gap-6">
        <Link to={path('home')} className="flex min-h-[44px] shrink-0 items-center rounded max-[359px]:[&>svg]:h-[22px] max-[359px]:[&>svg]:w-auto" aria-label={`HROnline – ${n.home}`}>
          <Logo height={26} inverted={overHero} />
        </Link>

        {open && <div aria-hidden="true" onClick={() => setOpen(null)} style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 -z-10 hidden bg-slate-900/25 backdrop-blur-[2px] motion-safe:animate-[menuIn_.18s_ease-out] lg:block" />}
        <nav ref={navRef} aria-label={n.main} className="hidden lg:block" onPointerLeave={e => { if (e.pointerType === 'mouse') hoverClose(); }} onPointerEnter={e => { if (e.pointerType === 'mouse' && open) window.clearTimeout(hoverT.current); }} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
          <ul className="flex items-center">
            <li>{trigger('product', n.product, isActive('product', 'features', 'solution'))}</li>
            <li>{trigger('industries', n.industries, isActive('industries', 'industry'))}</li>
            <li>{trigger('knowledge', t.knowledge, isActive(...knowledgeKinds))}</li>
            <li><Link to={path('pricing')} onClick={() => track('click_pricing', { placement: 'header' })} className={navLink(isActive('pricing', 'quote'))}>{n.pricing}</Link></li>
            <li><Link to={path('customers')} className={navLink(isActive('customers', 'story'))}>{n.customers}</Link></li>
            <li>{trigger('resources', n.resources, isActive('security', 'architecture', 'about', 'partners'))}</li>
          </ul>

          {open === 'product' && (
            <div id="menu-product" className={mega}>
              <div className={card}>
                <div className="grid grid-cols-[232px_1fr_296px]">
                  <div className="flex flex-col gap-0.5 rounded-2xl bg-canvas p-3">
                    {moduleGroups.map(g => {
                      const on = g.id === pg;
                      return (
                        <button key={g.id} type="button" onMouseEnter={() => setPg(g.id)} onFocus={() => setPg(g.id)} onClick={() => setPg(g.id)} aria-pressed={on}
                          className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] transition-all ${on ? 'bg-white font-semibold text-ink shadow-[0_1px_2px_rgba(11,37,69,.06),0_4px_12px_-6px_rgba(11,37,69,.18)] ring-1 ring-line/80' : 'font-medium text-ink-muted hover:bg-white/60 hover:text-ink'}`}>
                          <span>{c.ui.groups[g.id].title}</span>
                          <span className={`text-[12px] tabular-nums ${on ? 'text-brand-600' : 'text-ink-soft'}`}>{g.keys.length}</span>
                        </button>
                      );
                    })}
                    <div className="mt-auto space-y-0.5 border-t border-line/70 pt-3">
                      <Link to={path('product')} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13.5px] font-medium text-ink-muted transition-colors hover:text-brand-700"><LayoutGrid className="h-4 w-4" aria-hidden="true" />{n.productOverview}</Link>
                      <Link to={path('features')} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13.5px] font-semibold text-brand-700 transition-colors hover:text-brand-800">{n.allFeatures}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[12.5px] font-medium text-ink-soft">{c.ui.groups[pg].desc}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1">
                      {group.keys.map(k => (
                        <li key={k}><Link to={path(`solution:${k}`)} className={item}>
                          <span className={itemIcon}><SolutionIcon k={k} className="h-[17px] w-[17px]" /></span>
                          <span className="min-w-0"><span className="block text-[14.5px] font-semibold text-ink transition-colors group-hover:text-brand-700">{c.solutions[k].name}</span>
                            <span className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-ink-muted">{c.solutions[k].short}</span></span>
                        </Link></li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col p-4 pl-0">
                    {shot?.desktop && (
                      <Link to={path(`solution:${shot.module}`)} className="group block overflow-hidden rounded-2xl bg-gradient-to-b from-brand-50 to-white p-3 ring-1 ring-brand-100/80">
                        <span className="block overflow-hidden rounded-[10px] bg-white shadow-[0_10px_28px_-14px_rgba(11,37,69,.45)] ring-1 ring-slate-900/[.06]">
                          <span className="flex h-4 items-center gap-1 border-b border-line/70 bg-canvas px-2" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /></span>
                          <img src={shot.desktop} alt={locale === 'vi' ? shot.title_vi : shot.title_en} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]" />
                        </span>
                        <span className="mt-3 block px-1 text-[13.5px] font-semibold text-ink group-hover:text-brand-700">{locale === 'vi' ? shot.title_vi : shot.title_en}</span>
                        <span className="block px-1 text-[12px] text-ink-soft">{t.realShot}</span>
                      </Link>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-2 px-1 pt-4">
                      <span className="flex items-center gap-3 text-[12.5px] font-medium text-ink-muted"><span className="flex items-center gap-1"><Cloud className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />On Cloud</span><span className="flex items-center gap-1"><Server className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />On Premise</span></span>
                      <TextLink to={path('pricing')}>{n.pricing}</TextLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {open === 'industries' && (
            <div id="menu-industries" className={mega}>
              <div className={card}>
                <div className="grid grid-cols-[1fr_264px]">
                  <div className="grid grid-cols-5 gap-5 p-6">
                    {iGroups.map(g => (
                      <div key={g}>
                        <p className={colHead}>{t.iGroup[g]}</p>
                        <ul className="space-y-0.5">
                          {industryKeys.filter(k => c.industries[k].group === g).map(k => <li key={k}><Link to={path(`industry:${k}`)} className="-mx-2 block rounded-lg px-2 py-1.5 text-[14px] leading-snug text-ink transition-colors hover:bg-canvas hover:text-brand-700">{c.industries[k].name}</Link></li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="m-3 ml-0 flex flex-col rounded-2xl bg-gradient-to-b from-brand-50 to-white p-5 ring-1 ring-brand-100/80">
                    <p className="text-[15px] font-semibold leading-snug text-ink">{t.iTitle}</p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{t.iText}</p>
                    {iShot?.desktop && (
                      <span className="mt-4 block overflow-hidden rounded-[10px] bg-white shadow-[0_10px_28px_-14px_rgba(11,37,69,.45)] ring-1 ring-slate-900/[.06]">
                        <span className="flex h-4 items-center gap-1 border-b border-line/70 bg-canvas px-2" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /><i className="h-1.5 w-1.5 rounded-full bg-slate-300" /></span>
                        <img src={iShot.desktop} alt={locale === 'vi' ? iShot.title_vi : iShot.title_en} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-left-top" />
                      </span>
                    )}
                    <div className="mt-auto pt-5"><TextLink to={path('industries')}>{n.allIndustries}</TextLink></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {open === 'knowledge' && (
            <div id="menu-knowledge" className={mega}>
              <div className={`${card} grid grid-cols-[288px_1fr] gap-6 p-3`}>
                <div className="flex flex-col rounded-2xl bg-gradient-to-b from-brand-50 to-white p-5 ring-1 ring-brand-100/80">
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
                <ul className="grid grid-cols-2 content-start gap-1 py-3 pr-3 xl:grid-cols-3">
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
              <ul className={`${card} grid grid-cols-3 gap-1 p-3 xl:grid-cols-5`}>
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
          {/* lg–xl: compact (no globe) so the language switch stays reachable on 1024px screens. */}
          <span className="inline-flex max-xl:[&_svg]:hidden">{langLink}</span>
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
