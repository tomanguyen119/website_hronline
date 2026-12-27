import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Check } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { site } from '../../config/site';
import type { SolutionKey } from '../../i18n/routes';
import { Container, Eyebrow, LinkButton, Section } from '../ui';
import { SolutionIcon } from '../icons';
import { BrandSwoosh, BrandWaves } from '../brand/Wave';
import { knowledgeLinks } from '../knowledgeLinks';
import { AppScreensTrio, CheckinScreen } from '../appScreens';

/* ── Pains: bold numbered statements ─────────────────────────────────────────── */
export function PainsBand() {
  const h = useLocale().c.pages.home.pains;
  return (
    <Section tone="tint" labelledBy="h-pains" size="lg">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
        <div>
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-pains" className="text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">{h.title}</h2>
        </div>
        <p className="max-w-md text-[17px] leading-relaxed text-ink-muted lg:pb-1.5">{h.lead}</p>
      </div>
      <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-16">
        {h.items.map((it, i) => (
          <li key={it.title} className="relative border-t-2 border-brand-200 pt-7">
            <span className="absolute -top-[2px] left-0 h-[2px] w-16 bg-brand-600" aria-hidden="true" />
            <span className="block text-[44px] font-bold leading-none tracking-[-0.04em] text-brand-600 tabular-nums sm:text-[56px]" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-5 text-[21px] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[23px]">{it.title}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">{it.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ── Modules: bento by group ──────────────────────────────────────────────────── */
type GroupTone = 'brand' | 'mint' | 'white' | 'tint';
const toneCls: Record<GroupTone, { box: string; title: string; text: string; item: string; itemTitle: string; itemText: string; icon: string }> = {
  brand: { box: 'bg-brand-700 text-white border-brand-700', title: 'text-white', text: 'text-white/85', item: 'hover:bg-white/10', itemTitle: 'text-white', itemText: 'text-white/80', icon: 'bg-white/15 text-white' },
  mint: { box: 'bg-mint border-accent-100', title: 'text-ink', text: 'text-ink-muted', item: 'hover:bg-white', itemTitle: 'text-ink group-hover:text-accent-700', itemText: 'text-ink-muted', icon: 'bg-white text-accent-700' },
  white: { box: 'bg-white border-line shadow-card', title: 'text-ink', text: 'text-ink-muted', item: 'hover:bg-canvas', itemTitle: 'text-ink group-hover:text-brand-700', itemText: 'text-ink-muted', icon: 'bg-brand-100 text-brand-700' },
  tint: { box: 'bg-tint border-brand-100', title: 'text-ink', text: 'text-ink-muted', item: 'hover:bg-white', itemTitle: 'text-ink group-hover:text-brand-700', itemText: 'text-ink-muted', icon: 'bg-white text-brand-700' },
};
const layout: Record<string, { tone: GroupTone; span: string; cols: string }> = {
  time: { tone: 'brand', span: 'lg:col-span-7', cols: 'sm:grid-cols-2' },
  core: { tone: 'mint', span: 'lg:col-span-5', cols: 'sm:grid-cols-2 lg:grid-cols-1' },
  talent: { tone: 'white', span: 'lg:col-span-5', cols: 'sm:grid-cols-1' },
  work: { tone: 'tint', span: 'lg:col-span-7', cols: 'sm:grid-cols-2' },
};

/** Decorative month timesheet (sample pattern) that fills the payroll tile. */
function TimesheetViz() {
  const cell = (d: number) => (d % 7 === 6 ? 'bg-white/10' : d === 9 || d === 10 ? 'bg-accent-300' : d === 17 || d === 23 ? 'bg-brand-300' : 'bg-white/70');
  return (
    <div className="mt-8 rounded-2xl bg-white/[0.08] p-5 ring-1 ring-inset ring-white/15" aria-hidden="true">
      <div className="flex items-center justify-between text-[12.5px] font-medium text-white"><span>12/2026</span></div>
      <div className="mt-3 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5">
        {Array.from({ length: 28 }, (_, d) => <span key={d} className={`aspect-square rounded-[5px] ${cell(d)}`} />)}
      </div>
    </div>
  );
}

function FlowStrip({ labels }: { labels: string[] }) {
  return (
    <ol className="mt-7 flex flex-wrap items-center gap-2" aria-hidden="true">
      {labels.map((l, i) => (
        <li key={l} className="flex items-center gap-2">
          <span className="rounded-full bg-white/12 px-3 py-1.5 text-[13px] font-medium text-white ring-1 ring-inset ring-white/25">{l}</span>
          {i < labels.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-accent-200" />}
        </li>
      ))}
    </ol>
  );
}

export function ModulesBento() {
  const { c, path } = useLocale();
  const h = c.pages.home.modules;
  const byKey = new Map(h.items.map(m => [m.key, m]));
  const item = (k: SolutionKey) => byKey.get(k) ?? { key: k, title: c.solutions[k]?.name ?? k, text: '' };
  return (
    <Section labelledBy="h-modules" size="lg">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-modules" className="text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">{h.title}</h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
        </div>
        <div className="shrink-0 lg:pb-2"><LinkButton to={path('features')} variant="outline" arrow>{c.ui.nav.allFeatures}</LinkButton></div>
      </div>
      <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
        {h.groups.map(g => {
          const L = layout[g.id] ?? layout.white;
          const t = toneCls[L.tone];
          return (
            <div key={g.id} className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${t.box} ${L.span}`}>
              {L.tone === 'brand' && <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-32 opacity-80" />}
              <div className="relative flex h-full flex-col">
                <h3 id={`mg-${g.id}`} className={`text-[24px] font-bold tracking-[-0.025em] sm:text-[28px] ${t.title}`}>{g.title}</h3>
                <p className={`mt-2 max-w-xl text-[15.5px] leading-relaxed ${t.text}`}>{g.text}</p>
                {g.id === 'time' && <FlowStrip labels={g.keys.slice(0, 4).map(k => item(k).title)} />}
                <ul className={`mt-6 grid gap-1 ${L.cols}`}>
                  {g.keys.map(k => { const m = item(k); return (
                    <li key={k}>
                      <Link to={path(`solution:${k}`)} className={`group -mx-2 flex h-full items-start gap-3 rounded-2xl p-2.5 transition-colors ${t.item}`}>
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.icon}`} aria-hidden="true"><SolutionIcon k={k} className="h-5 w-5" /></span>
                        <span className="min-w-0">
                          <span className={`flex items-center gap-1 text-[15.5px] font-semibold ${t.itemTitle}`}>{m.title}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
                          {m.text && <span className={`mt-0.5 block text-[14px] leading-relaxed ${t.itemText}`}>{m.text}</span>}
                        </span>
                      </Link>
                    </li>
                  ); })}
                </ul>
                {g.id === 'time' && <div className="mt-auto hidden lg:block"><TimesheetViz /></div>}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ── Why: the one dark navy band ──────────────────────────────────────────────── */
export function WhyBand() {
  const h = useLocale().c.pages.home.why;
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28 lg:py-32" aria-labelledby="h-why">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.22),transparent)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-28 sm:h-40" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow light>{h.eyebrow}</Eyebrow>
            <h2 id="h-why" className="text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">{h.title}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{h.lead}</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
            {h.items.map((it, i) => (
              <li key={it.title} className="bg-navy/95 p-7 sm:p-8">
                <span className="text-[13px] font-semibold tabular-nums text-accent-300" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-white">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ── Knowledge centre: larger visual cards ────────────────────────────────────── */
const kTones = ['bg-tint text-brand-700', 'bg-mint text-accent-700', 'bg-[#EEF4FB] text-brand-800'];
export function KnowledgeCards() {
  const { c, locale, path } = useLocale();
  const h = c.pages.home.knowledge;
  const links = knowledgeLinks(locale);
  const hub = links.find(k => k.key === 'hub');
  const rest = links.filter(k => k.key !== 'hub');
  if (!links.length) return null;
  return (
    <Section labelledBy="h-knowledge" size="lg">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <h2 id="h-knowledge" className="text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">{h.title}</h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-muted">{h.lead}</p>
        </div>
        {hub && <div className="shrink-0 lg:pb-2"><LinkButton to={path(hub.id)} arrow>{h.cta}</LinkButton></div>}
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {hub && (
          <li className="col-span-2 lg:row-span-2">
            <Link to={path(hub.id)} className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-700 p-7 text-white sm:p-9">
              <BrandWaves tone="dark" className="absolute inset-x-0 top-0 h-40 rotate-180 opacity-90" />
              <span className="absolute right-8 top-10 hidden w-[44%] space-y-3 sm:block" aria-hidden="true">
                {[100, 88, 76].map((w, i) => (
                  <span key={w} style={{ width: `${w}%`, marginLeft: `${i * 8}%` }} className="block rounded-xl bg-white/10 p-3.5 ring-1 ring-inset ring-white/20">
                    <span className="block h-2 w-2/3 rounded-full bg-white/60" /><span className="mt-2 block h-1.5 w-full rounded-full bg-white/25" /><span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-white/25" />
                  </span>
                ))}
              </span>
              <span className="absolute left-7 top-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-inset ring-white/25" aria-hidden="true"><hub.Icon className="h-8 w-8" /></span>
              <span className="relative text-[26px] font-bold leading-tight tracking-[-0.025em] sm:text-[32px]">{hub.label}</span>
              <span className="relative mt-2 max-w-md text-[15.5px] leading-relaxed text-white/85">{hub.desc}</span>
              <span className="relative mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold">{h.cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          </li>
        )}
        {rest.map(({ key, id, label, desc, Icon }, i) => (
          <li key={key}>
            <Link to={path(id)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <span className={`relative flex h-20 items-end overflow-hidden px-4 pb-3 sm:h-24 sm:px-5 sm:pb-4 ${kTones[i % kTones.length]}`} aria-hidden="true">
                <BrandWaves className="absolute inset-x-0 bottom-0 h-14" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-card"><Icon className="h-6 w-6" /></span>
              </span>
              <span className="flex flex-1 flex-col p-4 sm:p-5">
                <span className="flex items-center gap-1.5 text-[15.5px] font-semibold text-ink group-hover:text-brand-700 sm:text-[17px]">{label}<ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" /></span>
                <span className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted sm:text-[14.5px]">{desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ── Promo band (code-built phone, no screenshot) ─────────────────────────────── */
export function PromoBand() {
  const { path, c } = useLocale();
  const h = c.pages.home.promo;
  return (
    <section className="bg-white pb-20 sm:pb-28" aria-labelledby="h-promo">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-accent-200 bg-mint">
          <BrandWaves className="absolute inset-x-0 bottom-0 h-32" />
          <div className="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:p-14">
            <div>
              <Eyebrow>{h.eyebrow}</Eyebrow>
              <h2 id="h-promo" className="text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{h.title}</h2>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted">{h.text}</p>
              <ul className="mt-6 grid gap-2.5">
                {h.conditions.map(x => <li key={x} className="flex items-start gap-2.5 text-[15.5px] text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" strokeWidth={2.5} aria-hidden="true" />{x}</li>)}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LinkButton to={`${path('consultation')}?promo=free-1-year`} size="lg" event="click_promo" arrow>{h.cta}</LinkButton>
                <span className="text-[13.5px] text-ink-muted">{h.note}</span>
              </div>
            </div>
            <div className="hidden justify-center lg:flex"><div className="rotate-[4deg] text-[16px]" aria-hidden="true"><CheckinScreen /></div></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Founder: large editorial quote ───────────────────────────────────────────── */
export function FounderEditorial() {
  const { c, locale } = useLocale();
  const h = c.pages.home.founder;
  const fd = site.founder;
  const awards = c.pages.about.awards;
  return (
    <section className="relative overflow-hidden bg-canvas py-20 sm:py-28 lg:py-32" aria-labelledby="h-founder">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {fd.photo && (
            <div className="relative mx-auto w-full max-w-[440px]">
              <div className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-[linear-gradient(140deg,#C8E2F5,#C7EFE6)]" aria-hidden="true" />
              <img src={fd.photo} srcSet={`${fd.photo.replace('-800.webp', '-400.webp')} 400w, ${fd.photo} 800w`} sizes="(min-width: 1024px) 440px, 90vw" width={800} height={800} alt={fd.name} loading="lazy"
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift" />
              <BrandSwoosh className="absolute -bottom-8 -right-6 w-40" />
            </div>
          )}
          <figure>
            <Eyebrow>{h.eyebrow}</Eyebrow>
            <h2 id="h-founder" className="sr-only">{h.eyebrow}</h2>
            <span className="block select-none text-[96px] font-bold leading-[0.6] text-brand-600 sm:text-[128px]" aria-hidden="true">“</span>
            <blockquote className="mt-2 text-[22px] font-medium leading-[1.45] tracking-[-0.02em] text-ink sm:text-[26px] lg:text-[28px]">{fd.quote[locale]}</blockquote>
            <figcaption className="mt-9 flex items-center gap-4">
              <span className="h-px w-12 bg-accent-500" aria-hidden="true" />
              <span><span className="block text-[17px] font-semibold text-ink">{fd.name}</span><span className="block text-[14.5px] text-ink-muted">{fd.title[locale]}</span></span>
            </figcaption>
          </figure>
        </div>
        {awards.length > 0 && (
          <div className="mt-20 border-t border-line pt-10">
            <h3 className="text-center text-eyebrow font-semibold uppercase text-ink-soft">{h.awardsTitle}</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {awards.map(a => <li key={a} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-5 shadow-card"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint text-accent-700" aria-hidden="true"><Award className="h-[18px] w-[18px]" /></span><span className="text-[15px] font-semibold leading-snug text-ink">{a}</span></li>)}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ── Mobile app: three screens built after the real app layout ───────────────── */
export function MobileAppBand() {
  const { locale, path } = useLocale();
  const vi = locale === 'vi';
  return (
    <section aria-labelledby="h-app" className="relative overflow-hidden bg-[linear-gradient(180deg,#E8F5FC_0%,#FFFFFF_100%)] py-20 lg:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>{vi ? 'Ứng dụng di động' : 'Mobile app'}</Eyebrow>
          <h2 id="h-app" className="text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">{vi ? 'Nhân viên tự phục vụ, quản lý nắm số liệu ngay trên điện thoại' : 'Self-service for employees, live numbers for managers – on the phone'}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">{vi ? 'Chấm công GPS kèm ảnh theo đúng ca đang áp dụng, bảng công cá nhân tô màu từng ngày đủ công, đi trễ hay quên chấm, báo cáo độ tuổi và giới tính cho ban lãnh đạo.' : 'GPS check-in with a photo against the active shift, a colour-coded personal timesheet, and age and gender reports for leadership.'}</p>
        </div>
        <AppScreensTrio className="mt-14 text-[15px] sm:text-[16px] lg:text-[19px]" />
        <p className="mt-10 text-center"><LinkButton to={path('solution:mobile')} variant="outline" arrow>{vi ? 'Xem ứng dụng di động' : 'See the mobile app'}</LinkButton></p>
        <p className="mt-3 text-center text-[13px] text-ink-soft">{vi ? 'Minh hoạ theo giao diện ứng dụng HROnline, dữ liệu mẫu.' : 'Illustration based on the HROnline app interface, sample data.'}</p>
      </Container>
    </section>
  );
}
