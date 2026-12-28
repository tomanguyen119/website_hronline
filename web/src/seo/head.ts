import { site } from '../config/site';
import { content } from '../content';
import type { ShotId } from '../content/shots';
import { shotSrc } from '../content/shots';
import { blockText, getArticleBody } from '../content/articles';
import { figureImagePath } from '../components/diagrams/types';
import { coverOg, coverSrc } from '../components/content/Cover';
import { categoryKeys, matchPath, localeOfPath, pageById, pathOf, type Locale, type PageDef, type SolutionKey, type IndustryKey, type ArticleKey, type AgentCode, type CategoryKey, type StoryKey } from '../i18n/routes';
import { agentCard } from '../content/agentCard';
import { isKcKind, kcMeta, kcParent } from '../knowledge/head';

export interface Crumb { name: string; path: string }
export interface HeadData {
  lang: Locale; title: string; description: string; canonical?: string; robots: string; ogUrl?: string;
  alternates: { hreflang: string; href: string }[]; ogType: 'website' | 'article'; ogImage: string; ogImageAlt: string; ogImageSize?: [number, number]; jsonLd: object[];
}

const abs = (p: string) => site.url + (p === '/' ? '/' : p);

const isCategory = (k: string): k is CategoryKey => (categoryKeys as readonly string[]).includes(k);

/** Page names for breadcrumbs, in the page's language. */
function nameOf(page: PageDef, locale: Locale): string {
  if (isKcKind(page.kind)) return kcMeta(page, locale).name;
  const c = content(locale);
  const n = c.ui.nav;
  switch (page.kind) {
    case 'home': return c.ui.breadcrumbHome;
    case 'product': return n.product;
    case 'features': case 'solutions': return n.features;
    case 'solution': return c.solutions[page.param as SolutionKey].name;
    case 'industries': return n.industries;
    case 'industry': return c.industries[page.param as IndustryKey].name;
    case 'agents': case 'ai-hrm': return n.agents;
    case 'agent': return agentCard(c, page.param as AgentCode).name;
    case 'about': return n.about;
    case 'consultation': return n.contact;
    case 'demo': return c.ui.cta.demo;
    case 'thanks': return c.pages.thanks.title;
    case 'insights': return n.insights;
    case 'category': return c.pages.insights.categories[page.param as CategoryKey].name;
    case 'article': return c.articles[page.param as ArticleKey].title;
    case 'privacy': return c.ui.footer.privacy;
    case 'pricing': return n.pricing;
    case 'partners': return n.partners;
    case 'migration': return c.pages.home.migration.crumb;
    case 'quote': return c.ui.cta.quote;
    case 'customers': return n.customers;
    case 'story': return c.stories[page.param as StoryKey].title;
    case 'resources': return n.freeResources;
    case 'security': return n.security;
    case 'architecture': return n.architecture;
  }
}

const parentOf = (page: PageDef, locale: Locale): string | undefined => {
  if (isKcKind(page.kind)) return kcParent(page.kind);
  switch (page.kind) {
    case 'solution': return 'features';
    case 'industry': return 'industries';
    case 'agent': return 'ai-agents';
    case 'story': return 'customers';
    case 'category': return 'insights';
    case 'quote': return 'pricing';
    case 'article': {
      const cat = content(locale).articles[page.param as ArticleKey]?.category;
      return cat && isCategory(cat) && cat !== 'hr' ? `category:${cat}` : 'insights';
    }
    default: return undefined;
  }
};

export function trailFor(page: PageDef, locale: Locale): Crumb[] {
  // An alias URL (old agent slugs) shows its canonical page: the trail (and BreadcrumbList) names the canonical URL, never the alias.
  if (page.alias && page.canonicalId) page = pageById(page.canonicalId) ?? page;
  const t: Crumb[] = [{ name: content(locale).ui.breadcrumbHome, path: pathOf('home', locale) }];
  if (page.kind === 'home') return t;
  const chain: PageDef[] = [];
  for (let p: PageDef | undefined = page; p && p.kind !== 'home'; ) {
    chain.unshift(p);
    const parent = parentOf(p, locale);
    p = parent ? pageById(parent) : undefined;
  }
  for (const p of chain) t.push({ name: nameOf(p, locale), path: p.paths[locale] });
  return t;
}

/** "<title> | HROnline" only while it stays within ~65 characters (what Google shows); a longer title goes out as written,
 *  so the brand suffix never pushes the article's own words out of the result snippet. */
const TITLE_MAX = 65;
const brandTitle = (t: string) => (t.length + ' | HROnline'.length <= TITLE_MAX ? `${t} | HROnline` : t);

