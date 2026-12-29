import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, CalendarDays, Check, Info, Layers, Megaphone, Tag } from 'lucide-react';
import { industryKeys, storyKeys, type IndustryKey, type PageDef, type StoryKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container, Eyebrow, LinkButton } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBand } from '../components/CtaBand';
import { SolutionIcon } from '../components/icons';

import { editorial } from '../components/content/strings';
import { BrandWaves } from '../components/brand/Wave';
import { bandTitle } from '../components/product/bands';


/** Story card: real customer logo header, no product screenshot. */
function StoryTile({ k }: { k: StoryKey }) {
  const { c, path } = useLocale();
  const t = editorial(useLocale().locale);
  const s = c.stories[k];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-colors hover:border-brand-300">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3">
          {s.logo
            ? <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-1.5"><img src={`/images/customers/${s.logo}`} width={40} height={40} alt="" loading="lazy" className="max-h-9 w-auto object-contain" /></span>
            : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-[17px] font-bold text-brand-700" aria-hidden="true">{s.customer.charAt(0)}</span>}
          <span className="min-w-0"><span className="block truncate text-[15px] font-semibold text-ink">{s.customer}</span><span className="block truncate text-[13px] font-medium text-accent-700">{s.industry}</span></span>
        </div>
        <h3 className="mt-5 text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
          <Link to={path(`story:${k}`)} className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-brand group-hover:text-brand-700">{s.title}</Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-ink-muted">{s.summary}</p>
        <span className="mt-auto inline-flex pt-5 items-center gap-1.5 text-[14px] font-semibold text-brand-700">{t.readStory}<ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
      </div>
    </article>
  );
}

function NewsItem({ k }: { k: StoryKey }) {
  const { c, locale, path } = useLocale();
  const t = editorial(locale);
  const s = c.stories[k];
  return (
    <article className="group relative flex h-full flex-col border-b border-line py-6">
      <p className="flex items-center gap-2 text-[13.5px] text-ink-muted"><Megaphone className="h-3.5 w-3.5 text-accent-700" aria-hidden="true" /><time dateTime={s.date}>{formatDate(s.date, locale)}</time><span aria-hidden="true">·</span>{s.industry}</p>
      <h3 className="mt-2 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink">
        <Link to={path(`story:${k}`)} className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-brand group-hover:text-brand-700">{s.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-muted">{s.summary}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand-700">{t.readNews}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
    </article>
  );
}

const hideScrollbar = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

