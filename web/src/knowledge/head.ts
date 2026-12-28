import type { Locale, PageDef, PageKind } from '../i18n/routes';
import type { Faq } from './types';
import { kcPages, type KcStaticKind } from './ui';

/**
 * Head data of knowledge-centre pages for seo/head.ts. Hub and list pages: static texts (ui.ts). Detail pages and the
 * glossary: resolvers registered by their page module when it loads (the browser applies head tags only after the page
 * module of the URL is loaded; the prerender imports every module), so item data stays out of the main bundle.
 */
export interface KcMeta { name: string; title: string; description: string; faq: Faq[]; jsonLd: object[]; ogImage?: string; ogImageAlt?: string; ogImageSize?: [number, number] }
type Resolver = (page: PageDef, locale: Locale) => Partial<KcMeta> & { name: string };
const resolvers: Partial<Record<PageKind, Resolver>> = {};
export const registerKcHead = (kinds: PageKind[], r: Resolver) => { for (const k of kinds) resolvers[k] = r; };

/** "<title> | HROnline" only while it fits in 65 characters (same rule as seo/head.ts). */
export const kcTitle = (t: string) => (t.length + ' | HROnline'.length <= 65 ? `${t} | HROnline` : t);

export const isKcKind = (k: PageKind): k is Extract<PageKind, `kc-${string}`> => k.startsWith('kc-');
const parents: Partial<Record<PageKind, string>> = {
  'kc-templates': 'kc-hub', 'kc-laws': 'kc-hub', 'kc-tools': 'kc-hub', 'kc-glossary': 'kc-hub', 'kc-calendar': 'kc-hub',
  'kc-template': 'kc-templates', 'kc-law': 'kc-laws', 'kc-tool': 'kc-tools',
  'kc-quizzes': 'kc-hub', 'kc-quiz': 'quizzes', 'kc-quiz-result': 'quizzes', 'kc-certificate': 'quizzes', 'kc-verify': 'quizzes',
};
export const kcParent = (k: PageKind) => parents[k];

export function kcMeta(page: PageDef, locale: Locale): KcMeta {
  const base = (kcPages[locale] as Record<string, { name: string; title: string; description: string }>)[page.kind as KcStaticKind];
  const r = resolvers[page.kind]?.(page, locale);
  const fallback = base ?? kcPages[locale]['kc-hub'];
  return { name: r?.name ?? fallback.name, title: r?.title ?? fallback.title, description: r?.description ?? fallback.description, faq: r?.faq ?? [], jsonLd: r?.jsonLd ?? [], ogImage: r?.ogImage, ogImageAlt: r?.ogImageAlt, ogImageSize: r?.ogImageSize };
}
