import type { PageKind } from '../i18n/routes';

/**
 * Page code split per page type: each module is its own chunk, so a page downloads only its own code. The browser loads
 * the module of the current page before hydrating (main.tsx) and before rendering after a navigation (App.tsx); the
 * prerender registers all of them up front (entry-server.tsx) and preloads the chunk of each page (scripts/prerender.mjs).
 */
const loaders = {
  Home: () => import('./Home'),
  Solutions: () => import('./Solutions'),
  Industries: () => import('./Industries'),
  Insights: () => import('./Insights'),
  Company: () => import('./Company'),
  LeadForm: () => import('./LeadForm'),
  Thanks: () => import('./Thanks'),
  Pricing: () => import('./Pricing'),
  Customers: () => import('./Customers'),
  Resources: () => import('./Resources'),
  Technology: () => import('./Technology'),
  Agents: () => import('./Agents'),
  Knowledge: () => import('./Knowledge'),
  KnowledgeTemplates: () => import('./KnowledgeTemplates'),
  KnowledgeLaws: () => import('./KnowledgeLaws'),
  KnowledgeTools: () => import('./KnowledgeTools'),
  Quizzes: () => import('./Quizzes'),
  Certificate: () => import('./Certificate'),
};
export type PageModuleName = keyof typeof loaders;
type Modules = { [K in PageModuleName]: Awaited<ReturnType<(typeof loaders)[K]>> };

const byKind: Record<PageKind, PageModuleName> = {
  home: 'Home', product: 'Solutions', features: 'Solutions', solutions: 'Solutions', solution: 'Solutions', industries: 'Industries', industry: 'Industries',
  about: 'Company', privacy: 'Company', consultation: 'LeadForm', demo: 'LeadForm', quote: 'LeadForm',
  thanks: 'Thanks', pricing: 'Pricing', partners: 'Pricing', migration: 'Pricing', customers: 'Customers', story: 'Customers', resources: 'Resources', security: 'Technology', architecture: 'Technology',
  agents: 'Agents', 'ai-hrm': 'Agents', agent: 'Agents', insights: 'Insights', category: 'Insights', article: 'Insights',
  'kc-hub': 'Knowledge', 'kc-glossary': 'Knowledge', 'kc-calendar': 'Knowledge', 'kc-templates': 'KnowledgeTemplates', 'kc-template': 'KnowledgeTemplates',
  'kc-laws': 'KnowledgeLaws', 'kc-law': 'KnowledgeLaws', 'kc-tools': 'KnowledgeTools', 'kc-tool': 'KnowledgeTools',
  'kc-quizzes': 'Quizzes', 'kc-quiz': 'Quizzes', 'kc-quiz-result': 'Quizzes', 'kc-certificate': 'Certificate', 'kc-verify': 'Certificate',
};
/** No route matched: the 404 page lives in Company. */
export const pageModuleFor = (kind?: PageKind): PageModuleName => (kind ? byKind[kind] : 'Company');

const mods: Partial<Modules> = {};
const pending = new Map<PageModuleName, Promise<void>>();
export const registerPageModules = (all: Modules) => { Object.assign(mods, all); };
export const isPageLoaded = (kind?: PageKind) => !!mods[pageModuleFor(kind)];
export function loadPage(kind?: PageKind): Promise<void> {
  const n = pageModuleFor(kind);
  if (mods[n]) return Promise.resolve();
  if (!pending.has(n)) pending.set(n, loaders[n]().then(m => { (mods as Record<string, unknown>)[n] = m; }, e => { pending.delete(n); throw e; }));
  return pending.get(n)!;
}
/** A loaded page module (call only after loadPage / isPageLoaded). */
export const pageModule = <N extends PageModuleName>(n: N): Modules[N] => mods[n]!;
