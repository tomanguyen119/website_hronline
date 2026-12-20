import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Megaphone } from 'lucide-react';
import type { ArticleKey, CategoryKey, StoryKey } from '../../i18n/routes';
import { formatDate, useLocale } from '../../i18n/context';
import { ShotThumb } from './Media';
import { editorial } from './strings';

const tile = 'group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/90 transition duration-300 hover:-translate-y-0.5 hover:shadow-card hover:ring-brand/40 motion-reduce:hover:translate-y-0';

export const categoryName = (c: ReturnType<typeof useLocale>['c'], k: string) => c.pages.insights.categories[k as CategoryKey]?.name ?? k;

/** Article card for the blog grid. The title is the link; the whole card is clickable through a stretched pseudo-element. */
export function ArticleTile({ k, headingLevel = 3, showCategory = true }: { k: ArticleKey; headingLevel?: 2 | 3; showCategory?: boolean }) {
  const { c, locale, path } = useLocale();
  const a = c.articles[k];
  if (!a) return null;
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const cat = categoryName(c, a.category);
  return (
    <article className={tile}>
      <ShotThumb id={a.cover} label={cat} className="border-b border-slate-200/80" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {showCategory && <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-700">{cat}</p>}
        <H className="mt-2 font-display text-[18px] font-bold leading-[1.35] text-ink">
          <Link to={path(`article:${k}`)} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent group-hover:text-brand-700">{a.title}</Link>
        </H>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-muted">{a.description}</p>
        <p className="mt-5 flex items-center gap-3 text-[13px] text-ink-soft">
          <time dateTime={a.updated ?? a.published}>{formatDate(a.updated ?? a.published, locale)}</time>
          <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{a.readingMinutes} {c.ui.article.minutes}</span>
        </p>
      </div>
    </article>
  );
}

/** Compact row (title + meta) used in the featured side list and topic rails. */
export function ArticleRow({ k, index }: { k: ArticleKey; index?: number }) {
  const { c, locale, path } = useLocale();
  const a = c.articles[k];
  if (!a) return null;
  return (
    <article className="group relative flex gap-4 py-4">
      {index !== undefined && <span className="mt-0.5 w-6 shrink-0 font-display text-[15px] font-extrabold tabular-nums text-brand/40" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
      <div className="min-w-0">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-700">{categoryName(c, a.category)}</p>
        <h3 className="mt-1 font-display text-[16px] font-bold leading-snug text-ink">
          <Link to={path(`article:${k}`)} className="outline-none after:absolute after:inset-0 focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-accent group-hover:text-brand-700">{a.title}</Link>
        </h3>
        <p className="mt-1.5 text-[12.5px] text-ink-soft">{formatDate(a.updated ?? a.published, locale)} · {a.readingMinutes} {c.ui.article.minutes}</p>
      </div>
    </article>
  );
}

/** Large featured article (blog hub hero). */
export function FeaturedArticle({ k }: { k: ArticleKey }) {
  const { c, locale, path } = useLocale();
  const t = editorial(locale);
  const a = c.articles[k];
  if (!a) return null;
  const cat = categoryName(c, a.category);
  return (
    <article className="group relative grid overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-slate-200 lg:grid-cols-[1.15fr_1fr]">
      <ShotThumb id={a.cover} label={cat} priority sizes="(min-width: 1024px) 680px, 100vw" className="lg:order-2 lg:aspect-auto lg:h-full lg:min-h-[380px]" />
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
        <p className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em]">
          <span className="rounded-full bg-brand px-2.5 py-1 text-white">{t.featured}</span>
          <span className="text-accent-700">{cat}</span>
        </p>
        <h2 className="mt-4 font-display text-[24px] font-extrabold leading-[1.2] tracking-tight text-ink sm:text-[32px]">
          <Link to={path(`article:${k}`)} className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-accent group-hover:text-brand-700">{a.title}</Link>
        </h2>
        <p className="mt-4 line-clamp-4 text-[16px] leading-relaxed text-ink-muted sm:text-[17px]">{a.description}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13.5px] text-ink-soft">
          <span className="inline-flex items-center gap-1.5 font-semibold text-brand">{t.read}<ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" /></span>
          <time dateTime={a.updated ?? a.published}>{formatDate(a.updated ?? a.published, locale)}</time>
          <span>{a.readingMinutes} {c.ui.article.minutes}</span>
        </div>
      </div>
    </article>
  );
}