function meta(page: PageDef, locale: Locale): { title: string; description: string; shot: ShotId } {
  if (isKcKind(page.kind)) { const k = kcMeta(page, locale); return { title: k.title, description: k.description, shot: 'reportCenter' }; }
  const c = content(locale);
  const p = c.pages;
  switch (page.kind) {
    case 'home': return { title: p.home.metaTitle, description: p.home.metaDescription, shot: 'home' };
    case 'product': return { title: p.product.metaTitle, description: p.product.metaDescription, shot: 'appLauncher' };
    case 'features': case 'solutions': return { title: p.features.metaTitle, description: p.features.metaDescription, shot: 'appLauncher' };
    case 'solution': { const s = c.solutions[page.param as SolutionKey]; return { title: s.metaTitle, description: s.metaDescription, shot: s.shots[0] ?? 'home' }; }
    case 'industries': return { title: p.industriesHub.metaTitle, description: p.industriesHub.metaDescription, shot: 'hrDashboard' };
    case 'industry': { const s = c.industries[page.param as IndustryKey]; return { title: s.metaTitle, description: s.metaDescription, shot: s.shot }; }
    case 'agents': case 'ai-hrm': return { title: p.agentsHub.metaTitle, description: p.agentsHub.metaDescription, shot: 'aiAgents' };
    case 'agent': {
      const code = page.param as AgentCode;
      const card = agentCard(c, code);
      const d = c.agents.details?.[code];
      return { title: d?.metaTitle ?? `${card.name} – ${c.ui.agent.suffix}`, description: d?.metaDescription ?? d?.summary ?? card.short, shot: d?.shot ?? 'aiAgents' };
    }
    case 'about': return { title: p.about.metaTitle, description: p.about.metaDescription, shot: 'home' };
    case 'consultation': return { title: p.form.consultation.metaTitle, description: p.form.consultation.metaDescription, shot: 'home' };
    case 'demo': return { title: p.form.demo.metaTitle, description: p.form.demo.metaDescription, shot: 'home' };
    case 'thanks': return { title: p.thanks.metaTitle, description: p.thanks.text, shot: 'home' };
    case 'insights': return { title: p.insights.metaTitle, description: p.insights.metaDescription, shot: 'home' };
    case 'category': {
      const cat = p.insights.categories[page.param as CategoryKey];
      return { title: p.insights.categoryMeta.replace('{name}', cat.name), description: cat.desc, shot: 'home' };
    }
    case 'article': { const a = c.articles[page.param as ArticleKey]; return { title: brandTitle(a.metaTitle ?? a.title), description: a.metaDescription ?? a.description, shot: a.cover }; }
    case 'privacy': return { title: c.legal.metaTitle, description: c.legal.metaDescription, shot: 'home' };
    case 'pricing': return { title: c.pricing.metaTitle, description: c.pricing.metaDescription, shot: 'payrollOverview' };
    case 'partners': return { title: c.pricing.partner.metaTitle, description: c.pricing.partner.metaDescription, shot: 'home' };
    case 'migration': return { title: c.pricing.migration.metaTitle, description: c.pricing.migration.metaDescription, shot: 'home' };
    case 'quote': return { title: c.pricing.quote.metaTitle, description: c.pricing.quote.metaDescription, shot: 'home' };
    case 'customers': return { title: p.customers.metaTitle, description: p.customers.metaDescription, shot: 'home' };
    case 'story': { const s = c.stories[page.param as StoryKey]; return { title: brandTitle(s.metaTitle ?? s.title), description: s.metaDescription, shot: s.cover ?? 'home' }; }
    case 'resources': return { title: c.resources.metaTitle, description: c.resources.metaDescription, shot: 'reportCenter' };
    case 'security': return { title: c.security.metaTitle, description: c.security.metaDescription, shot: 'securitySettings' };
    case 'architecture': return { title: c.architecture.metaTitle, description: c.architecture.metaDescription, shot: 'appLauncher' };
  }
}

/** FAQ shown on the page (FAQPage JSON-LD only where the FAQ is visible). Must match what the page components render. */
export function visibleFaq(page: PageDef, locale: Locale): { q: string; a: string }[] {
  if (isKcKind(page.kind)) return kcMeta(page, locale).faq;
  const c = content(locale);
  switch (page.kind) {
    case 'home': return c.pages.home.faq.items;
    case 'solution': return c.solutions[page.param as SolutionKey].faq ?? [];
    case 'industry': return c.industries[page.param as IndustryKey].faq ?? [];
    case 'agents': return c.pages.agentsHub.faq;
    case 'agent': return c.agents.details?.[page.param as AgentCode]?.faq ?? [];
    case 'pricing': return c.pricing.faq;
    case 'partners': return c.pricing.partner.faq;
    case 'migration': return c.pricing.migration.faq;
    case 'security': return c.security.faq;
    case 'architecture': return c.architecture.faq;
    case 'article': return getArticleBody(page.param as ArticleKey, locale)?.faq ?? [];
    default: return [];
  }
}

