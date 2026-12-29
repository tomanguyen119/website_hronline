import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, CalendarDays, FileText, GraduationCap, Languages, Scale, Search, Sparkles } from 'lucide-react';
import search from 'virtual:knowledge-search';
import type { PageDef } from '../i18n/routes';
import { articleKeys, pageById } from '../i18n/routes';
import { site } from '../config/site';
import { Section, Tag } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { Disclaimer, ItemCard, KcHero, KcNav, SectionTitle, itemId, useKc } from '../components/knowledge/kc';
import { registerKcHead } from '../knowledge/head';
import type { CalendarItem, Term } from '../knowledge/types';
import { fmt } from '../knowledge/strings';
import { coverSrc } from '../components/content/Cover';
import { ArticleTile } from '../components/content/EditorialCards';
import { ModulePromo } from '../components/content/ModulePromo';
import { editorial } from '../components/content/strings';
import { kcPages } from '../knowledge/ui';
import glossaryData from '../knowledge/glossary.json';
import calendarData from '../knowledge/calendar.json';

const glossary = glossaryData as Term[];
const calendar = calendarData as { monthly: CalendarItem[]; dated: CalendarItem[] };
/** Folds Vietnamese diacritics for search and A–Z grouping (Đ → D). */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const letterOf = (s: string) => { const c = fold(s).charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; };
const termAnchor = (k: string) => `term-${k}`;

registerKcHead(['kc-glossary'], (_page, locale) => ({
  name: kcPages[locale]['kc-glossary'].name,
  jsonLd: [{
    '@type': 'DefinedTermSet', '@id': `${site.url}${locale === 'vi' ? '/tu-dien-nhan-su' : '/en/hr-glossary'}#terms`, name: kcPages[locale]['kc-glossary'].name, inLanguage: locale === 'vi' ? 'vi-VN' : 'en',
    hasDefinedTerm: glossary.map(g => ({ '@type': 'DefinedTerm', name: g[locale].term, alternateName: g[locale === 'vi' ? 'en' : 'vi'].term, description: g[locale].def, termCode: g.key })),
  }],
}));

/* ------------------------------------------------------------------ hub */

/** In-depth guides (cẩm nang) featured on the hub: article keys only; URLs come from the article registry. */
const guideKeys = ['payroll-vietnam-guide', 'social-insurance-guide', 'pit-employee-guide', 'labour-contract-guide', 'discipline-dismissal-guide', 'work-rules-guide',
  'recruitment-process-guide', 'onboarding-offboarding-guide', 'shift-attendance-design-guide', 'performance-system-guide', 'salary-structure-3p-guide', 'hr-digital-roadmap-guide'];
const moreGuideKeys = ['kpi-guide', 'okr-guide', 'maternity-benefits-guide', 'offer-letter-guide', 'payroll-software-guide', 'regional-minimum-wage-guide'];
const guideText = {
  vi: { title: 'Cẩm nang chuyên sâu', lead: 'Mỗi cẩm nang đi từ vấn đề thực tế của bộ phận nhân sự đến quy trình, căn cứ pháp lý và biểu mẫu đi kèm. Đọc theo thứ tự hoặc chọn đúng chủ đề bạn đang xử lý.', chip: 'Cẩm nang', minutes: (n: number) => `${n} phút đọc`, more: 'Cẩm nang khác' },
  en: { title: 'In-depth guides', lead: 'Each guide starts from a real problem HR teams face and works through the process, the legal basis and the templates that go with it. Read them in order or pick the topic you are handling now.', chip: 'Guide', minutes: (n: number) => `${n} min read`, more: 'More guides' },
};

