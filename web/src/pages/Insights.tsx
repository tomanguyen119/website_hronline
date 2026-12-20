import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Clock, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articleKeys, categoryKeys, type ArticleKey, type CategoryKey, type PageDef } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import type { ArticleBlock } from '../content/types';
import { useArticleBody } from '../content/articles';
import figureSizes from '../content/article-figures.json';
import { figureImagePath } from '../components/diagrams/types';
import { Container, Section, SectionHead } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';
import { ShotFrame } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { ArticleCard, SolutionCard } from '../components/cards';
import { LinkButton } from '../components/ui';
import type { SolutionKey } from '../i18n/routes';

/** Contextual CTA after the article body: links to the article's first HROnline module. */
function ArticleCta({ module, articleKey }: { module: SolutionKey; articleKey: string }) {
  const { c, path } = useLocale();
  const t = c.ui.articleCta;
  return (
    <aside className="mt-12 rounded-xl bg-navy p-6 text-white sm:p-8" data-testid="article-cta" aria-label={t.eyebrow}>
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-300">{t.eyebrow}</p>
      <p className="mt-2 font-display text-xl font-bold leading-snug">{t.text.replace('{module}', c.solutions[module].name)}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <LinkButton to={path(`solution:${module}`)} variant="light" event="click_article_cta" arrow>{t.module}</LinkButton>
        <LinkButton to={`${path('demo')}?source=article&article=${encodeURIComponent(articleKey)}`} variant="white" event="click_demo">{t.demo}</LinkButton>
        <LinkButton to={path('quote')} variant="white" event="click_quote">{t.quote}</LinkButton>
      </div>
    </aside>
  );
}

const PAGE_SIZE = 12;

export function InsightsIndex({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.insights;
  const u = c.ui.article;
  const cat = page.kind === 'category' ? (page.param as CategoryKey) : null;
  const [shown, setShown] = useState(PAGE_SIZE);
  const focusFrom = useRef<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const keys = articleKeys.filter(k => c.articles[k]);
  const list = keys.filter(k => !cat || c.articles[k].category === cat);
  useEffect(() => setShown(PAGE_SIZE), [cat]);
  // After "show more", move focus to the first newly revealed card so keyboard and screen-reader users continue from there.
  useEffect(() => {
    if (focusFrom.current === null) return;
    listRef.current?.querySelectorAll<HTMLAnchorElement>('li > a')[focusFrom.current]?.focus();
    focusFrom.current = null;
  }, [shown]);
  const more = () => { focusFrom.current = shown; setShown(n => n + PAGE_SIZE); };
  const count = (x: CategoryKey) => keys.filter(k => c.articles[k].category === x).length;
  const chip = (on: boolean) => `inline-flex rounded-full px-3.5 py-1.5 text-[14px] font-semibold ring-1 transition ${on ? 'bg-brand text-white ring-brand' : 'bg-white text-ink ring-slate-200 hover:text-brand hover:ring-brand/40'}`;
  const meta = cat ? p.categories[cat] : null;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={meta ? p.eyebrow : p.eyebrow} title={meta ? meta.name : p.title} lead={meta ? meta.desc : p.lead} />
      <Section tone="canvas" className="!pt-12">
        <nav className="mb-8" aria-label={u.categories}>
          <ul className="flex flex-wrap gap-2">
            <li><Link to={path('insights')} aria-current={!cat ? 'page' : undefined} className={chip(!cat)}>{p.allTopics} ({keys.length})</Link></li>
            {categoryKeys.map(x => (
              <li key={x}><Link to={path(`category:${x}`)} aria-current={cat === x ? 'page' : undefined} className={chip(cat === x)}>{p.categories[x].name} ({count(x)})</Link></li>
            ))}
          </ul>
        </nav>
        {list.length === 0 ? <p className="rounded-xl bg-white p-8 text-center text-ink-muted ring-1 ring-slate-200">{u.empty}</p> : (
          <>
            {/* Every card stays in the prerendered HTML (crawlable links); cards past the limit are only hidden. */}
            <ul ref={listRef} id="article-list" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((k, i) => <li key={k} hidden={i >= shown}><ArticleCard k={k} /></li>)}</ul>
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-ink-muted" aria-live="polite" data-testid="article-count">{u.showing.replace('{n}', String(Math.min(shown, list.length))).replace('{total}', String(list.length))}</p>
              {shown < list.length && (
                <button type="button" onClick={more} aria-controls="article-list" data-testid="article-more"
                  className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand ring-1 ring-slate-300 transition hover:ring-brand">{u.more} ({Math.min(PAGE_SIZE, list.length - shown)})</button>
              )}
            </div>
          </>
        )}
      </Section>
      <CtaBand />
    </>
  );
}