const organization = () => ({
  '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.brand, alternateName: site.fullName, url: site.url + '/',
  logo: `${site.url}/images/branding/hronline-logo.png`, slogan: site.tagline, foundingDate: site.legalEntity.foundingDate,
  parentOrganization: { '@type': 'Organization', '@id': `${site.url}/#legal-entity`, name: site.legalEntity.name, legalName: site.legalEntity.name,
    alternateName: site.legalEntity.nameEn, taxID: site.legalEntity.taxCode, vatID: site.legalEntity.taxCode, foundingDate: site.legalEntity.foundingDate,
    address: { '@type': 'PostalAddress', streetAddress: site.legalEntity.streetAddress, addressLocality: site.legalEntity.addressLocality, addressCountry: site.legalEntity.addressCountry } },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: site.contact.email, telephone: site.contact.phone, areaServed: 'VN', availableLanguage: ['vi', 'en'] }],
});

/** The person who reviews every knowledge article (shown on the article as "Thẩm định"). */
const reviewer = (locale: Locale) => ({ '@type': 'Person', '@id': `${site.url}/#reviewer`, name: site.reviewer.name, jobTitle: site.reviewer.role[locale],
  worksFor: { '@id': `${site.url}/#organization` } });

/** The product. Prices are quoted per customer, so the Offer carries no price on purpose. */
const software = (description: string, url: string, locale: Locale, name = 'HROnline') => ({
  '@type': 'SoftwareApplication', '@id': `${site.url}/#software`, name, alternateName: site.fullName, applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Human Resource Management', operatingSystem: 'Web, Windows Server', url, description, inLanguage: ['vi', 'en'],
  publisher: { '@id': `${site.url}/#organization` }, image: `${site.url}${shotSrc('home')}`,
  offers: { '@type': 'Offer', url: abs(pathOf('pricing', locale)), availability: 'https://schema.org/InStock', seller: { '@id': `${site.url}/#organization` } },
});

