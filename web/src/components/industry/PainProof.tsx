import { AlertTriangle, ArrowRight, Check, Clock4, Database, ServerCog } from 'lucide-react';
import type { IndustryKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { Container, LinkButton } from '../ui';
import { findShot, ShotNote } from '../shots/RealShot';
import { industryProof, type ProofShot } from './proof';
import { industryView } from './data';
import { accentCls } from './IndustryScene';
import { Swipe, swipeItem, swipeList } from './mobile';

type Pain = { title: string; text: string; answer: string };

const T = {
  vi: { problem: 'Vấn đề', handled: 'Trên HROnline', more: 'Các tình huống khác', screen: (t: string) => `Màn hình HROnline: ${t}` },
  en: { problem: 'Problem', handled: 'On HROnline', more: 'Other situations', screen: (t: string) => `HROnline screen: ${t}` },
};

/**
 * A real desktop screen in a thin browser frame, zoomed onto the part that answers the pain (legible at half width).
 * Uses the shots manifest through findShot; alt text is the manifest title.
 */
function ZoomShot({ s }: { s: ProofShot }) {
  const { locale } = useLocale();
  const f = findShot(s.shot, 'desktop');
  if (!f) return null;
  const z = s.z ?? 1.3;
  const fx = s.fx ?? 0.5;
  const fy = s.fy ?? 0;
  const title = locale === 'en' ? f.entry.title_en : f.entry.title_vi;
  return (
    <figure className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-y-6 inset-x-0 -z-10 rounded-[40px] sm:-inset-6 bg-[radial-gradient(closest-side,rgba(40,120,200,.14),transparent)]" />
      <div className="overflow-hidden rounded-[15px] bg-white shadow-[0_0_0_1px_rgba(11,37,69,.07),0_1px_2px_rgba(11,37,69,.06),0_12px_24px_-12px_rgba(11,37,69,.18),0_40px_80px_-36px_rgba(11,37,69,.30)]">
        <div className="flex h-[22px] items-center gap-[5px] border-b border-slate-200/80 bg-[#F6F8FB] px-3 sm:h-[26px]" aria-hidden="true">
          <span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF]" /><span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF]" /><span className="h-[7px] w-[7px] rounded-full bg-[#E5E9EF]" />
          <span className="ml-3 truncate text-[11px] font-medium text-ink-soft">{title}</span>
        </div>
        <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${f.w} / ${f.h}` }}>
          <img src={f.src} width={f.w} height={f.h} alt={T[locale === 'en' ? 'en' : 'vi'].screen(title)} loading="lazy" decoding="async"
            className="absolute block h-auto max-w-none" style={{ width: `${z * 100}%`, left: `${-(z - 1) * fx * 100}%`, top: `${-(z - 1) * fy * 100}%` }} />
        </div>
      </div>
      <figcaption><ShotNote className="mt-4 !justify-start" /></figcaption>
    </figure>
  );
}

/** Pain → how HROnline handles it → the real screen; three alternating rows, then the remaining pains as compact cards. */
export function PainProof({ k, pains, mirror = false }: { k: IndustryKey; pains: Pain[]; mirror?: boolean }) {
  const { locale } = useLocale();
  const t = T[locale === 'en' ? 'en' : 'vi'];
  const a = accentCls[industryView[k].accent];
  const proof = industryProof[k].filter(x => pains[x.pain]);
  const used = new Set(proof.map(x => x.pain));
  const rest = pains.map((p, i) => ({ p, i })).filter(x => !used.has(x.i));
  return (
    <>
      <ol className="mt-12 space-y-16 max-sm:mt-8 max-sm:space-y-12 lg:mt-14 lg:space-y-20">
        {proof.map((x, n) => {
          const p = pains[x.pain];
          const flip = (n % 2 === 1) !== mirror;
          return (
            <li key={p.title} className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className={flip ? 'lg:order-2' : ''}>
                <p className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-[14px] font-bold tabular-nums ${a.soft}`} aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                  <span className="inline-flex items-center gap-1.5 text-eyebrow font-semibold uppercase text-rose-700"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{t.problem}</span>
                </p>
                <h3 className="mt-5 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[28px]">{p.title}</h3>
                <p className="mt-4 text-[16px] leading-[1.65] text-ink-muted">{p.text}</p>
                <div className="mt-6 rounded-2xl border border-accent-200/70 bg-mint p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-eyebrow font-semibold uppercase text-accent-800"><Check className="h-4 w-4" aria-hidden="true" />{t.handled}</p>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-ink">{p.answer}</p>
                </div>
              </div>
              <div className={flip ? 'lg:order-1' : ''}><ZoomShot s={x} /></div>
            </li>
          );
        })}
      </ol>
      {rest.length > 0 && (
        <div className="mt-16 max-sm:mt-12">
          <h3 className="text-eyebrow font-semibold uppercase text-accent-700">{t.more}</h3>
          <Swipe label={t.more} count={rest.length} className="mt-5">
            <ul className={`grid gap-4 md:grid-cols-2 ${rest.length === 3 ? 'lg:grid-cols-3' : ''} ${swipeList}`}>
              {rest.map(({ p }) => (
                <li key={p.title} className={`flex flex-col rounded-2xl border border-line bg-white p-6 ${swipeItem}`}>
                  <h4 className="text-[17px] font-semibold leading-snug text-ink">{p.title}</h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{p.text}</p>
                  <p className="mt-4 flex flex-1 gap-2 border-t border-line pt-4 text-[14.5px] leading-relaxed text-ink"><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{p.answer}</p>
                </li>
              ))}
            </ul>
          </Swipe>
        </div>
      )}
    </>
  );
}

