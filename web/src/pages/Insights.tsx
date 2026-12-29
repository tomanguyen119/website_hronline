import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Clock, Lightbulb, Plus, RefreshCw, Scale } from 'lucide-react';
import { articleKeys, categoryKeys, featuredArticleKeys, type ArticleKey, type CategoryKey, type PageDef, type SolutionKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import type { ArticleBlock } from '../content/types';
import { useArticleBody } from '../content/articles';
import { site } from '../config/site';
import { Container, LinkButton } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { SolutionIcon } from '../components/icons';
import { ArticleFigure } from '../components/content/ArticleFigure';
import { ArticleCover } from '../components/content/Cover';
import { ModulePromo, modulePhone } from '../components/content/ModulePromo';
import { PhoneShot, ShotNote, hasMap } from '../components/shots/RealShot';
import { ArticleRow, ArticleTile, FeaturedArticle, categoryName } from '../components/content/EditorialCards';
import { ReadingProgress, ShareBar, TocDesktop, TocMobile, type TocItem } from '../components/content/ReadingKit';
import { editorial, headingIds } from '../components/content/strings';

const PAGE_SIZE = 12;
const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

/** Soft wave bands in the top-right corner of the editorial headers (decorative). */
function HeroWaves() {
  return (
    <svg viewBox="0 0 720 420" preserveAspectRatio="xMaxYMin slice" aria-hidden="true" focusable="false" className="pointer-events-none absolute right-0 top-0 -z-10 h-[300px] w-[55%] min-w-[420px] sm:h-[420px]">
      <path d="M260 0 C 360 120 520 170 720 150 V0Z" fill="#E3F8F3" />
      <path d="M380 0 C 460 80 590 110 720 96 V0Z" fill="#D2F1EC" opacity=".8" />
      <path d="M120 0 C 220 190 470 300 720 270" fill="none" stroke="#C8E2F5" strokeWidth="2" />
      <path d="M200 0 C 300 150 500 230 720 210" fill="none" stroke="#FFFFFF" strokeWidth="3" />
    </svg>
  );
}

/* ───────────────────────────── Blog hub + topic pages ───────────────────────────── */

/** Topic tabs: one row that scrolls sideways on phones (edge fade), wraps on desktop. Links = crawlable topic pages (legacy URLs). */
function TopicTabs({ cat, total, count }: { cat: CategoryKey | null; total: number; count: (k: CategoryKey) => number }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.insights;
  const t = editorial(locale);
  const tab = (on: boolean) => `inline-flex min-h-[44px] sm:min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[14px] font-medium transition-colors ${on
    ? 'bg-navy text-white' : 'bg-white text-ink ring-1 ring-slate-200 hover:text-brand-700 hover:ring-brand-300'}`;
  const num = (on: boolean, n: number) => <span className={`text-[12.5px] tabular-nums ${on ? 'text-white/75' : 'text-ink-soft'}`}>{n}</span>;
  return (
    <nav aria-label={t.topicTabs} className="relative">
      <ul className={`-mx-5 flex gap-1.5 overflow-x-auto px-5 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 ${hideScrollbar}`}>
        <li><Link to={path('insights')} aria-current={!cat ? 'page' : undefined} className={tab(!cat)}>{t.allArticles}{num(!cat, total)}</Link></li>
        {categoryKeys.filter(x => count(x) > 0 || x === cat).map(x => (
          <li key={x}><Link to={path(`category:${x}`)} aria-current={cat === x ? 'page' : undefined} className={tab(cat === x)}>{p.categories[x].name}{num(cat === x, count(x))}</Link></li>
        ))}
      </ul>
      <span className="pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l from-white sm:-right-8 lg:hidden" aria-hidden="true" />
    </nav>
  );
}

/** Stable re-order: each next item is the earliest one whose topic differs from the last two placed (falls back to order). */
function mixTopics<T>(items: T[], topic: (x: T) => string): T[] {
  const left = [...items];
  const out: T[] = [];
  while (left.length) {
    const recent = out.slice(-2).map(topic);
    const i = left.findIndex(x => !recent.includes(topic(x)));
    out.push(...left.splice(i < 0 ? 0 : i, 1));
  }
  return out;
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
  // Lead story: an editor's pick on the hub; the newest article on a topic page. Secondary: the next 4.
  const featured: ArticleKey | undefined = cat ? inCat[0] : featuredArticleKeys.find(k => c.articles[k]) ?? keys[0];
  const pool = cat ? inCat : [...featuredArticleKeys.filter(k => c.articles[k]), ...keys.filter(k => !featuredArticleKeys.includes(k))];
  const side = inCat.length >= 6 ? pool.filter(k => k !== featured).slice(0, 4) : [];
  const rest = inCat.filter(k => k !== featured && !side.includes(k));
  // Blog hub: keep the newest-first order but avoid runs of one topic (a batch of AI articles would otherwise fill the first screens with identical covers).
  const list = cat ? rest : mixTopics(rest, k => c.articles[k].category);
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
      <header className="relative isolate overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F3F9FD] to-white pb-8 pt-8 sm:pt-10">
        <HeroWaves />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="mb-3 inline-flex items-center gap-2 font-display text-[12.5px] font-semibold uppercase tracking-[0.16em] text-accent-700"><BookOpen className="h-4 w-4" aria-hidden="true" />{p.eyebrow}</p>
              <h1 className="font-display text-[34px] font-bold leading-[1.1] tracking-tight text-navy [text-wrap:balance] sm:text-[48px]">{meta ? meta.name : p.title}</h1>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-muted sm:text-[18.5px]">{meta ? (meta.intro ?? meta.desc) : p.lead}</p>
            </div>
            <p className="text-[14px] text-ink-muted"><span className="font-display text-[22px] font-bold tabular-nums text-navy">{inCat.length}</span> {t.articles}</p>
          </div>
          <div className="mt-7"><TopicTabs cat={cat} total={keys.length} count={count} /></div>
        </Container>
      </header>

      {featured && (
        <section className="bg-white pt-10 sm:pt-14" aria-label={t.leadStory}>
          <Container>
            {side.length > 0 ? (
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
                <FeaturedArticle k={featured} />
                <div>
                  <h2 className="border-b border-slate-200 pb-3 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-brand-700">{t.editorsPick}</h2>
                  <div className="divide-y divide-slate-100">{side.map(k => <ArticleRow key={k} k={k} />)}</div>
                </div>
              </div>
            ) : <div className="max-w-4xl"><FeaturedArticle k={featured} /></div>}
          </Container>
        </section>
      )}

      <section className="bg-white py-12 sm:py-16" aria-labelledby="h-list">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-4">
            <h2 id="h-list" className="font-display text-[24px] font-bold tracking-tight text-navy sm:text-[30px]">{meta ? t.inThisTopic : t.latest}</h2>
            <p className="text-[14px] text-ink-soft" aria-live="polite" data-testid="article-count">{u.showing.replace('{n}', String(Math.min(shown, list.length))).replace('{total}', String(list.length))}</p>
          </div>
          {list.length === 0 ? <p className="rounded-2xl bg-brand-50 p-10 text-center text-ink-muted ring-1 ring-brand-100">{u.empty}</p> : (
            <>
              {/* Every card stays in the prerendered HTML (crawlable links, same URLs); cards past the limit are only hidden. */}
              <ul ref={listRef} id="article-list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-9">
                {list.map((k, i) => <li key={k} hidden={i >= shown}><ArticleTile k={k} showCategory={!cat} /></li>)}
              </ul>
              {shown < list.length && (
                <div className="mt-12 flex justify-center">
                  <button type="button" onClick={more} aria-controls="article-list" data-testid="article-more"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 font-display text-[15px] font-semibold text-navy transition hover:border-brand-400 hover:text-brand-700">
                    <Plus className="h-4 w-4" aria-hidden="true" />{u.more} ({Math.min(PAGE_SIZE, list.length - shown)})
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-[#F3F9FD] py-14 sm:py-20" aria-labelledby="h-topics">
        <Container>
          <h2 id="h-topics" className="font-display text-[24px] font-bold tracking-tight text-navy sm:text-[30px]">{cat ? t.otherTopics : t.browseTopics}</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryKeys.filter(x => x !== cat && count(x) > 0).map(x => (
              <li key={x}>
                <Link to={path(`category:${x}`)} className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-card ring-1 ring-slate-200 transition hover:ring-brand-300">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-[16.5px] font-semibold text-navy group-hover:text-brand-700">{p.categories[x].name}</span>
                    <span className="text-[13px] tabular-nums text-ink-soft">{count(x)}</span>
                  </span>
                  <span className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-muted">{p.categories[x].desc}</span>
                  <ArrowRight className="mt-4 h-4 w-4 text-brand-700 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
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
const h2Class = 'mt-14 scroll-mt-28 border-t border-slate-200 pt-10 font-display text-[24px] font-bold leading-[1.28] tracking-tight text-navy [text-wrap:pretty] sm:mt-16 sm:pt-12 sm:text-[30px]';

const calloutStyle = {
  tip: { box: 'bg-accent-50/70 ring-accent-100', icon: 'bg-white text-accent-700 ring-accent-100', Icon: Lightbulb },
  warning: { box: 'bg-[#FFF8EB] ring-[#F5DFB3]', icon: 'bg-white text-[#9A5B00] ring-[#F5DFB3]', Icon: AlertTriangle },
  law: { box: 'bg-brand-50 ring-brand-100', icon: 'bg-white text-brand-700 ring-brand-200', Icon: Scale },
} as const;

function Block({ b, id, first, figureNo, locale, n }: { b: ArticleBlock; id?: string; first?: boolean; figureNo: number; locale: 'vi' | 'en'; n: number }) {
  const t = editorial(locale);
  switch (b.type) {
    case 'figure': return b.figure ? <ArticleFigure spec={b.figure} locale={locale} n={figureNo} label={t.figure} /> : null;
    case 'h2': return <h2 id={id} className={h2Class}>{b.text}</h2>;
    case 'h3': return <h3 className="mt-10 font-display text-[19px] font-semibold leading-snug text-navy [text-wrap:pretty] sm:text-[22px]">{b.text}</h3>;
    case 'ul': return (
      <ul className={`mt-6 space-y-3 ${bodyText}`}>
        {b.items?.map(i => <li key={i} className="relative pl-7"><span className="absolute left-1.5 top-[0.72em] h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />{i}</li>)}
      </ul>
    );
    case 'ol': return (
      <ol className={`mt-6 space-y-3.5 ${bodyText}`}>
        {b.items?.map((i, k) => <li key={i} className="relative pl-10"><span className="absolute left-0 top-[0.2em] flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 font-display text-[13px] font-bold text-brand-700 ring-1 ring-brand-200" aria-hidden="true">{k + 1}</span>{i}</li>)}
      </ol>
    );
    case 'quote': return (
      <blockquote className="my-10 border-l-4 border-accent-500 pl-6 sm:pl-8">
        <p className="font-display text-[20px] font-medium leading-[1.55] text-navy sm:text-[23px]">{b.text}</p>
      </blockquote>
    );
    case 'table': return (
      <figure className="my-10">
        {/* Phones: each row becomes a small card (label · value), so a 3+ column table reads without sideways scrolling. */}
        {b.head.length >= 3 && (
          <dl className="space-y-3 sm:hidden">
            {b.rows.map((r, i) => (
              <div key={i} className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                <dt className="bg-[#F3F9FD] px-4 py-2.5 font-display text-[15.5px] font-semibold leading-snug text-navy">{r[0]}</dt>
                {r.slice(1).map((cell, j) => (
                  <dd key={j} className="border-t border-slate-100 px-4 py-2.5 text-[15px] leading-relaxed text-slate-700">
                    <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-soft">{b.head[j + 1]}</span>{cell}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        )}
        <div className={`overflow-x-auto rounded-2xl ring-1 ring-slate-200 ${b.head.length >= 3 ? 'hidden sm:block' : ''}`} role="region" aria-label={b.caption ?? `${locale === 'vi' ? 'Bảng' : 'Table'} ${n}`} tabIndex={0}>
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-relaxed">
            <thead className="bg-[#F3F9FD]"><tr>{b.head.map(h => <th key={h} scope="col" className="border-b border-slate-200 px-4 py-3 font-display text-[14px] font-semibold text-navy">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i} className="even:bg-slate-50/60">{r.map((cell, j) => j === 0
              ? <th key={j} scope="row" className="border-b border-slate-100 px-4 py-3 align-top font-semibold text-navy">{cell}</th>
              : <td key={j} className="border-b border-slate-100 px-4 py-3 align-top text-slate-700">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        {b.caption && <figcaption className="mt-3 text-[14px] text-ink-soft">{b.caption}</figcaption>}
      </figure>
    );
    case 'callout': {
      const st = calloutStyle[b.tone] ?? calloutStyle.tip;
      return (
        <aside className={`my-10 flex gap-4 rounded-2xl p-5 ring-1 sm:p-7 ${st.box}`} aria-label={b.title ?? t[b.tone]}>
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ${st.icon}`}><st.Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="font-display text-[12.5px] font-bold uppercase tracking-[0.12em] text-ink-muted">{t[b.tone]}</p>
            {b.title && <p className="mt-1 font-display text-[17px] font-semibold leading-snug text-navy">{b.title}</p>}
            <p className="mt-1.5 text-[16.5px] leading-[1.7] text-slate-800">{b.text}</p>
          </div>
        </aside>
      );
    }
    case 'steps': return (
      <ol className="my-10 space-y-0">
        {b.items.map((st, i) => (
          <li key={st.title} className="relative flex gap-5 pb-8 last:pb-0">
            {i < b.items.length - 1 && <span className="absolute left-[19px] top-11 bottom-1 w-px bg-brand-200" aria-hidden="true" />}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display text-[15px] font-bold text-white" aria-hidden="true">{i + 1}</span>
            <div className="min-w-0 pt-1.5">
              <p className="font-display text-[17.5px] font-semibold leading-snug text-navy">{st.title}</p>
              <p className="mt-1.5 text-[16.5px] leading-[1.7] text-slate-700">{st.text}</p>
            </div>
          </li>
        ))}
      </ol>
    );
    default: return <p className={first ? 'text-[19px] leading-[1.75] text-navy sm:text-[21px]' : `mt-6 ${bodyText}`}>{b.text}</p>;
  }
}

/** Subtle inline CTA placed mid-article: the article's main module + demo / quote (data-testid kept for e2e). */
function InlineCta({ modules, articleKey }: { modules: SolutionKey[]; articleKey: string }) {
  const { c, locale, path } = useLocale();
  const t = c.ui.articleCta;
  const m = modules[0];
  return (
    <aside className="my-12 rounded-2xl bg-white p-5 shadow-card ring-1 ring-slate-200 sm:p-6" data-testid="article-cta" aria-label={t.eyebrow}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100"><SolutionIcon k={m} className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-accent-700">{t.eyebrow}</p>
          <p className="mt-1 font-display text-[16.5px] font-semibold leading-snug text-navy">{editorial(locale).inlineCtaText.replace('{module}', c.solutions[m].name)}</p>
          <div className="mt-2 flex flex-wrap gap-x-6 text-[14.5px] font-semibold">
            <Link to={path(`solution:${m}`)} className="inline-flex min-h-[44px] items-center gap-1 text-brand-700 hover:underline">{t.module}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <Link to={`${path('demo')}?source=article&article=${encodeURIComponent(articleKey)}`} className="inline-flex min-h-[44px] items-center text-ink-muted hover:text-brand-700">{t.demo}</Link>
            <Link to={`${path('consultation')}?source=article&article=${encodeURIComponent(articleKey)}`} className="inline-flex min-h-[44px] items-center text-ink-muted hover:text-brand-700">{c.ui.cta.consult}</Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Contextual closing CTA: the article's module with a real phone screen, "Liên hệ tư vấn" first. */
function ArticleCtaCard({ module, articleKey }: { module?: SolutionKey; articleKey: string }) {
  const { c, locale } = useLocale();
  const t = editorial(locale);
  const name = module ? c.solutions[module].name : 'HROnline';
  return <ModulePromo module={module} eyebrow={t.ctaEyebrow} title={t.ctaTitle.replace('{module}', name)} text={t.ctaText} points={t.ctaPoints}
    source="article" sourceId={articleKey} headingId="h-article-cta" className="mt-16" />;
}

/** FAQ accordion (native details: works before hydration; same Q/A as the FAQPage JSON-LD). */
function ArticleFaq({ faq, title }: { faq: { q: string; a: string }[]; title: string }) {
  return (
    <section aria-labelledby="h-faq" className="mt-4">
      <h2 id="h-faq" className={h2Class}>{title}</h2>
      <div className="mt-6 space-y-3">
        {faq.map(f => (
          <details key={f.q} className="group rounded-2xl bg-white ring-1 ring-slate-200 transition-colors open:bg-[#F7FBFE] open:ring-brand-200">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 font-display text-[16.5px] font-semibold leading-snug text-navy hover:text-brand-700 sm:px-6 [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-transform group-open:rotate-45 motion-reduce:transition-none"><Plus className="h-4 w-4" aria-hidden="true" /></span>
            </summary>
            <p className="px-5 pb-5 text-[16px] leading-[1.75] text-slate-700 sm:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Reviewer (site.reviewer) with photo when the reviewer is the founder (real photo in /images/team). */
function Reviewer() {
  const { locale } = useLocale();
  const t = editorial(locale);
  const r = site.reviewer;
  const photo = r.name === site.founder.name ? '/images/team/nguyen-thanh-danh-400.webp' : undefined;
  return (
    <div className="flex items-center gap-3">
      {photo
        ? <img src={photo} width={48} height={48} alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow-sm" />
        : <span className="h-12 w-12 rounded-full bg-brand-50 ring-2 ring-white" aria-hidden="true" />}
      <p className="leading-tight">
        <span className="block text-[13px] text-ink-soft">{t.reviewedBy}</span>
        <span className="text-[15px] font-semibold text-navy">{r.name}</span> <span className="text-[14px] text-ink-muted">– {r.role[locale]}</span>
      </p>
    </div>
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
  const updated = a.updated ?? a.published;
  const railShot = modulePhone(a.modules[0]);
  let h2n = 0, fig = 0, tables = 0;

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <article>
        <header className="relative isolate overflow-hidden bg-gradient-to-b from-[#F3F9FD] to-white pb-10 pt-8 sm:pb-16 sm:pt-10">
          <HeroWaves />
          <Container className="relative">
            <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
              <div className="min-w-0">
                <Link to={path(`category:${a.category}`)} className="inline-flex min-h-[34px] items-center gap-2 rounded-full bg-white px-3.5 font-display text-[12.5px] font-semibold uppercase tracking-[0.12em] text-accent-700 shadow-sm ring-1 ring-accent-100 transition hover:ring-accent-300">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />{cat}
                </Link>
                <h1 className="mt-5 font-display text-[32px] font-bold leading-[1.12] tracking-tight text-navy [text-wrap:balance] sm:text-[44px] lg:text-[50px]">{a.title}</h1>
                <p className="mt-5 max-w-[60ch] text-[17.5px] leading-relaxed text-ink-muted sm:text-[19px]">{a.description}</p>
                <div className="mt-7"><Reviewer /></div>
                <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5"><RefreshCw className="h-4 w-4 text-brand-700" aria-hidden="true" />{t.updatedOn}: <time dateTime={updated}>{formatDate(updated, locale)}</time></span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-700" aria-hidden="true" />{a.readingMinutes} {t.minRead}</span>
                </p>
                <p className="mt-2 text-[14px] text-ink-soft">{t.compiledBy}: {a.author}{a.updated && a.updated !== a.published && <> · {u.published}: <time dateTime={a.published}>{formatDate(a.published, locale)}</time></>}</p>
              </div>
              <div className="overflow-hidden rounded-3xl bg-white shadow-shot ring-1 ring-slate-200">
                <ArticleCover k={a.key} priority zoom={false} sizes="(min-width: 1024px) 560px, 100vw" />
              </div>
            </div>
          </Container>
        </header>

        <Container className="pb-16 pt-8 sm:pb-20 sm:pt-12">
          <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[230px_minmax(0,68ch)_260px] xl:justify-between">
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] space-y-8 overflow-y-auto pb-6 pr-1">
                <TocDesktop items={toc} title={t.onThisPage} />
                <div className="border-t border-slate-200 pt-6"><ShareBar path={pagePath} title={a.title} labels={shareLabels} /></div>
              </div>
            </aside>

            <div id="article-body" className="min-w-0 max-w-[68ch]">
              <div className="mb-10 lg:hidden"><TocMobile items={toc} title={t.toc} count={locale === 'vi' ? `${toc.length} mục` : `${toc.length} sections`} /></div>
              {body ? (
                <div>
                  {blocks.map((b, i) => {
                    const id = b.type === 'h2' ? toc[h2n++]?.id : undefined;
                    const n = b.type === 'figure' ? ++fig : fig;
                    const tn = b.type === 'table' ? ++tables : tables;
                    return (
                      <Fragment key={i}>
                        {i === ctaAt && <InlineCta modules={a.modules} articleKey={a.key} />}
                        <Block b={b} id={id} first={i === 0 && b.type === 'p'} figureNo={n} locale={locale} n={tn} />
                      </Fragment>
                    );
                  })}
                  {ctaAt < 0 && a.modules[0] && <InlineCta modules={a.modules} articleKey={a.key} />}
                </div>
              ) : <div className="space-y-4" aria-busy="true">{[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="h-4 animate-pulse rounded bg-slate-200" style={{ width: `${100 - (i % 3) * 12}%` }} />)}</div>}

              {body && body.faq.length > 0 && <ArticleFaq faq={body.faq} title={u.faq} />}

              <ArticleCtaCard module={a.modules[0]} articleKey={a.key} />

              <footer className="mt-12 flex flex-col gap-5 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <Link to={path(`category:${a.category}`)} className="inline-flex min-h-[44px] items-center gap-2 font-display text-[15px] font-semibold text-brand-700 hover:underline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />{cat}
                </Link>
                <ShareBar path={pagePath} title={a.title} labels={shareLabels} />
              </footer>
            </div>

            {a.modules.length > 0 && (
              <aside className="hidden xl:block" aria-label={u.modules}>
                <div className="sticky top-28 rounded-2xl bg-white p-5 shadow-card ring-1 ring-slate-200">
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-accent-700">{u.modules}</p>
                  <ul className="mt-3 space-y-1">
                    {a.modules.map(k => (
                      <li key={k}>
                        <Link to={path(`solution:${k}`)} className="group flex min-h-[44px] items-center gap-3 rounded-lg px-2 py-1.5 text-[14.5px] font-semibold leading-snug text-navy hover:bg-brand-50 hover:text-brand-700">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100"><SolutionIcon k={k} className="h-4 w-4" /></span>
                          {c.solutions[k].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {railShot && <div className="mt-4 rounded-xl bg-gradient-to-b from-[#F3F9FD] to-[#EAF8F5] px-6 pt-5 ring-1 ring-brand-100"><PhoneShot shot={railShot} crop="780/1000" fade decorative className="mx-auto w-[150px]" /></div>}
                  {railShot && <ShotNote map={hasMap(railShot)} className="mt-2 !text-[11px]" />}
                  <LinkButton to={`${path('demo')}?source=article&article=${encodeURIComponent(a.key)}`} size="md" className="mt-4 w-full" event="click_demo">{c.ui.articleCta.demo}</LinkButton>
                  <Link to={`${path('consultation')}?source=article&article=${encodeURIComponent(a.key)}`} className="mt-1 flex min-h-[44px] items-center justify-center text-[14.5px] font-semibold text-brand-700 hover:underline">{c.ui.cta.consult}</Link>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F3F9FD] py-14 sm:py-20" aria-labelledby="h-related">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-related" className="font-display text-[24px] font-bold tracking-tight text-navy sm:text-[30px]">{u.related}</h2>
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