export function headFor(pathname: string): HeadData {
  const m = matchPath(pathname);
  if (!m) {
    const locale = localeOfPath(pathname);
    const c = content(locale);
    return { lang: locale, title: c.ui.notFound.meta, description: c.ui.notFound.text, robots: 'noindex, follow', alternates: [], ogType: 'website', ogImage: abs(`/images/og/hronline-default-${locale}.jpg`), ogImageAlt: 'HROnline', ogImageSize: [1200, 630], jsonLd: [] };
  }
  const { page, locale } = m;
  const c = content(locale);
  const { title, description, shot } = meta(page, locale);
  const canonical = abs(page.paths[locale]);
  const alternates = page.noindex ? [] : [
    { hreflang: 'vi-VN', href: abs(page.paths.vi) }, { hreflang: 'en', href: abs(page.paths.en) },
    { hreflang: 'x-default', href: abs(page.paths.vi) },
  ];
  const jsonLd: object[] = [organization()];
  if (page.kind === 'home') {
    jsonLd.push({ '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url + '/', name: site.brand, inLanguage: locale === 'vi' ? 'vi-VN' : 'en', publisher: { '@id': `${site.url}/#organization` } });
    jsonLd.push(software(description, canonical, locale));
  }
  if (page.kind === 'product') jsonLd.push(software(description, canonical, locale));
  if (page.kind === 'pricing') {
    jsonLd.push({ '@type': 'Product', name: 'HROnline', description, brand: { '@type': 'Brand', name: site.brand }, image: `${site.url}${shotSrc(shot)}`, url: canonical, category: 'HR management software' });
  }
  if (page.kind !== 'home') {
    jsonLd.push({ '@type': 'BreadcrumbList', itemListElement: trailFor(page, locale).map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: abs(b.path) })) });
  }
  if (page.kind === 'article') {
    const a = c.articles[page.param as ArticleKey];
    const body = getArticleBody(a.key, locale);
    jsonLd.push({
      '@type': 'Article', '@id': `${canonical}#article`, headline: a.title, description: a.description, inLanguage: locale, datePublished: a.published, dateModified: a.updated ?? a.published,
      // Byline as shown on the page: compiled by the HROnline team, reviewed ("Thẩm định") by site.reviewer.
      author: [{ '@type': 'Organization', name: a.author, url: site.url + '/', parentOrganization: { '@id': `${site.url}/#organization` } }],
      editor: reviewer(locale), publisher: { '@id': `${site.url}/#organization` },
      image: [abs(coverSrc(a.key)), ...(body?.body ?? []).filter(b => b.type === 'figure' && b.figure).map(b => abs(figureImagePath(a.key, b.figure!.id, locale)))],
      mainEntityOfPage: canonical, articleSection: isCategory(a.category) ? c.pages.insights.categories[a.category].name : a.category,
      ...(body && { wordCount: body.body.reduce((n, b) => n + blockText(b).split(/\s+/).filter(Boolean).length, 0) }),
    });
    // reviewedBy / lastReviewed belong to the WebPage (schema.org), not to the Article.
    jsonLd.push({ '@type': 'WebPage', '@id': canonical, url: canonical, name: a.title, inLanguage: locale, mainEntity: { '@id': `${canonical}#article` },
      reviewedBy: { '@id': `${site.url}/#reviewer` }, lastReviewed: a.updated ?? a.published });
  }
  if (page.kind === 'story') {
    const s = c.stories[page.param as StoryKey];
    jsonLd.push({ '@type': 'Article', headline: s.title, description: s.metaDescription, inLanguage: locale, datePublished: s.date, author: { '@id': `${site.url}/#organization` }, publisher: { '@id': `${site.url}/#organization` }, mainEntityOfPage: canonical, image: s.cover ? abs(shotSrc(s.cover)) : abs(`/images/og/hronline-default-${locale}.jpg`) });
  }
  if (isKcKind(page.kind)) jsonLd.push(...kcMeta(page, locale).jsonLd);
  const faq = visibleFaq(page, locale);
  if (faq.length) jsonLd.push({ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  return {
    // A page with canonicalId (shareable quiz results) points its canonical at that page but keeps its own og:url, so a
    // shared link previews the page's own card.
    lang: locale, title, description, canonical: page.canonicalId ? abs(pathOf(page.canonicalId, locale)) : page.noindex ? undefined : canonical,
    ...(page.canonicalId ? { ogUrl: canonical } : {}),
    robots: page.robots ?? (page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'),
    alternates, ogType: page.kind === 'article' || page.kind === 'story' ? 'article' : 'website', jsonLd,
    // Articles get their illustrated 1200×630 cover card (scripts/render-covers.mjs); other pages use the brand card (public/images/og/hronline-default-*.jpg).
    ...(isKcKind(page.kind) && kcMeta(page, locale).ogImage
      ? { ogImage: abs(kcMeta(page, locale).ogImage!), ogImageAlt: kcMeta(page, locale).ogImageAlt ?? title, ogImageSize: kcMeta(page, locale).ogImageSize ?? [1200, 630] as [number, number] }
      : page.kind === 'article'
      ? { ogImage: abs(coverOg(page.param as string, locale)), ogImageAlt: title, ogImageSize: [1200, 630] as [number, number] }
      : { ogImage: abs(`/images/og/hronline-default-${locale}.jpg`), ogImageAlt: title, ogImageSize: [1200, 630] as [number, number] }),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Head tags as HTML (used by the prerender step). Every tag carries data-head so the client can replace them on navigation. */
export function renderHeadHtml(h: HeadData): string {
  const t: string[] = [
    `<title>${esc(h.title)}</title>`,
    `<meta data-head name="description" content="${esc(h.description)}">`,
    `<meta data-head name="robots" content="${h.robots}">`,
  ];
  if (h.canonical) t.push(`<link data-head rel="canonical" href="${h.canonical}">`);
  for (const a of h.alternates) t.push(`<link data-head rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`);
  const og: [string, string][] = [
    ['og:type', h.ogType], ['og:site_name', site.brand], ['og:title', h.title], ['og:description', h.description], ['og:locale', h.lang === 'vi' ? 'vi_VN' : 'en_US'],
    ['og:image', h.ogImage], ['og:image:width', String(h.ogImageSize?.[0] ?? 1600)], ['og:image:height', String(h.ogImageSize?.[1] ?? 1000)], ['og:image:alt', h.ogImageAlt],
  ];
  if (h.ogUrl ?? h.canonical) og.push(['og:url', (h.ogUrl ?? h.canonical)!]);
  for (const [k, v] of og) t.push(`<meta data-head property="${k}" content="${esc(v)}">`);
  for (const [k, v] of [['twitter:card', 'summary_large_image'], ['twitter:title', h.title], ['twitter:description', h.description], ['twitter:image', h.ogImage]] as const) t.push(`<meta data-head name="${k}" content="${esc(v)}">`);
  if (h.jsonLd.length) t.push(`<script data-head type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': h.jsonLd }).replace(/</g, '\\u003c')}</script>`);
  return t.join('\n    ');
}

/** Client-side: replace head tags after an in-app navigation. */
export function applyHead(h: HeadData) {
  document.title = h.title;
  document.documentElement.lang = h.lang;
  document.head.querySelectorAll('[data-head]').forEach(n => n.remove());
  const tpl = document.createElement('template');
  tpl.innerHTML = renderHeadHtml(h).replace(/^<title>.*?<\/title>/, '');
  document.head.append(...Array.from(tpl.content.childNodes).filter(n => n.nodeType === 1));
}