const C = {
  vi: {
    a: { title: 'Xem các tình huống này chạy trên HROnline', text: 'Chuyên viên demo trên kịch bản gần với cách doanh nghiệp bạn đang vận hành: ca, công, lương và quy trình duyệt.' },
    b: { title: 'Cần đối chiếu với quy chế lương và ca làm của bạn?', text: 'Gửi quy chế hiện tại, chuyên viên HROnline tư vấn cách cấu hình trên hệ thống và phạm vi triển khai phù hợp.' },
    facts: ['Demo trực tuyến 45–60 phút', 'Hỗ trợ chuyển đổi dữ liệu miễn phí', 'On Cloud hoặc On Premise'],
    demo: 'Đăng ký demo', consult: 'Liên hệ tư vấn',
  },
  en: {
    a: { title: 'See these situations handled on HROnline', text: 'An advisor runs the demo on a scenario close to how your business works: shifts, time, payroll and approvals.' },
    b: { title: 'Want to check it against your own pay rules and shifts?', text: 'Send your current policy and an HROnline advisor will show how it is configured and what the rollout covers.' },
    facts: ['45–60 minute online demo', 'Free data migration support', 'On Cloud or On Premise'],
    demo: 'Book a demo', consult: 'Talk to an advisor',
  },
};
const factIcons = [Clock4, Database, ServerCog];

/** Compact in-page call to action for industry pages (demo/consultation keep the ?industry= preselect). */
export function IndustryCta({ k, variant = 'a', placement, padTop = false }: { k: IndustryKey; variant?: 'a' | 'b'; placement: string; padTop?: boolean }) {
  const { locale, path } = useLocale();
  const c = C[locale === 'en' ? 'en' : 'vi'];
  const v = c[variant];
  const demo = <LinkButton to={`${path('demo')}?industry=${k}`} event="click_demo" size="lg" arrow variant={variant === 'a' ? 'primary' : 'outline'}>{c.demo}</LinkButton>;
  const consult = <LinkButton to={`${path('consultation')}?industry=${k}`} event="click_consultation" size="lg" arrow={variant === 'b'} variant={variant === 'b' ? 'primary' : 'outline'}>{c.consult}</LinkButton>;
  return (
    <section className={`bg-white pb-16 max-sm:pb-12 sm:pb-20 ${padTop ? 'pt-16 max-sm:pt-12 sm:pt-20' : ''}`} aria-label={v.title} data-placement={placement}>
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-[linear-gradient(120deg,#F2F8FE_0%,#EAF6F4_100%)] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[28px]">{v.title}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">{v.text}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {c.facts.map((f, i) => { const I = factIcons[i]; return <li key={f} className="flex items-center gap-2 text-[14px] font-medium text-ink"><I className="h-4 w-4 text-brand-600" aria-hidden="true" />{f}</li>; })}
            </ul>
          </div>
          <div className="mt-7 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">{variant === 'a' ? <>{demo}{consult}</> : <>{consult}{demo}</>}</div>
        </div>
      </Container>
    </section>
  );
}