const hubPromo = {
  vi: { eyebrow: 'Áp dụng cho doanh nghiệp của bạn', title: 'Biến kiến thức thành quy trình chạy trên một hệ thống', text: 'Chấm công, tính lương, bảo hiểm – thuế và hồ sơ nhân sự trên HROnline, theo đúng quy định đang áp dụng. Chuyên viên khảo sát quy trình hiện tại và demo trên kịch bản của bạn.' },
  en: { eyebrow: 'Put it into practice', title: 'Turn this know-how into processes that run in one system', text: 'Attendance, payroll, insurance and tax, and employee records in HROnline, in line with current rules. An advisor reviews your current process and gives a demo built around your scenario.' },
};

function GuideCard({ k, small = false }: { k: string; small?: boolean }) {
  const { locale, path, c } = useKc();
  const a = c.articles[k];
  const g = guideText[locale];
  return (
    <Link to={path(`article:${k}`)} className="group grid h-full grid-cols-[104px_minmax(0,1fr)] items-center overflow-hidden rounded-2xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:flex sm:flex-col sm:items-stretch">
      <img src={coverSrc(k, true)} width={800} height={450} alt="" loading="lazy" decoding="async" className="aspect-square h-full w-full border-r border-line object-cover sm:aspect-[16/9] sm:h-auto sm:border-b sm:border-r-0" />
      <span className={`flex flex-1 flex-col ${small ? 'p-4' : 'p-4 sm:p-5'}`}>
        <span className="flex flex-wrap items-center gap-2 text-[12.5px] text-ink-muted">
          <span className="inline-flex items-center rounded-full bg-accent-50 px-2 py-0.5 text-[12px] font-semibold text-accent-800 ring-1 ring-accent-200">{g.chip}</span>
          <span>{g.minutes(a.readingMinutes)}</span>
        </span>
        <span className={`mt-2.5 font-semibold leading-snug text-ink group-hover:text-brand-700 ${small ? 'text-[15px]' : 'text-[16.5px]'}`}>{a.title}</span>
      </span>
    </Link>
  );
}

