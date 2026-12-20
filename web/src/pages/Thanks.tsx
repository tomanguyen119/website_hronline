import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { articleKeys, featuredArticleKeys, solutionKeys } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { site, telHref } from '../config/site';
import { Container, LinkButton } from '../components/ui';
import { ArticleTile } from '../components/content/EditorialCards';
import { editorial } from '../components/content/strings';
import { LEAD_CODE_KEY, LEAD_TYPE_KEY } from './LeadForm';

export function Thanks() {
  const { c, locale, path } = useLocale();
  const t = c.pages.thanks;
  const e = editorial(locale);
  const [code, setCode] = useState<string | null>(null);
  const [quote, setQuote] = useState(false);
  useEffect(() => { try { setCode(sessionStorage.getItem(LEAD_CODE_KEY)); setQuote(sessionStorage.getItem(LEAD_TYPE_KEY) === 'QUOTE'); } catch { /* ignore */ } }, []);
  const reads = [...featuredArticleKeys, ...articleKeys].filter((k, i, a) => c.articles[k] && a.indexOf(k) === i).slice(0, 3);
  const { phone } = site.contact;
  return (
    <>
      <section className="relative overflow-hidden bg-canvas pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
        <Container className="relative max-w-3xl">
          <div className="rounded-3xl bg-white p-6 text-center shadow-card ring-1 ring-slate-200 sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60 motion-safe:animate-[pop_.5s_ease-out]">
              <Check className="h-8 w-8 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            </span>
            <style>{'@keyframes pop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}'}</style>
            <h1 className="mt-6 font-display text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">{quote ? c.pricing.quote.thanksTitle : t.title}</h1>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted" data-testid="thanks-text">{quote ? c.pricing.quote.thanksText : t.text}</p>
            {code && <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl bg-canvas px-5 py-3 text-[15px] text-ink ring-1 ring-slate-200">{t.code}: <strong className="font-mono text-[16px] text-brand" data-testid="lead-code">{code}</strong></p>}
            <p className="mt-4 text-[14px] text-ink-soft">{t.emailNote}</p>

            <div className="mt-10 border-t border-slate-200 pt-8 text-left">
              <h2 className="text-center font-display text-[18px] font-bold text-ink">{e.thanksStepsTitle}</h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                {e.thanksSteps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-slate-200 sm:block">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white" aria-hidden="true">{i + 1}</span>
                    <p className="text-[14.5px] leading-snug text-ink sm:mt-3">{s}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <LinkButton to={path('demo')} variant="primary" size="lg" event="click_demo" arrow>{t.demoCta}</LinkButton>
              <a href={telHref(phone)} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-[15px] font-semibold text-ink hover:border-brand hover:text-brand"><Phone className="h-4 w-4" aria-hidden="true" />{e.hotline} {phone}</a>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-ink-soft">{t.explore.replace(/[:：]\s*$/, '')}</h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {solutionKeys.slice(0, 10).map(k => <li key={k}><Link to={path(`solution:${k}`)} className="inline-flex min-h-[40px] items-center rounded-full bg-white px-4 text-[14px] font-semibold text-ink ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">{c.solutions[k].name}</Link></li>)}
              <li><Link to={path('features')} className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-4 text-[14px] font-semibold text-brand hover:underline">{c.ui.nav.allFeatures}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
            </ul>
          </div>
        </Container>
      </section>

      {reads.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14 sm:py-20" aria-labelledby="h-reads">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 id="h-reads" className="font-display text-[24px] font-bold text-ink sm:text-[28px]">{e.readMore}</h2>
              <Link to={path('insights')} className="hidden min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-brand hover:underline sm:inline-flex">{e.backToBlog}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{reads.map(k => <li key={k}><ArticleTile k={k} /></li>)}</ul>
          </Container>
        </section>
      )}
    </>
  );
}
