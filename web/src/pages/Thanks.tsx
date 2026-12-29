import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ClipboardList, Phone } from 'lucide-react';
import { articleKeys, featuredArticleKeys, solutionKeys } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { Container, LinkButton } from '../components/ui';
import { ArticleTile } from '../components/content/EditorialCards';
import { editorial } from '../components/content/strings';
import { LEAD_CODE_KEY, LEAD_TYPE_KEY } from './LeadForm';
import { AccentTail } from '../components/brand/Highlight';
import { BrandGlow, BrandSwoosh, BrandWaves } from '../components/brand/Wave';

/** Page-local copy: what to prepare so the first call or demo is useful (both languages). */
const P = {
  vi: { title: 'Chuẩn bị trước để buổi trao đổi hiệu quả hơn', items: ['Quy chế lương, thưởng, phụ cấp đang áp dụng', 'Một bảng công và bảng lương mẫu của tháng gần nhất', 'Danh sách chi nhánh, ca làm việc và cách chấm công hiện tại', 'Hệ thống hoặc file Excel đang dùng (để ước lượng chuyển đổi dữ liệu miễn phí)'], pricing: 'Xem bảng giá' },
  en: { title: 'Prepare these to make the conversation more useful', items: ['Your current pay, bonus and allowance rules', 'A sample timesheet and payroll from last month', 'Your sites, shift patterns and how time is recorded today', 'The system or spreadsheets you use now (to scope the free data migration)'], pricing: 'See pricing' },
};

export function Thanks() {
  const { c, locale, path } = useLocale();
  const t = c.pages.thanks;
  const e = editorial(locale);
  const [code, setCode] = useState<string | null>(null);
  const [quote, setQuote] = useState(false);
  const [demo, setDemo] = useState(false);
  const prep = P[locale === 'en' ? 'en' : 'vi'];
  useEffect(() => { try { setCode(sessionStorage.getItem(LEAD_CODE_KEY)); const ty = sessionStorage.getItem(LEAD_TYPE_KEY); setQuote(ty === 'QUOTE'); setDemo(ty === 'DEMO'); } catch { /* ignore */ } }, []);
  const reads = [...featuredArticleKeys, ...articleKeys].filter((k, i, a) => c.articles[k] && a.indexOf(k) === i).slice(0, 3);
  const { phone } = site.contact;
  return (
    <>
      <section className="relative overflow-hidden bg-brand-gradient-soft pb-24 pt-12 sm:pb-36 sm:pt-20">
        <BrandGlow />
        <BrandWaves className="absolute inset-x-0 bottom-0 h-24 sm:h-36" />
        <Container className="relative max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 text-center shadow-float ring-1 ring-brand-100 sm:p-12">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient-vivid" />
            <BrandSwoosh className="absolute -right-10 -top-4 w-44 opacity-25 sm:w-60" />
            <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient-vivid shadow-glow ring-8 ring-brand-100/70 motion-safe:animate-[pop_.5s_ease-out]">
              <Check className="h-10 w-10 text-white" strokeWidth={3} aria-hidden="true" />
            </span>
            <style>{'@keyframes pop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}'}</style>
            <h1 className="relative mt-7 font-display text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">{quote ? c.pricing.quote.thanksTitle : t.title}</h1>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted" data-testid="thanks-text">{quote ? c.pricing.quote.thanksText : t.text}</p>
            {code && <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl bg-brand-gradient-soft px-5 py-3 text-[15px] text-ink ring-1 ring-brand-200">{t.code}: <strong className="font-mono text-[16px] text-brand-700" data-testid="lead-code">{code}</strong></p>}
            <p className="mt-4 text-[14px] text-ink-soft">{t.emailNote}</p>

            <div className="mt-10 border-t border-brand-100 pt-8 text-left">
              <h2 className="text-center font-display text-[18px] font-bold text-ink">{e.thanksStepsTitle}</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                {e.thanksSteps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-brand-100 transition hover:ring-brand-300 sm:block">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-[13px] font-bold text-white shadow-glow" aria-hidden="true">{i + 1}</span>
                    <p className="text-[14.5px] leading-snug text-ink sm:mt-3">{s}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 rounded-2xl border border-accent-200/70 bg-mint p-5 text-left sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-[16px] font-bold text-ink"><ClipboardList className="h-5 w-5 text-accent-700" aria-hidden="true" />{prep.title}</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">{prep.items.map(x => <li key={x} className="flex gap-2 text-[14.5px] leading-snug text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{x}</li>)}</ul>
            </div>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              {demo
                ? <LinkButton to={path('pricing')} variant="primary" size="lg" arrow className="btn-gradient rounded-xl font-display shadow-glow">{prep.pricing}</LinkButton>
                : <LinkButton to={path('demo')} variant="primary" size="lg" event="click_demo" arrow className="btn-gradient rounded-xl font-display shadow-glow">{t.demoCta}</LinkButton>}
              <a href={telHref(phone)} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white px-6 font-display text-[15px] font-semibold text-brand-700 transition hover:border-brand-600 hover:bg-brand-50"><Phone className="h-4 w-4" aria-hidden="true" />{e.hotline} {phone}</a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h2 className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-accent-700">{t.explore.replace(/[:：]\s*$/, '')}</h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {solutionKeys.slice(0, 10).map(k => <li key={k}><Link to={path(`solution:${k}`)} className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-[14px] font-semibold text-ink shadow-sm ring-1 ring-brand-100 transition hover:text-brand-700 hover:ring-brand-300">{c.solutions[k].name}</Link></li>)}
              <li><Link to={path('features')} className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-4 text-[14px] font-semibold text-brand-700 hover:underline">{c.ui.nav.allFeatures}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
            </ul>
          </div>
        </Container>
      </section>

      {reads.length > 0 && (
        <section className="bg-white py-14 sm:py-20" aria-labelledby="h-reads">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-reads" className="font-display text-[24px] font-bold tracking-tight text-ink sm:text-[28px]"><AccentTail text={e.readMore} words={2} /></h2>
              <Link to={path('insights')} className="hidden min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand-700 hover:underline sm:inline-flex">{e.backToBlog}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{reads.map(k => <li key={k}><ArticleTile k={k} /></li>)}</ul>
          </Container>
        </section>
      )}
    </>
  );
}