export function KnowledgeHub({ page }: { page: PageDef }) {
  const { locale, path, c, t } = useKc();
  const h = t.hub;
  const [q, setQ] = useState('');
  const pool = useMemo(() => [
    ...search[locale].map(s => ({ ...s, to: path(itemId(s.type, s.key)) })),
    ...glossary.map(g => ({ type: 'term' as const, key: g.key, title: g[locale].term, summary: g[locale].def, to: `${path('kc-glossary')}#${termAnchor(g.key)}`, number: g[locale === 'vi' ? 'en' : 'vi'].term })),
  ].map(x => ({ ...x, hay: fold(`${x.title} ${x.number ?? ''} ${x.summary}`) })), [locale]); // eslint-disable-line react-hooks/exhaustive-deps
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hits = words.length ? pool.filter(x => words.every(w => x.hay.includes(w))).sort((a, b) => Number(fold(b.title).includes(words[0])) - Number(fold(a.title).includes(words[0]))).slice(0, 12) : [];
  const pillars: { id: string; icon: typeof BookOpen; text: readonly string[]; soon?: boolean }[] = [
    { id: 'insights', icon: BookOpen, text: h.pillars.blog }, { id: 'kc-templates', icon: FileText, text: h.pillars.templates },
    { id: 'kc-laws', icon: Scale, text: h.pillars.laws }, { id: 'kc-tools', icon: Calculator, text: h.pillars.tools },
    { id: 'kc-glossary', icon: Languages, text: h.pillars.glossary }, { id: 'kc-calendar', icon: CalendarDays, text: h.pillars.calendar },
    { id: 'category:future', icon: Sparkles, text: h.pillars.future }, { id: 'quizzes', icon: GraduationCap, text: h.pillars.quizzes },
  ];
  const popularAll = search[locale].filter(s => s.popular);
  const typeRank = { tool: 0, template: 1, law: 2 } as Record<string, number>;
  const popular = [...popularAll].sort((a, b) => (typeRank[a.type] ?? 3) - (typeRank[b.type] ?? 3)).slice(0, 9);
  const latest = articleKeys.filter(k => c.articles[k]).sort((a, b) => c.articles[b].published.localeCompare(c.articles[a].published))
    .filter((k, i, arr) => arr.findIndex(x => c.articles[x].category === c.articles[k].category) === i).slice(0, 3);
  const isLive = (k: string) => !!c.articles[k] && !!pageById(`article:${k}`);
  const guides = guideKeys.filter(isLive);
  const moreGuides = moreGuideKeys.filter(isLive);
  const painLink = (x: string) => path(x.includes(':') ? `kc-${x}` : x);
  return (
    <>
      <KcHero page={page} title={h.title} lead={h.lead} aside={
        <div className="hidden rounded-3xl border border-line bg-white p-6 shadow-float sm:p-7 lg:block">
          <p className="text-eyebrow font-semibold uppercase text-accent-700">{t.popular}</p>
          <ul className="mt-4 divide-y divide-line">
            {popular.slice(0, 6).map(x => (
              <li key={`${x.type}-${x.key}`}>
                <Link to={path(itemId(x.type, x.key))} className="group flex items-center gap-3 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700" aria-hidden="true">{x.type === 'tool' ? <Calculator className="h-[18px] w-[18px]" /> : x.type === 'law' ? <Scale className="h-[18px] w-[18px]" /> : <FileText className="h-[18px] w-[18px]" />}</span>
                  <span className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-ink group-hover:text-brand-700">{x.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      }>
        <form role="search" className="mt-8 max-w-2xl" onSubmit={e => e.preventDefault()}>
          <label htmlFor="kc-search" className="sr-only">{t.search.label}</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <input id="kc-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.search.placeholder} autoComplete="off"
              aria-controls="kc-results" className="block h-14 w-full rounded-2xl border border-line bg-white pl-12 pr-4 text-[16px] text-ink shadow-card focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200" />
          </div>
        </form>
        <div id="kc-results" aria-live="polite" className="max-w-2xl">
          {words.length > 0 && (
            <div className="mt-3 rounded-2xl border border-line bg-white p-2 shadow-card">
              <p className="px-3 py-2 text-[13px] text-ink-muted">{hits.length ? fmt(t.search.results, hits.length) : t.search.none}</p>
              <ul>
                {hits.map(x => (
                  <li key={`${x.type}-${x.key}`}>
                    <Link to={x.to} className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 hover:bg-canvas">
                      <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-ink"><Tag tone="neutral">{t.search.types[x.type]}</Tag>{x.title}</span>
                      <span className="line-clamp-1 text-[13.5px] text-ink-muted">{x.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </KcHero>
      <KcNav current="kc-hub" />

      <Section size="sm" labelledBy="pillars">
        <SectionTitle id="pillars">{t.pillars}</SectionTitle>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {pillars.map(p => {
            const I = p.icon;
            const body = (
              <>
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${p.soon ? 'bg-slate-100 text-slate-600' : 'bg-brand-50 text-brand-700'}`} aria-hidden="true"><I className="h-5 w-5" /></span>
                <h3 className="mt-3 flex flex-wrap items-center gap-2 text-[15.5px] font-semibold leading-snug text-ink sm:mt-4 sm:text-[17px]">{p.text[0]}{p.soon && <Tag tone="accent">{t.comingSoon}</Tag>}</h3>
                <p className="mt-2 hidden flex-1 text-[14.5px] leading-relaxed text-ink-muted sm:block">{p.text[1]}</p>
              </>
            );
            return (
              <li key={p.text[0]}>
                {p.soon
                  ? <div className="flex h-full flex-col rounded-2xl border border-dashed border-line bg-canvas p-5 sm:p-6">{body}</div>
                  : <Link to={path(p.id)} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:p-6">{body}<ArrowRight className="mt-3 hidden h-4 w-4 sm:block text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></Link>}
              </li>
            );
          })}
        </ul>
      </Section>

      {guides.length > 0 && (
        <Section size="sm" tone="canvas" labelledBy="guides">
          <div className="max-w-3xl"><SectionTitle id="guides" sub={guideText[locale].lead}>{guideText[locale].title}</SectionTitle></div>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {guides.map(k => <li key={k}><GuideCard k={k} /></li>)}
          </ul>
          {moreGuides.length > 0 && (
            <>
              <h3 className="mb-4 mt-12 text-[18px] font-semibold text-ink">{guideText[locale].more}</h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {moreGuides.map(k => <li key={k}><GuideCard k={k} small /></li>)}
              </ul>
            </>
          )}
        </Section>
      )}

      <Section size="sm">
        <ModulePromo module="payroll" eyebrow={hubPromo[locale].eyebrow} title={hubPromo[locale].title} text={hubPromo[locale].text} points={editorial(locale).ctaPoints}
          source="kc-hub" sourceId="hub" headingId="kc-hub-promo" />
      </Section>

      <Section size="sm" tone="tint" labelledBy="pains">
        <SectionTitle id="pains">{h.pains.title}</SectionTitle>
        <ul className="grid gap-4 md:grid-cols-2">
          {h.pains.items.map(([title, text, to]) => <li key={title}><ItemCard to={painLink(to)} title={title} summary={text} cta={t.open} /></li>)}
        </ul>
      </Section>

      <Section size="sm" labelledBy="popular">
        <SectionTitle id="popular">{t.popular}</SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map(x => (
            <li key={`${x.type}-${x.key}`}><ItemCard to={path(itemId(x.type, x.key))} title={x.title} summary={x.summary} tags={<Tag tone={x.type === 'law' ? 'brand' : x.type === 'tool' ? 'accent' : 'neutral'}>{t.search.types[x.type]}</Tag>} /></li>
          ))}
        </ul>
      </Section>

      <Section size="sm" tone="tint" labelledBy="latest">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="latest">{t.latestBlog}</SectionTitle>
          <Link to={path('insights')} className="mb-5 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline">{t.allArticles}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map(k => <li key={k}><ArticleTile k={k} /></li>)}
        </ul>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}

/* ------------------------------------------------------------- glossary */

export function Glossary({ page }: { page: PageDef }) {
  const { locale, t } = useKc();
  const other = locale === 'vi' ? 'en' : 'vi';
  const [q, setQ] = useState('');
  const sorted = useMemo(() => [...glossary].sort((a, b) => fold(a[locale].term).localeCompare(fold(b[locale].term))), [locale]);
  const words = fold(q).split(/\s+/).filter(Boolean);
  const list = words.length ? sorted.filter(g => { const h = fold(`${g.vi.term} ${g.en.term} ${g[locale].def}`); return words.every(w => h.includes(w)); }) : sorted;
  const letters = [...new Set(sorted.map(g => letterOf(g[locale].term)))];
  const groups = letters.map(L => [L, list.filter(g => letterOf(g[locale].term) === L)] as const).filter(([, g]) => g.length);
  return (
    <>
      <KcHero page={page} title={kcPages[locale]['kc-glossary'].name} lead={t.glossary.lead} meta={<Tag tone="accent">{fmt(t.glossary.count, glossary.length)}</Tag>} />
      <KcNav current="kc-glossary" />
      <Section size="sm">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <label htmlFor="g-search" className="sr-only">{t.glossary.filter}</label>
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
              <input id="g-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={t.glossary.filter} className="block h-12 w-full rounded-xl border border-line bg-white pl-12 pr-4 text-[16px] text-ink shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200" />
            </div>
          </div>
          <nav aria-label={t.glossary.letters}>
            <ul className="flex flex-wrap gap-1">
              {letters.map(L => <li key={L}><a href={`#letter-${L}`} className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-lg text-[14px] font-semibold text-brand-700 ring-1 ring-line hover:bg-brand-50 sm:h-9 sm:min-w-[36px]">{L}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="mt-4 text-[14px] text-ink-muted" aria-live="polite">{fmt(t.glossary.count, list.length)}</p>
        <div className="mt-6 space-y-10">
          {groups.map(([L, items]) => (
            <section key={L} aria-labelledby={`letter-${L}`}>
              <h2 id={`letter-${L}`} className="mb-3 scroll-mt-28 border-b border-line pb-2 text-[24px] font-bold text-brand-700">{L}</h2>
              <dl className="grid gap-x-10 gap-y-5 md:grid-cols-2">
                {items.map(g => (
                  <div key={g.key} id={termAnchor(g.key)} className="scroll-mt-28">
                    <dt className="text-[16px] font-semibold text-ink">{g[locale].term} <span className="font-normal text-ink-muted">· <span lang={other}>{g[other].term}</span></span></dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-muted">{g[locale].def}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}

/* ------------------------------------------------------------- calendar */

const areaTone = { tax: 'brand', insurance: 'accent', labour: 'neutral', union: 'neutral', holiday: 'accent' } as const;

export function LegalCalendar({ page }: { page: PageDef }) {
  const { locale, t } = useKc();
  const s = t.calendar;
  const [area, setArea] = useState<CalendarItem['area'] | 'all'>('all');
  const months = s.months.map((name, i) => [name, i, calendar.dated.filter(d => Number(d.date.slice(5, 7)) === i + 1 && (area === 'all' || d.area === area)).sort((a, b) => a.date.localeCompare(b.date))] as const);
  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-full px-4 text-[14px] font-semibold ring-1 sm:min-h-[40px] transition-colors ${on ? 'bg-navy text-white ring-navy' : 'bg-white text-ink ring-line hover:ring-brand-300'}`;
  const Item = ({ d }: { d: CalendarItem }) => (
    <li className="grid gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-[88px_1fr]">
      <p className="text-[14px] font-bold text-brand-700">{d.date.length === 10 ? `${d.date.slice(8)}/${d.date.slice(5, 7)}` : s.during}</p>
      <div>
        <p className="flex flex-wrap items-center gap-2 text-[15.5px] font-semibold text-ink">{d[locale].title}<Tag tone={areaTone[d.area]}>{s.areas[d.area]}</Tag></p>
        <p className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{d[locale].text}</p>
        {d[locale].ref && <p className="mt-1 text-[13px] font-medium text-ink-soft">{d[locale].ref}</p>}
      </div>
    </li>
  );
  return (
    <>
      <KcHero page={page} title={kcPages[locale]['kc-calendar'].name} lead={s.lead} />
      <KcNav current="kc-calendar" />
      <Section size="sm">
        <section aria-labelledby="monthly" className="rounded-2xl border border-line bg-tint p-5 sm:p-6">
          <SectionTitle id="monthly">{s.monthly}</SectionTitle>
          <ul className="space-y-3">{calendar.monthly.map(d => <Item key={d.vi.title} d={d} />)}</ul>
        </section>
        <div role="group" aria-label={s.areas.tax + ' / ' + s.areas.insurance} className="mb-6 mt-10 flex flex-wrap gap-2">
          {(['all', 'tax', 'insurance', 'labour', 'union', 'holiday'] as const).map(a => <button key={a} type="button" aria-pressed={area === a} className={chip(area === a)} onClick={() => setArea(a)}>{a === 'all' ? t.templates.all : s.areas[a]}</button>)}
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {months.map(([name, i, items]) => items.length > 0 && (
            <section key={name} aria-labelledby={`m-${i}`}>
              <h2 id={`m-${i}`} className="mb-3 text-[20px] font-bold text-ink">{name} 2027</h2>
              <ul className="space-y-3">{items.map(d => <Item key={d.date + d.vi.title} d={d} />)}</ul>
            </section>
          ))}
        </div>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}
