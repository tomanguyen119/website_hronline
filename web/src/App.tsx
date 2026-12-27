import { useEffect, useRef, useState, type ReactElement } from 'react';
import { isContentLoaded, loadAllContent, loadContent, sectionsFor } from './content';
import { useLocation } from 'react-router-dom';
import { localeOfPath, matchPath, type PageDef } from './i18n/routes';
import { LocaleProvider } from './i18n/context';
import { applyHead, headFor } from './seo/head';
import { track } from './lib/analytics';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCta, MobileCtaBar } from './components/MobileCtaBar';
import { isPageLoaded, loadPage, pageModule as mod } from './pages/registry';

function PageView({ page }: { page?: PageDef }) {
  if (!page) { const { NotFound } = mod('Company'); return <NotFound />; }
  switch (page.kind) {
    case 'home': { const { Home } = mod('Home'); return <Home />; }
    case 'product': { const { Product } = mod('Solutions'); return <Product page={page} />; }
    case 'features': case 'solutions': { const { FeaturesHub } = mod('Solutions'); return <FeaturesHub page={page} />; }
    case 'solution': { const { Solution } = mod('Solutions'); return <Solution page={page} />; }
    case 'industries': { const { IndustriesIndex } = mod('Industries'); return <IndustriesIndex page={page} />; }
    case 'industry': { const { Industry } = mod('Industries'); return <Industry page={page} />; }
    case 'agents': case 'ai-hrm': { const { Agents } = mod('Agents'); return <Agents page={page} />; }
    case 'agent': { const { AgentDetail } = mod('Agents'); return <AgentDetail page={page} />; }
    case 'customers': { const { Customers } = mod('Customers'); return <Customers page={page} />; }
    case 'story': { const { Story } = mod('Customers'); return <Story page={page} />; }
    case 'about': { const { About } = mod('Company'); return <About page={page} />; }
    case 'consultation': case 'demo': case 'quote': { const { LeadForm } = mod('LeadForm'); return <LeadForm page={page} />; }
    case 'pricing': { const { Pricing } = mod('Pricing'); return <Pricing page={page} />; }
    case 'partners': { const { Partners } = mod('Pricing'); return <Partners page={page} />; }
    case 'migration': { const { Migration } = mod('Pricing'); return <Migration page={page} />; }
    case 'resources': { const { Resources } = mod('Resources'); return <Resources page={page} />; }
    case 'security': { const { Security } = mod('Technology'); return <Security page={page} />; }
    case 'architecture': { const { Architecture } = mod('Technology'); return <Architecture page={page} />; }
    case 'thanks': { const { Thanks } = mod('Thanks'); return <Thanks />; }
    case 'insights': { const { InsightsIndex } = mod('Insights'); return <InsightsIndex page={page} />; }
    case 'category': { const { InsightsIndex } = mod('Insights'); return <InsightsIndex page={page} />; }
    case 'article': { const { Article } = mod('Insights'); return <Article page={page} />; }
    case 'privacy': { const { Privacy } = mod('Company'); return <Privacy page={page} />; }
    case 'kc-hub': { const { KnowledgeHub } = mod('Knowledge'); return <KnowledgeHub page={page} />; }
    case 'kc-glossary': { const { Glossary } = mod('Knowledge'); return <Glossary page={page} />; }
    case 'kc-calendar': { const { LegalCalendar } = mod('Knowledge'); return <LegalCalendar page={page} />; }
    case 'kc-templates': { const { TemplatesIndex } = mod('KnowledgeTemplates'); return <TemplatesIndex page={page} />; }
    case 'kc-template': { const { TemplateDetail } = mod('KnowledgeTemplates'); return <TemplateDetail page={page} />; }
    case 'kc-laws': { const { LawsIndex } = mod('KnowledgeLaws'); return <LawsIndex page={page} />; }
    case 'kc-law': { const { LawDetail } = mod('KnowledgeLaws'); return <LawDetail page={page} />; }
    case 'kc-tools': { const { ToolsIndex } = mod('KnowledgeTools'); return <ToolsIndex page={page} />; }
    case 'kc-tool': { const { ToolDetail } = mod('KnowledgeTools'); return <ToolDetail page={page} />; }
    case 'kc-quizzes': { const { QuizzesIndex } = mod('Quizzes'); return <QuizzesIndex page={page} />; }
    case 'kc-quiz': { const { QuizPage } = mod('Quizzes'); return <QuizPage page={page} />; }
    case 'kc-quiz-result': { const { QuizResultPage } = mod('Quizzes'); return <QuizResultPage page={page} />; }
    case 'kc-certificate': { const { CertificatePage } = mod('Certificate'); return <CertificatePage page={page} />; }
    case 'kc-verify': { const { VerifyPage } = mod('Certificate'); return <VerifyPage page={page} />; }
  }
}

export function App() {
  const { pathname, hash } = useLocation();
  const m = matchPath(pathname);
  const locale = m?.locale ?? localeOfPath(pathname);
  const first = useRef(true);
  // Texts are loaded per language and per page (content/split.ts). While a page's texts load, the previous page stays on
  // screen; once the first page is interactive, the rest of the language loads on idle so later navigation does not wait.
  const [, setLoaded] = useState(0);
  const secs = sectionsFor(m?.page.kind);
  const ready = isContentLoaded(locale, secs) && isPageLoaded(m?.page.kind);
  const last = useRef<ReactElement | null>(null);
  useEffect(() => {
    if (!ready) void Promise.all([loadContent(locale, secs), loadPage(m?.page.kind)]).then(() => setLoaded(n => n + 1));
  }, [locale, ready, pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const idle = (f: () => void) => ('requestIdleCallback' in window ? window.requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 2000));
    const start = () => idle(() => void loadAllContent(locale).catch(() => { /* loaded again on navigation */ }));
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
  }, [locale]);

  useEffect(() => {
    if (!ready) return;
    if (first.current) first.current = false;
    else { applyHead(headFor(pathname)); window.scrollTo(0, 0); document.getElementById('main')?.focus({ preventScroll: true }); }
    track('page_view', { page_path: pathname, page_location: window.location.href, page_title: document.title, language: locale });
    if (m?.page.kind === 'solution') track('view_solution', { solution: m.page.param, language: locale });
  }, [pathname, ready]); // eslint-disable-line react-hooks/exhaustive-deps
  // In-page anchors reached through client-side links (e.g. the header's "In-depth guides" → hub#guides).
  useEffect(() => {
    if (!ready || !hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash, ready]);

  if (!ready) return last.current;
  const isForm = m?.page.kind === 'consultation' || m?.page.kind === 'demo' || m?.page.kind === 'quote';
  return (last.current = (
    <LocaleProvider locale={locale} pathname={pathname}>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageView page={m?.page} />
      </main>
      <Footer />
      <MobileCtaBar hidden={isForm} />
      <FloatingCta hidden={isForm || m?.page.kind === 'thanks'} />
    </LocaleProvider>
  ));
}