function Figure({ b, articleKey, locale }: { b: ArticleBlock; articleKey: string; locale: string }) {
  const f = b.figure!;
  const src = figureImagePath(articleKey, f.id, locale);
  const [w, h] = (figureSizes as Record<string, number[]>)[src] ?? [1760, 990];
  return (
    <figure className="my-10">
      <img src={src} srcSet={`${figureImagePath(articleKey, f.id, locale, true)} 880w, ${src} 1760w`} sizes="(min-width: 860px) 800px, 100vw"
        width={w} height={h} alt={f.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl ring-1 ring-slate-200" />
      <figcaption className="mt-3 text-center text-[14px] leading-relaxed text-ink-muted">{f.caption}</figcaption>
    </figure>
  );
}

function Block({ b, articleKey, locale }: { b: ArticleBlock; articleKey: string; locale: string }) {
  switch (b.type) {
    case 'figure': return b.figure ? <Figure b={b} articleKey={articleKey} locale={locale} /> : null;
    case 'h2': return <h2 className="mt-12 font-display text-2xl font-bold text-ink sm:text-[28px]">{b.text}</h2>;
    case 'h3': return <h3 className="mt-8 font-display text-xl font-bold text-ink">{b.text}</h3>;
    case 'ul': return <ul className="mt-5 list-disc space-y-2 pl-6 text-[17px] leading-relaxed text-ink marker:text-brand">{b.items?.map(i => <li key={i}>{i}</li>)}</ul>;
    case 'ol': return <ol className="mt-5 list-decimal space-y-2 pl-6 text-[17px] leading-relaxed text-ink marker:font-semibold marker:text-brand">{b.items?.map(i => <li key={i}>{i}</li>)}</ol>;
    case 'quote': return <blockquote className="mt-10 border-l-4 border-accent bg-canvas px-6 py-5 font-display text-xl font-semibold leading-relaxed text-brand-800">{b.text}</blockquote>;
    default: return <p className="mt-5 text-[17px] leading-[1.75] text-ink">{b.text}</p>;
  }
}

export function Article({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const a = c.articles[page.param as ArticleKey];
  const body = useArticleBody(a.key, locale);
  const u = c.ui.article;
  return (
    <>
      <article>
        <header className="border-b border-slate-200 bg-canvas pb-10 pt-8 sm:pt-10">
          <Container className="max-w-[860px]">
            <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-700">{c.pages.insights.categories[a.category as CategoryKey]?.name ?? a.category}</p>
            <h1 className="mt-3 font-display text-[30px] font-extrabold leading-[1.18] tracking-tight text-ink sm:text-[42px]">{a.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">{a.description}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              <li className="inline-flex items-center gap-1.5"><UserRound className="h-4 w-4" aria-hidden="true" /><span className="sr-only">{u.by}: </span>{a.author}</li>
              <li className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" /><span className="sr-only">{u.published}: </span><time dateTime={a.published}>{formatDate(a.published, locale)}</time></li>
              {a.updated && <li>{u.updated}: <time dateTime={a.updated}>{formatDate(a.updated, locale)}</time></li>}
              <li className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{a.readingMinutes} {u.minutes}</li>
            </ul>
          </Container>
        </header>
        <Container className="max-w-[860px] pb-16">
          <ShotFrame id={a.cover} priority caption sizes="(min-width: 860px) 800px, 100vw" />
          {body
            ? <div className="mt-6">{body.body.map((b, i) => <Block key={i} b={b} articleKey={a.key} locale={locale} />)}</div>
            : <div className="mt-10 space-y-4" aria-busy="true">{[0, 1, 2, 3].map(i => <div key={i} className="h-4 animate-pulse rounded bg-slate-200" />)}</div>}
          {a.modules[0] && <ArticleCta module={a.modules[0]} articleKey={a.key} />}
          {body && body.faq.length > 0 && (
            <section aria-labelledby="h-faq" className="mt-14">
              <h2 id="h-faq" className="font-display text-2xl font-bold text-ink sm:text-[28px]">{u.faq}</h2>
              <dl className="mt-6 divide-y divide-slate-200 rounded-xl bg-canvas px-6 ring-1 ring-slate-200">
                {body.faq.map(f => (
                  <div key={f.q} className="py-5">
                    <dt className="font-display text-lg font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[16px] leading-relaxed text-ink-muted">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </Container>
      </article>
      {a.modules.length > 0 && (
        <Section tone="canvas" labelledBy="h-modules">
          <SectionHead title={u.modules} id="h-modules" />
          <ul className="grid gap-6 md:grid-cols-3">{a.modules.map(k => <li key={k}><SolutionCard k={k} /></li>)}</ul>
        </Section>
      )}
      {a.related.some(k => k in c.articles) && (
        <Section labelledBy="h-related">
          <SectionHead title={u.related} id="h-related" />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{a.related.filter(k => k in c.articles).slice(0, 3).map(k => <li key={k}><ArticleCard k={k} /></li>)}</ul>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