/** /Chuyen-doi-so – customer stories and company news kept from the old site (only what it published). */
export function Customers({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const next = locale === 'vi'
    ? { eyebrow: 'Câu chuyện tiếp theo', title: 'Doanh nghiệp của bạn đang gặp bài toán tương tự?', text: 'Kể cho chúng tôi cách đội nhân sự đang vận hành hôm nay. Chuyên viên HROnline sẽ demo trên kịch bản gần với doanh nghiệp của bạn – từ chấm công, tính lương đến quy trình duyệt.' }
    : { eyebrow: 'The next story', title: 'Facing a similar challenge in your business?', text: 'Tell us how your HR team works today. An HROnline specialist will run the demo on a scenario close to your business – from attendance and payroll to approval workflows.' };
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
    ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-ink ring-line hover:text-brand-700 hover:ring-brand-300'}`;
  const countOf = (i: IndustryKey | null) => cases.filter(k => !i || c.stories[k].industryKey === i).length;

  return (
    <>
      <header className="relative overflow-hidden bg-tint pb-24 pt-8 sm:pb-32 sm:pt-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
        <BrandWaves className="absolute inset-x-0 bottom-0 h-16 sm:h-24" />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{p.eyebrow}</Eyebrow>
              <h1 className="text-[clamp(2rem,1.4rem+2.2vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{p.title}</h1>
              <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink-muted">{p.lead}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
                <LinkButton to={path('consultation')} variant="outline" size="lg" event="click_consultation">{c.ui.cta.consult}</LinkButton>
              </div>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">
                <a href="#h-cases" className="inline-flex min-h-[44px] items-center gap-1.5 text-brand-700 hover:underline">{p.casesTitle}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                {news.length > 0 && <a href="#h-news" className="inline-flex min-h-[44px] items-center gap-1.5 text-brand-700 hover:underline">{p.newsTitle}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
              </p>
            </div>
            <section aria-labelledby="h-logos" className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <h2 id="h-logos" className="text-eyebrow font-semibold uppercase text-accent-700">{p.logosTitle}</h2>
              <ul className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line">
                {p.logos.map(l => (
                  <li key={l.file} className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 bg-white p-2">
                    <img src={`/images/customers/${l.file}`} width={240} height={240} alt={l.name} loading="lazy" decoding="async" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
                    <span className="line-clamp-1 text-center text-[12px] font-medium text-ink-muted" aria-hidden="true">{l.name}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.names.map(nm => <li key={nm} className="rounded-full border border-line px-3 py-1 text-[13px] font-medium text-ink">{nm}</li>)}
              </ul>
            </section>
          </div>
        </Container>
      </header>

      <section className="bg-white py-20 sm:py-28" aria-labelledby="h-cases">
        <Container>
          <div className="mb-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
              <div><Eyebrow>{p.eyebrow}</Eyebrow><h2 id="h-cases" className={`scroll-mt-28 ${bandTitle} text-ink`}>{p.casesTitle}</h2></div>
              <p className="text-[14px] font-medium text-ink-muted" aria-live="polite">{t.storiesCount.replace('{n}', String(n))}</p>
            </div>
            <div className="relative">
              <div role="group" aria-label={c.ui.story.industry} className={`-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0 ${hideScrollbar}`}>
                <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>{t.allIndustries}<span className={`text-[12px] tabular-nums ${!filter ? 'text-white' : 'text-ink-muted'}`}>{countOf(null)}</span></button>
                {inds.map(i => (
                  <button key={i} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)} className={chip(filter === i)}>
                    {c.industries[i]?.name ?? i}<span className={`text-[12px] tabular-nums ${filter === i ? 'text-white' : 'text-ink-muted'}`}>{countOf(i)}</span>
                  </button>
                ))}
              </div>
              <span className="pointer-events-none absolute inset-y-0 -right-5 w-10 bg-gradient-to-l from-white sm:-right-8 lg:hidden" aria-hidden="true" />
            </div>
          </div>
          {/* All stories stay in the HTML (crawlable); the filter only hides cards. */}
          <ul className="mt-2 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>li]:min-w-0">
            {cases.map(k => <li key={k} hidden={!visible(k)}><StoryTile k={k} /></li>)}
            {/* Closing tile: fills the last row so the grid never ends on a lone card. */}
            <li className={`${['sm:col-span-2', 'sm:col-span-1'][n % 2]} ${['lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][n % 3]}`}>
              <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-brand-100 bg-tint p-7 sm:p-8">
                <BrandWaves className="pointer-events-none absolute inset-x-0 bottom-0 h-14 opacity-70" />
                <div className="relative">
                  <Eyebrow>{next.eyebrow}</Eyebrow>
                  <h3 className="max-w-xl text-[22px] font-bold leading-snug tracking-tight text-ink sm:text-[24px]">{next.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">{next.text}</p>
                  <div className="mt-6 flex flex-wrap gap-3 pb-6">
                    <LinkButton to={path('demo')} event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
                    <LinkButton to={path('consultation')} variant="outline" event="click_consultation">{c.ui.cta.consult}</LinkButton>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      {news.length > 0 && (
        <section className="bg-tint py-20 sm:py-28" aria-labelledby="h-news">
          <Container>
            <Eyebrow>{locale === 'vi' ? 'Tin tức' : 'News'}</Eyebrow>
            <h2 id="h-news" className={`scroll-mt-28 ${bandTitle} text-ink`}>{p.newsTitle}</h2>
            <ul className="mt-10 grid gap-x-10 border-t border-line lg:grid-cols-2">{news.map(k => <li key={k}><NewsItem k={k} /></li>)}</ul>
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
  const sideCta = locale === 'vi'
    ? { title: 'Muốn xem cách triển khai tương tự?', text: 'Chuyên viên HROnline demo trên kịch bản gần với cách doanh nghiệp bạn đang vận hành.' }
    : { title: 'Want to see a similar rollout?', text: 'An HROnline advisor runs the demo on a scenario close to how your business works.' };

  const facts = (
    <ul className="divide-y divide-line text-[14.5px]">
      <li className="flex items-start gap-3 pb-4">
        {s.logo
          ? <img src={`/images/customers/${s.logo}`} width={44} height={44} alt="" className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain ring-1 ring-slate-200" />
          : <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand ring-1 ring-slate-200">{isNews ? <Megaphone className="h-5 w-5" aria-hidden="true" /> : <Building2 className="h-5 w-5" aria-hidden="true" />}</span>}
        <div className="min-w-0"><p className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{isNews ? t.organisation : t.customer}</p><div className="mt-0.5 font-semibold leading-snug text-ink">{s.customer}</div></div>
      </li>
      <li className="flex items-start gap-3 py-4">
        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
        <div><p className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.industry}</p>
          <div className="mt-0.5 font-medium text-ink">{s.industryKey ? <Link to={path(`industry:${s.industryKey}`)} className="text-brand-700 hover:underline">{s.industry}</Link> : s.industry}</div></div>
      </li>
      <li className="flex items-start gap-3 py-4">
        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
        <div><p className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.date}</p><div className="mt-0.5 font-medium text-ink"><time dateTime={s.date}>{formatDate(s.date, locale)}</time></div></div>
      </li>
      {s.modules.length > 0 && (
        <li className="flex items-start gap-3 pt-4">
          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
          <div className="min-w-0"><p className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">{u.modules}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{s.modules.map(m => <Link key={m} to={path(`solution:${m}`)} className="inline-flex min-h-[32px] items-center rounded-md bg-white px-2.5 text-[13px] font-semibold text-ink ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">{c.solutions[m]?.name}</Link>)}</div></div>
        </li>
      )}
    </ul>
  );

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-tint pb-20 pt-8 sm:pb-28 sm:pt-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
          <BrandWaves className="absolute inset-x-0 bottom-0 h-14 sm:h-20" />
          <Container className="relative max-w-[1120px]">
            <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
            <div className="mt-6 flex items-center gap-4">
              {s.logo && <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white p-2"><img src={`/images/customers/${s.logo}`} width={48} height={48} alt="" className="max-h-10 w-auto object-contain" /></span>}
              <p className="text-eyebrow font-semibold uppercase text-accent-700">{isNews ? u.news : u.case}{s.industry ? ` · ${s.industry}` : ''}</p>
            </div>
            <h1 className="mt-5 max-w-[28ch] text-[clamp(1.9rem,1.35rem+2vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink">{s.title}</h1>
            <p className="mt-5 max-w-3xl text-[17.5px] leading-relaxed text-ink-muted sm:text-[19px]">{s.summary}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink-muted">
              <span className="font-semibold text-ink">{s.customer}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-ink-soft" aria-hidden="true" /><time dateTime={s.date}>{formatDate(s.date, locale)}</time></span>
            </p>
          </Container>
        </header>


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
                      <h2 id="h-challenge" className="text-[26px] font-bold tracking-[-0.025em] text-ink sm:text-[32px]">{u.challenge}</h2>
                      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                        {s.challenge.map((x, i) => (
                          <li key={x} className="border-t-2 border-brand-600 pt-4">
                            <span className="text-[22px] font-bold tabular-nums tracking-[-0.03em] text-brand-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            <p className="mt-2 text-[16px] leading-relaxed text-ink">{x}</p>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}
                  {s.solution.length > 0 && (
                    <section aria-labelledby="h-solution" className={s.challenge.length ? 'mt-14' : ''}>
                      <h2 id="h-solution" className="text-[26px] font-bold tracking-[-0.025em] text-ink sm:text-[32px]">{u.solution}</h2>
                      <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
                        {s.solution.map(x => (
                          <li key={x} className="flex gap-4 p-5 text-[16.5px] leading-relaxed text-ink sm:px-6">
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-100"><Check className="h-3.5 w-3.5 text-accent-800" strokeWidth={3} aria-hidden="true" /></span>{x}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {s.results.length > 0 && (
                    <section aria-labelledby="h-results" className="relative mt-14 overflow-hidden rounded-3xl bg-navy p-6 pb-16 text-white sm:p-8 sm:pb-20">
                      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-14" />
                      <h2 id="h-results" className="relative text-[26px] font-bold tracking-[-0.025em] sm:text-[30px]">{u.results}</h2>
                      <ul className="relative mt-5 space-y-3">{s.results.map(x => <li key={x} className="flex gap-3 text-[16.5px] leading-relaxed text-white/90"><Check className="mt-1 h-5 w-5 shrink-0 text-accent-200" aria-hidden="true" />{x}</li>)}</ul>
                    </section>
                  )}
                  {s.modules.length > 0 && (
                    <section aria-labelledby="h-modules" className="mt-14">
                      <h2 id="h-modules" className="text-[26px] font-bold tracking-[-0.025em] text-ink sm:text-[32px]">{u.modules}</h2>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {s.modules.map(m => (
                          <li key={m}>
                            <Link to={path(`solution:${m}`)} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand-300 sm:p-5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><SolutionIcon k={m} className="h-5 w-5" /></span>
                              <span className="min-w-0">
                                <span className="block text-[16px] font-semibold text-ink group-hover:text-brand-700">{c.solutions[m]?.name}</span>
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
              <Link to={path('customers')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-brand-700 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{c.pages.customers.title}</Link>
            </div>
            <aside aria-label={t.atAGlance}>
              <div className="rounded-3xl border border-line bg-tint p-5 sm:p-6 lg:sticky lg:top-28">
                <p className="mb-4 text-eyebrow font-semibold uppercase text-accent-700">{t.atAGlance}</p>
                {facts}
                <div className="mt-6 rounded-2xl bg-navy p-5 text-white">
                  <p className="text-[17px] font-bold leading-snug">{sideCta.title}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/75">{sideCta.text}</p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <LinkButton to={s.industryKey ? `${path('demo')}?industry=${s.industryKey}` : path('demo')} event="click_demo" variant="light" arrow className="w-full">{c.ui.cta.demo}</LinkButton>
                    <LinkButton to={s.industryKey ? `${path('consultation')}?industry=${s.industryKey}` : path('consultation')} event="click_consultation" variant="white" className="w-full">{c.ui.cta.consult}</LinkButton>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="bg-tint py-20 sm:py-28" aria-labelledby="h-related">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-related" className={`${bandTitle} text-ink`}>{isNews ? c.pages.customers.newsTitle : u.related}</h2>
              <Link to={path('customers')} className="hidden min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline sm:inline-flex">{c.ui.nav.customers}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            {isNews
              ? <ul className="grid gap-x-10 border-t border-line lg:grid-cols-3">{related.map(k => <li key={k}><NewsItem k={k} /></li>)}</ul>
              : <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>li]:min-w-0">{related.map(k => <li key={k}><StoryTile k={k} /></li>)}</ul>}
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  );
}
