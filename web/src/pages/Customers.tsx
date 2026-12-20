import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Check, Info, Tag } from 'lucide-react';
import { storyKeys, type PageDef, type StoryKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Section, SectionHead } from '../components/ui';
import { ShotFrame } from '../components/Shot';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { SolutionCard, StoryCard } from '../components/cards';

/** /Chuyen-doi-so – customer stories and news kept from the old site. */
export function Customers({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const p = c.pages.customers;
  const cases = storyKeys.filter(k => c.stories[k]?.kind === 'case');
  const news = storyKeys.filter(k => c.stories[k]?.kind === 'news');
  const industries = Array.from(new Set(cases.map(k => c.stories[k].industry)));
  const [filter, setFilter] = useState<string | null>(null);
  const shown = filter ? cases.filter(k => c.stories[k].industry === filter) : cases;
  const chip = (on: boolean) => `rounded-full px-3.5 py-1.5 text-[14px] font-medium ring-1 transition ${on ? 'bg-brand text-white ring-brand' : 'bg-white text-ink ring-slate-200 hover:text-brand'}`;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="border-b border-slate-200 bg-white py-12" aria-labelledby="h-logos">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <h2 id="h-logos" className="text-[13px] font-bold uppercase tracking-[0.14em] text-ink-soft">{p.logosTitle}</h2>
          <ul className="mt-6 grid grid-cols-3 gap-6 sm:grid-cols-6">
            {p.logos.map(l => <li key={l.file} className="flex flex-col items-center gap-2"><img src={`/images/customers/${l.file}`} width={240} height={240} alt={l.name} loading="lazy" className="h-16 w-16 object-contain" /><span className="text-center text-[12.5px] text-ink-soft">{l.name}</span></li>)}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-6">{p.names.map(n => <li key={n} className="text-[14px] font-semibold text-ink-muted">{n}</li>)}</ul>
        </div>
      </section>
      <Section tone="canvas" labelledBy="h-cases">
        <SectionHead title={p.casesTitle} id="h-cases" />
        <div className="-mt-4 mb-8 flex flex-wrap gap-2" role="group" aria-label={c.ui.story.industry}>
          <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>{p.filterAll}</button>
          {industries.map(i => <button key={i} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)} className={chip(filter === i)}>{i}</button>)}
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
      </Section>
      {news.length > 0 && (
        <Section labelledBy="h-news">
          <SectionHead title={p.newsTitle} id="h-news" />
          <ul className="grid gap-5 md:grid-cols-3">{news.map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
        </Section>
      )}
      <CtaBand />
    </>
  );
}

/** One customer story or news item. */
export function Story({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const key = page.param as StoryKey;
  const s = c.stories[key];
  const u = c.ui.story;
  const related = storyKeys.filter(k => k !== key && c.stories[k]?.kind === s.kind).slice(0, 3);
  const list = (title: string, items: string[], id: string) => items.length ? (
    <section aria-labelledby={id} className="mt-12 first:mt-0">
      <h2 id={id} className="font-display text-2xl font-bold text-ink">{title}</h2>
      <ul className="mt-5 space-y-3">{items.map(t => <li key={t} className="flex gap-3 text-[16.5px] leading-relaxed text-ink-muted"><Check className="mt-1 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}</ul>
    </section>
  ) : null;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={s.kind === 'news' ? u.news : u.case} title={s.title} lead={s.summary}>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-muted">
          <li className="flex items-center gap-2">{s.logo && <img src={`/images/customers/${s.logo}`} width={28} height={28} alt="" className="h-7 w-7 rounded object-contain ring-1 ring-slate-200" />}<strong className="font-semibold text-ink">{s.customer}</strong></li>
          <li className="flex items-center gap-1.5"><Tag className="h-4 w-4" aria-hidden="true" />{u.industry}: {s.industryKey ? <Link to={path(`industry:${s.industryKey}`)} className="font-medium text-brand hover:underline">{s.industry}</Link> : s.industry}</li>
          <li className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" /><time dateTime={s.date}>{formatDate(s.date, locale)}</time></li>
        </ul>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {list(u.challenge, s.challenge, 'h-challenge')}
            {list(u.solution, s.solution, 'h-solution')}
            {list(u.results, s.results, 'h-results')}
            <p className="mt-12 flex items-start gap-2 text-[13.5px] text-ink-soft"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{u.source}</p>
          </div>
          {s.cover && <aside><ShotFrame id={s.cover} caption sizes="(min-width: 1024px) 460px, 100vw" className="lg:sticky lg:top-24" /></aside>}
        </div>
      </Section>
      {s.modules.length > 0 && (
        <Section tone="canvas" labelledBy="h-modules">
          <SectionHead title={u.modules} id="h-modules" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{s.modules.map(k => <li key={k}><SolutionCard k={k} compact /></li>)}</ul>
        </Section>
      )}
      {related.length > 0 && (
        <Section labelledBy="h-related">
          <SectionHead title={u.related} id="h-related" />
          <ul className="grid gap-5 md:grid-cols-3">{related.map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
        </Section>
      )}
      <CtaBand />
    </>
  );
}
