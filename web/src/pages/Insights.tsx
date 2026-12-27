import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock, Plus, RefreshCw } from 'lucide-react';
import { articleKeys, categoryKeys, featuredArticleKeys, type ArticleKey, type CategoryKey, type PageDef, type SolutionKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import type { ArticleBlock } from '../content/types';
import { useArticleBody } from '../content/articles';
import { Container, LinkButton } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { LogoMark } from '../components/Logo';
import { SolutionIcon } from '../components/icons';
import { BrandGlow, BrandWaves } from '../components/brand/Wave';
import { AccentTail } from '../components/brand/Highlight';
import { ArticleFigure } from '../components/content/ArticleFigure';
import { ArticleRow, ArticleTile, FeaturedArticle, categoryName } from '../components/content/EditorialCards';
import { FramedShot } from '../components/content/Media';
import { ReadingProgress, ShareBar, TocDesktop, TocMobile, type TocItem } from '../components/content/ReadingKit';
import { editorial, headingIds } from '../components/content/strings';

const PAGE_SIZE = 12;
const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

/* ───────────────────────────── Blog hub + topic pages ───────────────────────────── */

/** Topic chips: one row that scrolls sideways on phones (with edge fade), wraps on desktop. Links = crawlable topic pages. */
function TopicChips({ cat, total, count }: { cat: CategoryKey | null; total: number; count: (k: CategoryKey) => number }) {
  const { c, path } = useLocale();
  const p = c.pages.insights;
  const chip = (on: boolean) => `inline-flex h-11 shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full px-4 font-display text-[14px] font-semibold transition ${on
    ? 'bg-brand-gradient text-white shadow-glow' : 'bg-white text-ink shadow-sm ring-1 ring-brand-100 hover:-translate-y-px hover:text-brand-700 hover:ring-brand-300 motion-reduce:hover:translate-y-0'}`;
  const num = (on: boolean, n: number) => <span className={`rounded-full px-1.5 text-[12px] font-bold tabular-nums ${on ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-700'}`}>{n}</span>;
  return (
    <nav aria-label={c.ui.article.categories} className="relative">
      <ul className={`-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 ${hideScrollbar}`}>
        <li><Link to={path('insights')} aria-current={!cat ? 'page' : undefined} className={chip(!cat)}>{p.allTopics}{num(!cat, total)}</Link></li>
        {categoryKeys.filter(x => count(x) > 0 || x === cat).map(x => (
          <li key={x}><Link to={path(`category:${x}`)} aria-current={cat === x ? 'page' : undefined} className={chip(cat === x)}>{p.categories[x].name}{num(cat === x, count(x))}</Link></li>
        ))}
      </ul>
      <span className="pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l from-[#EAF6F7] sm:-right-8 lg:hidden" aria-hidden="true" />
    </nav>
  );
}

export function InsightsIndex({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.insights;
  const u = c.ui.article;
  const t = editorial(locale);
  const cat = page.kind === 'category' ? (page.param as CategoryKey) : null;
  const [shown, setShown] = useState(PAGE_SIZE);
  const focusFrom = useRef<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const keys = articleKeys.filter(k => c.articles[k]);
  const count = (x: CategoryKey) => keys.filter(k => c.articles[k].category === x).length;
  const inCat = keys.filter(k => !cat || c.articles[k].category === cat);
  // Featured: an editor's pick on the hub (first existing featured key); the newest article on a topic page with enough articles.
  const featured: ArticleKey | undefined = cat
    ? (inCat.length >= 4 ? inCat[0] : undefined)
    : featuredArticleKeys.find(k => c.articles[k]) ?? keys[0];
  const side = cat ? [] : [...featuredArticleKeys.filter(k => k !== featured && c.articles[k]), ...keys.filter(k => k !== featured && !featuredArticleKeys.includes(k))].slice(0, 4);
  const list = inCat.filter(k => k !== featured);
  useEffect(() => setShown(PAGE_SIZE), [cat]);
  // After "show more", move focus to the first newly revealed card so keyboard and screen-reader users continue from there.
  useEffect(() => {
    if (focusFrom.current === null) return;
    listRef.current?.querySelectorAll<HTMLAnchorElement>(':scope > li a')[focusFrom.current]?.focus();
    focusFrom.current = null;
  }, [shown]);
  const more = () => { focusFrom.current = shown; setShown(n => n + PAGE_SIZE); };
  const meta = cat ? p.categories[cat] : null;

  return (
    <>
      <header className="relative isolate overflow-hidden bg-brand-gradient-soft pb-16 pt-8 sm:pb-24 sm:pt-10">
        <BrandGlow className="-z-10 opacity-80" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
        <BrandWaves className="absolute inset-x-0 bottom-0 -z-10 h-16 sm:h-24 lg:h-28" />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-4 inline-flex items-center gap-2.5 font-display text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent-700">
                <span className="h-1 w-8 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{p.eyebrow}
              </p>
              <h1 className="font-display text-[34px] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[52px]"><AccentTail text={meta ? meta.name : p.title} words={meta ? (meta.name.trim().split(/\s+/).length >= 3 ? 2 : 1) : locale === 'vi' ? 3 : 2} /></h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">{meta ? (meta.intro ?? meta.desc) : p.lead}</p>
            </div>
            <p className="inline-flex w-fit items-center gap-2.5 self-start rounded-2xl bg-white/90 px-4 py-2.5 text-[14px] font-semibold text-ink shadow-card ring-1 ring-brand-100 backdrop-blur lg:self-end">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient-vivid text-white"><BookOpen className="h-4 w-4" aria-hidden="true" /></span>
              <span><span className="font-display text-[18px] font-bold text-brand-700">{inCat.length}</span> {t.articles}</span>
            </p>
          </div>
          <div className="mt-9"><TopicChips cat={cat} total={keys.length} count={count} /></div>
        </Container>
      </header>

      {featured && (
        <section className="bg-white pt-10 sm:pt-12" aria-label={t.featured}>
          <Container>
            {side.length > 0 ? (
              <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
                <FeaturedArticle k={featured} />
                <div className="relative overflow-hidden rounded-3xl bg-white px-5 py-2 shadow-card ring-1 ring-brand-100 sm:px-6">
                  <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
                  <p className="inline-flex items-center gap-2 pt-5 font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-brand-700"><span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden="true" />{t.editorsPick}</p>
                  <div className="divide-y divide-brand-100">{side.map((k, i) => <ArticleRow key={k} k={k} index={i} />)}</div>
                </div>
              </div>
            ) : <FeaturedArticle k={featured} />}
          </Container>
        </section>
      )}

      <section className="bg-white py-12 sm:py-16" aria-labelledby="h-list">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-4">
            <div>
              <span className="mb-3 block h-1 w-10 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />
              <h2 id="h-list" className="font-display text-[26px] font-bold tracking-tight text-navy sm:text-[32px]">{meta ? t.inThisTopic : t.latest}</h2>
            </div>
            <p className="text-[14px] text-ink-soft" aria-live="polite" data-testid="article-count">{u.showing.replace('{n}', String(Math.min(shown, list.length))).replace('{total}', String(list.length))}</p>
          </div>
          {list.length === 0 ? <p className="rounded-2xl bg-brand-gradient-soft p-10 text-center text-ink-muted ring-1 ring-brand-100">{u.empty}</p> : (
            <>
              {/* Every card stays in the prerendered HTML (crawlable links); cards past the limit are only hidden. */}
              <ul ref={listRef} id="article-list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {list.map((k, i) => <li key={k} hidden={i >= shown}><ArticleTile k={k} showCategory={!cat} /></li>)}
              </ul>
              {shown < list.length && (
                <div className="mt-12 flex justify-center">
                  <button type="button" onClick={more} aria-controls="article-list" data-testid="article-more"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-brand-600 bg-white px-7 font-display text-[15px] font-semibold text-brand-700 transition hover:bg-brand-50 hover:shadow-glow">
                    <Plus className="h-4 w-4" aria-hidden="true" />{u.more} ({Math.min(PAGE_SIZE, list.length - shown)})
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-gradient-soft py-14 sm:py-20" aria-labelledby="h-topics">
        <BrandWaves flip className="absolute inset-x-0 top-0 -z-10 h-12 opacity-70 sm:h-16" />
        <Container>
          <span className="mb-3 block h-1 w-10 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />
          <h2 id="h-topics" className="font-display text-[26px] font-bold tracking-tight text-navy sm:text-[32px]">{cat ? t.otherTopics : <AccentTail text={t.browseTopics} words={2} />}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryKeys.filter(x => x !== cat && count(x) > 0).map(x => (
              <li key={x}>
                <Link to={path(`category:${x}`)} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-float hover:ring-brand-300 motion-reduce:hover:translate-y-0">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient-vivid transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-[16.5px] font-bold text-navy group-hover:text-brand-700">{p.categories[x].name}</span>
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[12px] font-bold tabular-nums text-brand-700">{count(x)}</span>
                  </span>
                  <span className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-muted">{p.categories[x].desc}</span>
                  <ArrowRight className="mt-4 h-4 w-4 text-brand transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

/* ───────────────────────────────── Article page ───────────────────────────────── */

const bodyText = 'text-[17px] leading-[1.8] text-slate-800 sm:text-[18px]';

/** Article h1 accent: the phrase after the colon ("…: cách áp dụng") when short, otherwise the last two words. */
const titleAccent = (title: string) => {
  const i = title.lastIndexOf(': ');
  const tail = i > 0 ? title.slice(i + 2).trim() : '';
  return tail && tail.length <= 48 ? { accent: tail } : { words: 2 };
};

function Block({ b, id, first, figureNo, locale }: { b: ArticleBlock; id?: string; first?: boolean; figureNo: number; locale: 'vi' | 'en' }) {
  switch (b.type) {
    case 'figure': return b.figure ? <ArticleFigure spec={b.figure} locale={locale} n={figureNo} label={editorial(locale).figure} /> : null;
    case 'h2': return <h2 id={id} className="mt-14 scroll-mt-28 [text-wrap:pretty] font-display text-[24px] font-bold leading-[1.3] tracking-tight text-navy before:mb-4 before:block before:h-1 before:w-10 before:rounded-full before:bg-brand-gradient-vivid before:content-[''] sm:mt-16 sm:text-[30px]">{b.text}</h2>;
    case 'h3': return <h3 className="mt-10 [text-wrap:pretty] font-display text-[19px] font-bold leading-snug text-brand-800 sm:text-[22px]">{b.text}</h3>;
    case 'ul': return (
      <ul className={`mt-6 space-y-3 ${bodyText}`}>
        {b.items?.map(i => <li key={i} className="relative pl-7"><span className="absolute left-1 top-[0.68em] h-2 w-2 rounded-full bg-brand-gradient-vivid" aria-hidden="true" />{i}</li>)}
      </ul>
    );
    case 'ol': return (
      <ol className={`mt-6 space-y-3.5 ${bodyText}`}>
        {b.items?.map((i, n) => <li key={i} className="relative pl-11"><span className="absolute left-0 top-[0.15em] flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient font-display text-[13px] font-bold text-white shadow-glow" aria-hidden="true">{n + 1}</span>{i}</li>)}
      </ol>
    );
    case 'quote': return (
      <blockquote className="relative my-12 overflow-hidden rounded-2xl bg-brand-gradient-soft py-8 pl-14 pr-6 ring-1 ring-brand-100 sm:py-10 sm:pl-20 sm:pr-10">
        <span className="absolute inset-y-0 left-0 w-1.5 bg-brand-gradient-vivid" aria-hidden="true" />
        <svg viewBox="0 0 32 32" className="absolute left-5 top-8 h-7 w-7 text-accent-500 sm:left-7 sm:top-10 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true"><path d="M13 7C7.5 8.4 4 12.6 4 18.4V25h9v-9H8.4c.3-3.4 2.2-5.6 5.4-6.6L13 7zm15 0c-5.5 1.4-9 5.6-9 11.4V25h9v-9h-4.6c.3-3.4 2.2-5.6 5.4-6.6L28 7z" /></svg>
        <p className="font-display text-[21px] font-semibold leading-[1.5] text-navy sm:text-[25px]">{b.text}</p>
      </blockquote>
    );
    default: return <p className={first ? 'text-[18px] leading-[1.75] text-navy sm:text-[21px]' : `mt-6 ${bodyText}`}>{b.text}</p>;
  }
}

/** Subtle inline CTA placed mid-article: the article's main module + demo / quote (data-testid kept for e2e). */
function InlineCta({ modules, articleKey }: { modules: SolutionKey[]; articleKey: string }) {
  const { c, locale, path } = useLocale();
  const t = c.ui.articleCta;
  const m = modules[0];
  return (
    <aside className="relative my-12 overflow-hidden rounded-2xl bg-brand-gradient-soft shadow-card ring-1 ring-brand-100" data-testid="article-cta" aria-label={t.eyebrow}>
      <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><SolutionIcon k={m} className="h-6 w-6" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-accent-700">{t.eyebrow}</p>
          <p className="mt-1 font-display text-[16.5px] font-semibold leading-snug text-navy">{editorial(locale).inlineCtaText.replace('{module}', c.solutions[m].name)}</p>
          <div className="mt-2 flex flex-wrap gap-x-6 text-[14.5px] font-semibold">
            <Link to={path(`solution:${m}`)} className="inline-flex min-h-[44px] items-center gap-1 text-brand-700 hover:underline">{t.module}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to={`${path('demo')}?source=article&article=${encodeURIComponent(articleKey)}`} className="inline-flex min-h-[44px] items-center text-ink-muted hover:text-brand">{t.demo}</Link>
            <Link to={path('quote')} className="inline-flex min-h-[44px] items-center text-ink-muted hover:text-brand">{t.quote}</Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** FAQ accordion (native details: works before hydration; same Q/A as the FAQPage JSON-LD). */
function ArticleFaq({ faq, title }: { faq: { q: string; a: string }[]; title: string }) {
  return (
    <section aria-labelledby="h-faq" className="mt-16">
      <h2 id="h-faq" className="scroll-mt-28 font-display text-[24px] font-bold tracking-tight text-navy before:mb-4 before:block before:h-1 before:w-10 before:rounded-full before:bg-brand-gradient-vivid before:content-[''] sm:text-[30px]">{title}</h2>
      <div className="mt-6 divide-y divide-brand-100 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-brand-100">
        {faq.map(f => (
          <details key={f.q} className="group open:bg-brand-50/50">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-display text-[16px] font-semibold leading-snug text-navy hover:text-brand-700 group-open:text-brand-800 sm:px-6">
              {f.q}
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-transform group-open:rotate-45 group-open:bg-brand-gradient group-open:text-white group-open:ring-0 motion-reduce:transition-none"><Plus className="h-4 w-4" aria-hidden="true" /></span>
            </summary>
            <p className="px-5 pb-5 text-[16px] leading-[1.75] text-slate-700 sm:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Article({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const a = c.articles[page.param as ArticleKey];
  const body = useArticleBody(a.key, locale);
  const u = c.ui.article;
  const t = editorial(locale);
  const cat = categoryName(c, a.category);
  const blocks = body?.body ?? [];
  const h2Key = blocks.filter(b => b.type === 'h2').map(b => b.text ?? '').join('\n');
  const toc: TocItem[] = useMemo(() => {
    const h2s = h2Key ? h2Key.split('\n') : [];
    const ids = headingIds(h2s);
    const items = h2s.map((text, i) => ({ id: ids[i], text }));
    if (body?.faq.length) items.push({ id: 'h-faq', text: u.faq });
    return items;
  }, [h2Key, body?.faq.length, u.faq]);
  // Inline CTA goes just before the middle H2 (never before the first one).
  const h2Index = blocks.map((b, i) => (b.type === 'h2' ? i : -1)).filter(i => i >= 0);
  const ctaAt = a.modules[0] && h2Index.length >= 3 ? h2Index[Math.floor(h2Index.length / 2)] : -1;
  const related = [...a.related.filter(k => k in c.articles), ...articleKeys.filter(k => c.articles[k]?.category === a.category && !a.related.includes(k))]
    .filter(k => k !== a.key).slice(0, 3) as ArticleKey[];
  const shareLabels = { share: t.share, copy: t.copy, copied: t.copied, shareOn: t.shareOn };
  const pagePath = path(`article:${a.key}`);
  const updated = a.updated && a.updated !== a.published ? a.updated : undefined;
  let h2n = 0, fig = 0;

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <article>
        <header className="relative isolate overflow-hidden bg-brand-gradient-soft pb-28 pt-8 sm:pb-44 sm:pt-10">
          <BrandGlow className="-z-10 opacity-80" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
          <BrandWaves className="absolute inset-x-0 bottom-0 -z-10 h-20 sm:h-28 lg:h-32" />
          <Container className="relative max-w-[1120px]">
            <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
            <Link to={path(`category:${a.category}`)} className="inline-flex min-h-[32px] items-center gap-2 rounded-full bg-white px-3.5 font-display text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-700 shadow-sm ring-1 ring-accent-200 transition hover:bg-accent-50 hover:ring-accent-300"><span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />{cat}</Link>
            <h1 className="mt-5 max-w-[24ch] font-display text-[30px] font-extrabold leading-[1.16] tracking-tight text-navy sm:text-[44px] lg:text-[50px]"><AccentTail text={a.title} {...titleAccent(a.title)} /></h1>
            <p className="mt-5 max-w-3xl text-[17.5px] leading-relaxed text-ink-muted sm:text-[20px]">{a.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-ink-muted">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-card ring-2 ring-brand-100"><LogoMark className="h-6 w-6" /></span>
                <span className="leading-tight"><span className="sr-only">{u.by}: </span><span className="block font-semibold text-ink">{a.author}</span>
                  <span className="text-[13px] text-ink-soft">HROnline</span></span>
              </span>
              <span className="hidden h-8 w-px bg-brand-200 sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand" aria-hidden="true" /><span className="sr-only">{u.published}: </span><time dateTime={a.published}>{formatDate(a.published, locale)}</time></span>
              {updated && <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-4 w-4 text-brand" aria-hidden="true" />{u.updated}: <time dateTime={updated}>{formatDate(updated, locale)}</time></span>}
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" aria-hidden="true" />{a.readingMinutes} {u.minutes}</span>
            </div>
          </Container>
        </header>

        <Container className="relative -mt-20 max-w-[1120px] sm:-mt-36">
          <FramedShot id={a.cover} label={cat} priority caption={c.shots[a.cover]?.caption ?? t.coverNote} sizes="(min-width: 1120px) 1056px, 100vw" />
        </Container>

        <Container className="pb-16 pt-10 sm:pb-20 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[240px_minmax(0,720px)_240px] xl:justify-between">
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] space-y-8 overflow-y-auto pb-6 pr-1">
                <TocDesktop items={toc} title={t.onThisPage} />
                <div className="border-t border-brand-100 pt-6"><ShareBar path={pagePath} title={a.title} labels={shareLabels} /></div>
              </div>
            </aside>

            <div id="article-body" className="min-w-0 max-w-[720px]">
              <div className="mb-10 lg:hidden"><TocMobile items={toc} title={t.toc} count={locale === 'vi' ? `${toc.length} mục` : `${toc.length} sections`} /></div>
              {body ? (
                <div>
                  {blocks.map((b, i) => {
                    const id = b.type === 'h2' ? toc[h2n++]?.id : undefined;
                    const n = b.type === 'figure' ? ++fig : fig;
                    return (
                      <Fragment key={i}>
                        {i === ctaAt && <InlineCta modules={a.modules} articleKey={a.key} />}
                        <Block b={b} id={id} first={i === 0 && b.type === 'p'} figureNo={n} locale={locale} />
                      </Fragment>
                    );
                  })}
                  {ctaAt < 0 && a.modules[0] && <InlineCta modules={a.modules} articleKey={a.key} />}
                </div>
              ) : <div className="space-y-4" aria-busy="true">{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="h-4 animate-pulse rounded bg-slate-200" style={{ width: `${100 - (i % 3) * 12}%` }} />)}</div>}

              {body && body.faq.length > 0 && <ArticleFaq faq={body.faq} title={u.faq} />}

              <footer className="mt-14 flex flex-col gap-5 border-t border-brand-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <Link to={path(`category:${a.category}`)} className="inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-semibold text-brand-700 hover:underline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />{cat}
                </Link>
                <ShareBar path={pagePath} title={a.title} labels={shareLabels} />
              </footer>
            </div>

            {a.modules.length > 0 && (
              <aside className="hidden xl:block" aria-label={u.modules}>
                <div className="sticky top-28 overflow-hidden rounded-2xl bg-brand-gradient-soft p-5 shadow-card ring-1 ring-brand-100">
                  <span className="absolute inset-x-0 top-0 h-1 bg-brand-gradient-vivid" aria-hidden="true" />
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-brand-700">{u.modules}</p>
                  <ul className="mt-3 space-y-1">
                    {a.modules.map(k => (
                      <li key={k}>
                        <Link to={path(`solution:${k}`)} className="group flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-1.5 text-[14.5px] font-semibold leading-snug text-navy hover:bg-white hover:text-brand-700">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand shadow-sm ring-1 ring-brand-100 transition group-hover:bg-brand-gradient-vivid group-hover:text-white group-hover:ring-0"><SolutionIcon k={k} className="h-4 w-4" /></span>
                          {c.solutions[k].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <LinkButton to={`${path('demo')}?source=article&article=${encodeURIComponent(a.key)}`} size="md" className="mt-4 w-full" event="click_demo">{c.ui.articleCta.demo}</LinkButton>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="relative isolate overflow-hidden bg-canvas py-14 sm:py-20" aria-labelledby="h-related">
          <BrandWaves flip className="absolute inset-x-0 top-0 -z-10 h-12 opacity-70 sm:h-16" />
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-related" className="font-display text-[26px] font-bold tracking-tight text-navy before:mb-3 before:block before:h-1 before:w-10 before:rounded-full before:bg-brand-gradient-vivid before:content-[''] sm:text-[32px]">{u.related}</h2>
              <Link to={path('insights')} className="hidden min-h-[44px] items-center gap-1.5 font-display text-[15px] font-semibold text-brand-700 hover:underline sm:inline-flex">{t.backToBlog}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(k => <li key={k}><ArticleTile k={k} /></li>)}</ul>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