/** Customer story card: real HrOnline 2.0 screenshot (module used), customer, industry, summary. No invented logos. */
export function StoryTile({ k, headingLevel = 3 }: { k: StoryKey; headingLevel?: 2 | 3 }) {
  const { c, locale, path } = useLocale();
  const t = editorial(locale);
  const s = c.stories?.[k];
  if (!s) return null;
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={tile}>
      <div className="relative">
        <ShotThumb id={s.cover} label={s.customer} className="border-b border-slate-200/80" />
        <span className="absolute left-4 top-4 inline-flex max-w-[80%] items-center gap-2 truncate rounded-full bg-white/95 py-1 pl-1 pr-3 text-[12.5px] font-semibold text-ink shadow-sm ring-1 ring-slate-200 backdrop-blur">
          {s.logo
            ? <img src={`/images/customers/${s.logo}`} width={24} height={24} alt="" loading="lazy" className="h-6 w-6 rounded-full bg-white object-contain" />
            : <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 font-display text-[11px] font-bold text-brand" aria-hidden="true">{s.customer.charAt(0)}</span>}
          <span className="truncate">{s.customer}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-accent-700">{s.industry}</p>
        <H className="mt-2 font-display text-[18px] font-bold leading-[1.35] text-ink">
          <Link to={path(`story:${k}`)} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent group-hover:text-brand-700">{s.title}</Link>
        </H>
        <p className="mt-2.5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-muted">{s.summary}</p>
        {s.modules.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.modulesUsed}>
            {s.modules.slice(0, 3).map(m => <li key={m} className="rounded-md bg-canvas px-2 py-1 text-[12px] font-medium text-ink-muted ring-1 ring-slate-200">{c.solutions[m]?.name}</li>)}
            {s.modules.length > 3 && <li className="rounded-md px-1.5 py-1 text-[12px] font-medium text-ink-soft">+{s.modules.length - 3}</li>}
          </ul>
        )}
        <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brand">{t.readStory}<ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" /></span>
      </div>
    </article>
  );
}

/** News item: styled as a dated press entry (no screenshot, no "case study" framing). */
export function NewsItem({ k }: { k: StoryKey }) {
  const { c, locale, path } = useLocale();
  const t = editorial(locale);
  const s = c.stories?.[k];
  if (!s) return null;
  const d = new Date(s.date + 'T00:00:00Z');
  return (
    <article className="group relative flex h-full gap-5 rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:ring-brand/40 hover:shadow-card sm:p-6">
      <time dateTime={s.date} className="flex h-[72px] w-[64px] shrink-0 flex-col items-center justify-center rounded-xl bg-canvas ring-1 ring-slate-200">
        <span className="sr-only">{formatDate(s.date, locale)}</span>
        <span aria-hidden="true" className="font-display text-[24px] font-extrabold leading-none text-brand">{String(d.getUTCDate()).padStart(2, '0')}</span>
        <span aria-hidden="true" className="mt-1 text-[11.5px] font-semibold uppercase tracking-wide text-ink-soft">{locale === 'vi' ? `Th${d.getUTCMonth() + 1}` : d.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })} {d.getUTCFullYear()}</span>
      </time>
      <div className="min-w-0 flex-1">
        <p className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-accent-700"><Megaphone className="h-3.5 w-3.5" aria-hidden="true" />{s.industry}</p>
        <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-ink">
          <Link to={path(`story:${k}`)} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent group-hover:text-brand-700">{s.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-ink-muted">{s.summary}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand">{t.readNews}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
      </div>
    </article>
  );
}
