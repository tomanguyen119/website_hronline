import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, CalendarDays, Check, Info, Layers, Megaphone, Tag } from 'lucide-react';
import { industryKeys, storyKeys, type IndustryKey, type PageDef, type StoryKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { SolutionIcon } from '../components/icons';
import { FramedShot } from '../components/content/Media';
import { NewsItem, StoryTile } from '../components/content/EditorialCards';
import { editorial } from '../components/content/strings';

const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

/** /Chuyen-doi-so – customer stories and company news kept from the old site (only what it published). */
export function Customers({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const p = c.pages.customers;
  const t = editorial(locale);
  const cases = storyKeys.filter(k => c.stories[k]?.kind === 'case');
  const news = storyKeys.filter(k => c.stories[k]?.kind === 'news').sort((a, b) => c.stories[b].date.localeCompare(c.stories[a].date));
  // Filter by the industry page the story belongs to (stable labels from industries.ts), in the site's industry order.
  const inds = industryKeys.filter(i => cases.some(k => c.stories[k].industryKey === i));
  const [filter, setFilter] = useState<IndustryKey | null>(null);
  const visible = (k: StoryKey) => !filter || c.stories[k].industryKey === filter;
  const n = cases.filter(visible).length;
  const chip = (on: boolean) => `inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold ring-1 transition ${on
    ? 'bg-navy text-white ring-navy' : 'bg-white text-ink ring-slate-200 hover:text-brand hover:ring-brand/40'}`;
  const countOf = (i: IndustryKey | null) => cases.filter(k => !i || c.stories[k].industryKey === i).length;

  return (
    <>
      <header className="relative overflow-hidden border-b border-slate-200 bg-canvas pb-12 pt-8 sm:pb-16 sm:pt-10">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.16em] text-accent-700"><span className="h-px w-6 bg-accent-600" aria-hidden="true" />{p.eyebrow}</p>
              <h1 className="font-display text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[48px]">{p.title}</h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted sm:text-lg">{p.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3 text-[14px]">
                <a href="#h-cases" className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-5 sm:flex-none font-semibold text-white hover:bg-brand-700">{p.casesTitle}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                {news.length > 0 && <a href="#h-news" className="inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 sm:flex-none bg-white px-5 font-semibold text-ink hover:border-brand hover:text-brand">{p.newsTitle}</a>}
              </div>
            </div>
            <section aria-labelledby="h-logos" className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-slate-200 sm:p-8">
              <h2 id="h-logos" className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink-soft">{p.logosTitle}</h2>
              <ul className="mt-5 grid grid-cols-3 gap-3">
                {p.logos.map(l => (
                  <li key={l.file} className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-xl bg-canvas p-2 ring-1 ring-slate-100">
                    <img src={`/images/customers/${l.file}`} width={240} height={240} alt={l.name} loading="lazy" decoding="async" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
                    <span className="line-clamp-1 text-center text-[11.5px] font-medium text-ink-soft" aria-hidden="true">{l.name}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-2 border-t border-slate-100 pt-5">
                {p.names.map(nm => <li key={nm} className="rounded-md bg-canvas px-2.5 py-1 text-[13px] font-semibold text-ink-muted">{nm}</li>)}
              </ul>
            </section>
          </div>
        </Container>
      </header>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="h-cases">
        <Container>
          <div className="mb-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <h2 id="h-cases" className="scroll-mt-28 font-display text-[26px] font-bold tracking-tight text-ink sm:text-[34px]">{p.casesTitle}</h2>
              <p className="text-[14px] text-ink-soft" aria-live="polite">{t.storiesCount.replace('{n}', String(n))}</p>
            </div>
            <div className="relative">
              <div role="group" aria-label={c.ui.story.industry} className={`-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0 ${hideScrollbar}`}>
                <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>{t.allIndustries}<span className="text-[12px] tabular-nums opacity-70">{countOf(null)}</span></button>
                {inds.map(i => (
                  <button key={i} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)} className={chip(filter === i)}>
                    {c.industries[i]?.name ?? i}<span className="text-[12px] tabular-nums opacity-70">{countOf(i)}</span>
                  </button>
                ))}
              </div>
              <span className="pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l from-white sm:-right-8 lg:hidden" aria-hidden="true" />
            </div>
          </div>
          {/* All stories stay in the HTML (crawlable); the filter only hides cards. */}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {cases.map(k => <li key={k} hidden={!visible(k)}><StoryTile k={k} /></li>)}
          </ul>
        </Container>
      </section>

      {news.length > 0 && (
        <section className="border-t border-slate-200 bg-canvas py-14 sm:py-20" aria-labelledby="h-news">
          <Container>
            <h2 id="h-news" className="mb-8 scroll-mt-28 font-display text-[26px] font-bold tracking-tight text-ink sm:text-[34px]">{p.newsTitle}</h2>
            <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5">{news.map(k => <li key={k}><NewsItem k={k} /></li>)}</ul>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}

/** One customer story (case) or news item. Empty sections (no results, no challenge) are not rendered. */
export function Story({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const key = page.param as StoryKey;
  const s = c.stories[key];
  const u = c.ui.story;
  const t = editorial(locale);
  const isNews = s.kind === 'news';
  const related = storyKeys.filter(k => k !== key && c.stories[k]?.kind === s.kind).slice(0, 3);

  const facts = (
    <dl className="divide-y divide-slate-200 text-[14.5px]">
      <div className="flex items-start gap-3 pb-4">
        {s.logo
          ? <img src={`/images/customers/${s.logo}`} width={44} height={44} alt="" className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain ring-1 ring-slate-200" />
          : <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand ring-1 ring-slate-200">{isNews ? <Megaphone className="h-5 w-5" aria-hidden="true" /> : <Building2 className="h-5 w-5" aria-hidden="true" />}</span>}
        <div className="min-w-0"><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{isNews ? t.organisation : t.customer}</dt><dd className="mt-0.5 font-semibold leading-snug text-ink">{s.customer}</dd></div>
      </div>
      <div className="flex items-start gap-3 py-4">
        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
        <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.industry}</dt>
          <dd className="mt-0.5 font-medium text-ink">{s.industryKey ? <Link to={path(`industry:${s.industryKey}`)} className="text-brand hover:underline">{s.industry}</Link> : s.industry}</dd></div>
      </div>
      <div className="flex items-start gap-3 py-4">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
        <div><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.date}</dt><dd className="mt-0.5 font-medium text-ink"><time dateTime={s.date}>{formatDate(s.date, locale)}</time></dd></div>
      </div>
      {s.modules.length > 0 && (
        <div className="flex items-start gap-3 pt-4">
          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
          <div className="min-w-0"><dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.modules}</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">{s.modules.map(m => <Link key={m} to={path(`solution:${m}`)} className="inline-flex min-h-[32px] items-center rounded-md bg-white px-2.5 text-[13px] font-semibold text-ink ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">{c.solutions[m]?.name}</Link>)}</dd></div>
        </div>
      )}
    </dl>
  );

  return (
    <>
      <article>
        <header className={`relative overflow-hidden border-b border-slate-200 bg-canvas pt-8 sm:pt-10 ${s.cover ? 'pb-28 sm:pb-40' : 'pb-12 sm:pb-16'}`}>
          <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden="true" />
          <Container className="relative max-w-[1120px]">
            <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
            <p className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold uppercase tracking-[0.12em] ring-1 ${isNews ? 'bg-white text-brand ring-brand-200' : 'bg-white text-accent-700 ring-accent-200'}`}>
              {isNews && <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />}{isNews ? u.news : u.case}
            </p>
            <h1 className="mt-5 max-w-[26ch] font-display text-[30px] font-extrabold leading-[1.16] tracking-tight text-ink sm:text-[44px] lg:text-[48px]">{s.title}</h1>
            <p className="mt-5 max-w-3xl text-[17.5px] leading-relaxed text-ink-muted sm:text-[19px]">{s.summary}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink-muted">
              <span className="font-semibold text-ink">{s.customer}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-ink-soft" aria-hidden="true" /><time dateTime={s.date}>{formatDate(s.date, locale)}</time></span>
            </p>
          </Container>
        </header>

        {s.cover && (
          <Container className="relative -mt-20 max-w-[1120px] sm:-mt-28">
            <FramedShot id={s.cover} label={s.customer} priority caption={c.shots[s.cover]?.caption} sizes="(min-width: 1120px) 1056px, 100vw" />
          </Container>
        )}

        <Container className="max-w-[1120px] py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
            <div className="min-w-0">
              {isNews ? (
                // News: plain editorial body, no case-study framing.
                [...s.challenge, ...s.solution, ...s.results].length > 0 && (
                  <section aria-labelledby="h-body">
                    <h2 id="h-body" className="sr-only">{t.contents}</h2>
                    <ul className="space-y-4">
                      {[...s.challenge, ...s.solution, ...s.results].map(x => (
                        <li key={x} className="relative pl-7 text-[17px] leading-[1.8] text-slate-800 sm:text-[18px]"><span className="absolute left-1 top-[0.72em] h-1.5 w-1.5 rounded-full bg-accent-600" aria-hidden="true" />{x}</li>
                      ))}
                    </ul>
                  </section>
                )
              ) : (
                <>
                  {s.challenge.length > 0 && (
                    <section aria-labelledby="h-challenge">
                      <h2 id="h-challenge" className="font-display text-[24px] font-bold tracking-tight text-ink sm:text-[30px]">{u.challenge}</h2>
                      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                        {s.challenge.map((x, i) => (
                          <li key={x} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
                            <span className="font-display text-[13px] font-extrabold tabular-nums text-accent-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <p className="mt-2 text-[16px] leading-relaxed text-ink">{x}</p>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}
                  {s.solution.length > 0 && (
                    <section aria-labelledby="h-solution" className={s.challenge.length ? 'mt-14' : ''}>
                      <h2 id="h-solution" className="font-display text-[24px] font-bold tracking-tight text-ink sm:text-[30px]">{u.solution}</h2>
                      <ul className="mt-6 divide-y divide-slate-200 rounded-2xl bg-canvas ring-1 ring-slate-200">
                        {s.solution.map(x => (
                          <li key={x} className="flex gap-4 p-5 text-[16.5px] leading-relaxed text-ink sm:px-6">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-600"><Check className="h-3.5 w-3.5 text-white" strokeWidth={3} aria-hidden="true" /></span>{x}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {s.results.length > 0 && (
                    <section aria-labelledby="h-results" className="mt-14 rounded-2xl bg-navy p-6 text-white sm:p-8">
                      <h2 id="h-results" className="font-display text-[24px] font-bold tracking-tight sm:text-[28px]">{u.results}</h2>
                      <ul className="mt-5 space-y-3">{s.results.map(x => <li key={x} className="flex gap-3 text-[16.5px] leading-relaxed text-white/85"><Check className="mt-1 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{x}</li>)}</ul>
                    </section>
                  )}
                  {s.modules.length > 0 && (
                    <section aria-labelledby="h-modules" className="mt-14">
                      <h2 id="h-modules" className="font-display text-[24px] font-bold tracking-tight text-ink sm:text-[30px]">{u.modules}</h2>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {s.modules.map(m => (
                          <li key={m}>
                            <Link to={path(`solution:${m}`)} className="group flex h-full items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition hover:shadow-card hover:ring-brand/40 sm:p-5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand ring-1 ring-brand-100 transition group-hover:bg-brand group-hover:text-white"><SolutionIcon k={m} className="h-5 w-5" /></span>
                              <span className="min-w-0">
                                <span className="block font-display text-[16px] font-bold text-ink group-hover:text-brand-700">{c.solutions[m]?.name}</span>
                                <span className="mt-1 line-clamp-2 block text-[14px] leading-relaxed text-ink-muted">{c.solutions[m]?.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </>
              )}
              <p className="mt-12 flex items-start gap-2 border-t border-slate-200 pt-6 text-[13.5px] leading-relaxed text-ink-soft"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{u.source}</p>
              <Link to={path('customers')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-brand hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{c.pages.customers.title}</Link>
            </div>
            <aside aria-label={t.atAGlance}>
              <div className="rounded-2xl bg-canvas p-5 ring-1 ring-slate-200 sm:p-6 lg:sticky lg:top-28">
                <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-soft">{t.atAGlance}</p>
                {facts}
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-canvas py-14 sm:py-20" aria-labelledby="h-related">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-related" className="font-display text-[24px] font-bold text-ink sm:text-[30px]">{isNews ? c.pages.customers.newsTitle : u.related}</h2>
              <Link to={path('customers')} className="hidden min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline sm:inline-flex">{c.ui.nav.customers}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            {isNews
              ? <ul className="grid gap-4 lg:grid-cols-3">{related.map(k => <li key={k}><NewsItem k={k} /></li>)}</ul>
              : <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(k => <li key={k}><StoryTile k={k} /></li>)}</ul>}
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
