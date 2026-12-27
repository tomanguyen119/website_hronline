import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BedDouble, BookOpen, Building, Building2, Bus, Check, Code2, Factory, Gavel, Globe2, GraduationCap, Handshake,
  Headset, Info, Landmark, Network, Pill, Shirt, ShieldCheck, Sprout, Stethoscope, Store, TriangleAlert, UtensilsCrossed, Warehouse,
  HardHat, type LucideIcon,
} from 'lucide-react';
import { industryKeys, storyKeys, type CategoryKey, type IndustryKey, type Locale, type PageDef, type SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container, FaqList, LinkButton } from '../components/ui';
import { useLightbox } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';
import { StoryCard } from '../components/cards';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { ProductShot, ShotProvenance } from '../components/product/ProductShot';
import { ChipNav, type NavItem } from '../components/product/InPageNav';
import { Heading } from '../components/product/blocks';
import { ModuleCard } from '../components/product/ModuleCard';
import type { IndustryGroup, IndustryProcess } from '../content/types';

export const industryIcons: Record<IndustryKey, LucideIcon> = {
  fdi: Globe2, manufacturing: Factory, construction: HardHat, 'real-estate': Building, retail: Store, fnb: UtensilsCrossed, technology: Code2,
  education: GraduationCap, agriculture: Sprout, healthcare: Stethoscope, services: Handshake, logistics: Warehouse, hospitality: BedDouble,
  'multi-branch': Network, garment: Shirt, finance: Landmark, bpo: Headset, security: ShieldCheck, pharma: Pill, transport: Bus, soe: Building2,
};

const groups: IndustryGroup[] = ['production', 'commerce', 'services', 'knowledge', 'enterprise'];
const processes: IndustryProcess[] = ['recruit', 'onboard', 'time', 'payroll', 'insurance', 'training', 'performance', 'offboard'];

/** Page-local labels (both languages) so shared ui.ts stays untouched. */
const L = {
  vi: {
    all: 'Tất cả', filter: 'Lọc theo nhóm ngành', showing: 'Đang hiển thị', of: 'trên', industries: 'ngành', view: 'Xem nghiệp vụ ngành', list: 'Danh sách giải pháp ngành',
    group: { production: 'Sản xuất & công trường', commerce: 'Bán lẻ, F&B & phân phối', services: 'Dịch vụ & vận hành 24/7', knowledge: 'Tri thức & tài chính', enterprise: 'Mô hình doanh nghiệp' } as Record<IndustryGroup, string>,
    insideTitle: 'Mỗi trang ngành trả lời những câu hỏi HR thật sự gặp', insideLead: 'Không phải danh sách tính năng chung. Mỗi ngành được viết từ nghiệp vụ nhân sự hằng tháng của chính ngành đó.',
    inside: [
      ['Đặc điểm lực lượng lao động', 'Cơ cấu nhân sự, kiểu ca, cấu trúc lương và mức biến động.'],
      ['Nỗi đau có thật', 'Tình huống cụ thể ở cuối tháng, cuối năm, khi thanh tra.'],
      ['Điểm pháp lý của ngành', 'Điều luật, nghị định liên quan, trích dẫn số điều.'],
      ['Checklist nghiệp vụ', 'Từ tuyển dụng đến nghỉ việc, chia theo quy trình.'],
      ['Chu trình HR hằng tháng', 'Việc gì làm vào ngày nào để chốt công, chốt lương đúng hạn.'],
      ['Chỉ số cần theo dõi', 'Những con số ban điều hành nên hỏi HR mỗi tháng.'],
    ],
    profile: 'Đặc điểm lực lượng lao động', pains: 'Nỗi đau thường gặp', painsLead: 'Tình huống cụ thể HR của ngành này gặp, và cách xử lý bằng các phân hệ HROnline.',
    situation: 'Tình huống', handled: 'Xử lý trên HROnline',
    legal: 'Điểm pháp lý cần nắm', legalLead: 'Các quy định ảnh hưởng trực tiếp đến nghiệp vụ nhân sự của ngành. Tham chiếu tại thời điểm 12/2026.',
    legalNote: 'Thông tin pháp lý mang tính tham khảo, cần đối chiếu văn bản gốc và văn bản sửa đổi mới nhất trước khi áp dụng.',
    caps: 'Checklist nghiệp vụ nhân sự toàn diện', capsLead: 'Những việc hệ thống nhân sự của ngành cần làm được, chia theo quy trình.',
    process: { recruit: 'Tuyển dụng', onboard: 'Tiếp nhận & hồ sơ', time: 'Chấm công & ca', payroll: 'Tính lương', insurance: 'BHXH & thuế TNCN', training: 'Đào tạo & chứng chỉ', performance: 'Đánh giá & KPI', offboard: 'Nghỉ việc' } as Record<IndustryProcess, string>,
    workflow: 'Chu trình HR một tháng điển hình', workflowLead: 'Trình tự công việc để chốt công, chốt lương và nộp bảo hiểm đúng hạn.',
    metrics: 'Chỉ số nhân sự nên theo dõi', metricsLead: 'Lấy trực tiếp từ dữ liệu chấm công, lương, hồ sơ trên hệ thống thay vì tổng hợp tay.',
    modules: 'Phân hệ HROnline liên quan', stories: 'Câu chuyện khách hàng', faq: 'Câu hỏi thường gặp',
    related: 'Kiến thức liên quan', relatedLead: 'Bài viết chuyên sâu trong trung tâm kiến thức nhân sự.', hub: 'Trung tâm kiến thức nhân sự',
  },
  en: {
    all: 'All', filter: 'Filter by industry group', showing: 'Showing', of: 'of', industries: 'industries', view: 'See the HR playbook', list: 'Industry solutions',
    group: { production: 'Manufacturing & sites', commerce: 'Retail, F&B & distribution', services: 'Services & 24/7 operations', knowledge: 'Knowledge & finance', enterprise: 'Business models' } as Record<IndustryGroup, string>,
    insideTitle: 'Each industry page answers the questions HR actually faces', insideLead: 'Not a generic feature list. Each page starts from that industry’s own monthly HR work.',
    inside: [
      ['Workforce profile', 'Headcount mix, shift patterns, pay structures and turnover.'],
      ['Real pain points', 'Concrete situations at month end, year end and during inspections.'],
      ['Legal points', 'The relevant code, decree and article numbers.'],
      ['Capability checklist', 'From hiring to exit, grouped by process.'],
      ['Monthly HR cycle', 'What happens on which day to close time and payroll on schedule.'],
      ['Metrics to track', 'The numbers management should ask HR for every month.'],
    ],
    profile: 'Workforce profile', pains: 'Common pain points', painsLead: 'Concrete situations HR teams in this industry face, and how HROnline modules handle them.',
    situation: 'Situation', handled: 'On HROnline',
    legal: 'Legal points to know', legalLead: 'Rules that directly shape HR work in this industry. Referenced as of 12/2026.',
    legalNote: 'Legal information is for reference only; check the original text and the latest amendments before applying it.',
    caps: 'Comprehensive HR capability checklist', capsLead: 'What the HR system for this industry needs to handle, grouped by process.',
    process: { recruit: 'Recruitment', onboard: 'Onboarding & records', time: 'Time & shifts', payroll: 'Payroll', insurance: 'Social insurance & PIT', training: 'Training & certificates', performance: 'Performance & KPIs', offboard: 'Offboarding' } as Record<IndustryProcess, string>,
    workflow: 'A typical monthly HR cycle', workflowLead: 'The sequence that closes timesheets, payroll and insurance on time.',
    metrics: 'HR metrics to track', metricsLead: 'Taken straight from time, payroll and employee data in the system instead of manual spreadsheets.',
    modules: 'Related HROnline modules', stories: 'Customer stories', faq: 'Frequently asked questions',
    related: 'Related knowledge', relatedLead: 'In-depth articles from the HR knowledge centre.', hub: 'HR knowledge centre',
  },
} satisfies Record<Locale, unknown>;

const card = 'rounded-2xl border border-slate-200 bg-white shadow-card';

function IndustryIcon({ k, className = 'h-5 w-5' }: { k: IndustryKey; className?: string }) {
  const Icon = industryIcons[k];
  return <Icon className={className} aria-hidden="true" />;
}

export function IndustriesIndex({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const l = L[locale];
  const p = c.pages.industriesHub;
  const [group, setGroup] = useState<IndustryGroup | 'all'>('all');
  const groupOf = (k: IndustryKey): IndustryGroup | undefined => c.industries[k].group;
  const shown = industryKeys.filter(k => group === 'all' || groupOf(k) === group);
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker icon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}>{p.eyebrow} · {industryKeys.length} {t.industriesCount}</Kicker>} title={p.title} lead={p.lead} wideAside={false}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('consultation')} variant="outline" size="lg" event="click_consultation">{t.talk}</LinkButton>
        </div>
      </ProductHero>

      <section className="bg-canvas py-14 sm:py-20" aria-labelledby="h-ind-list">
        <Container>
          <h2 id="h-ind-list" className="sr-only">{l.list}</h2>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label={l.filter} className="flex flex-wrap gap-2">
              {(['all', ...groups] as const).map(g => (
                <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}
                  className={`min-h-[40px] rounded-full border px-4 text-[14px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${group === g ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white text-ink hover:border-brand hover:text-brand-700'}`}>
                  {g === 'all' ? l.all : l.group[g]}
                </button>
              ))}
            </div>
            <p className="text-[14px] text-ink-muted" aria-live="polite">{l.showing} {shown.length} {l.of} {industryKeys.length} {l.industries}</p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map(k => {
              const s = c.industries[k];
              const g = groupOf(k);
              return (
                <li key={k}>
                  <Link to={path(`industry:${k}`)} className={`group flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float motion-reduce:transform-none ${card}`}>
                    <span className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100"><IndustryIcon k={k} /></span>
                      {g && <span className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-semibold text-accent-800">{l.group[g]}</span>}
                    </span>
                    <h3 className="mt-4 text-[18px] font-bold text-ink group-hover:text-brand-700">{s.name}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700">{l.view}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="h-ind-inside">
        <Container>
          <Heading id="h-ind-inside" title={l.insideTitle} lead={l.insideLead} />
          <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {l.inside.map(([title, text], i) => (
              <li key={title} className="border-t border-slate-200 pt-5">
                <span className="text-[13px] font-bold tabular-nums text-brand-700">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 text-[16.5px] font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

const band = 'scroll-mt-[124px] py-16 sm:py-24';

function relatedLink(id: string, c: ReturnType<typeof useLocale>['c']): string | undefined {
  const [kind, key] = id.split(':') as [string, string];
  if (kind === 'article') return c.articles[key]?.title;
  if (kind === 'category') return c.pages.insights.categories[key as CategoryKey]?.name;
  if (kind === 'solution') return c.solutions[key as SolutionKey]?.name;
  return undefined;
}

export function Industry({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const l = L[locale];
  const key = page.param as IndustryKey;
  const s = c.industries[key];
  const hero = useLightbox([s.shot]);
  const stories = storyKeys.filter(k => c.stories[k]?.industryKey === key);
  const caps = processes.filter(p => s.capabilities?.[p]?.length);
  const related = (s.related ?? []).map(id => ({ id, label: relatedLink(id, c) })).filter((x): x is { id: string; label: string } => !!x.label);
  const nav: NavItem[] = [
    { id: 'pains', label: l.pains },
    { id: 'legal', label: l.legal },
    { id: 'capabilities', label: l.caps.split(' ').slice(0, 2).join(' ') },
    { id: 'workflow', label: l.workflow.split(' ').slice(0, 3).join(' ') },
    { id: 'metrics', label: l.metrics.split(' ').slice(0, 2).join(' ') },
    ...(stories.length ? [{ id: 'stories', label: l.stories }] : []),
    { id: 'faq', label: l.faq },
    { id: 'related', label: l.related },
  ];
  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<IndustryIcon k={key} className="h-3.5 w-3.5" />}>{c.pages.industriesHub.eyebrow}<span className="mx-1.5 text-ink-soft" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={<><ProductShot id={s.shot} priority onOpen={() => hero.openAt(0)} /><ShotProvenance className="mt-4" />{hero.node}</>}
        below={
          <div className={`mt-12 p-5 sm:p-7 lg:mt-16 ${card}`}>
            <h2 className="text-[13px] font-bold uppercase tracking-[0.12em] text-brand-700">{l.profile}</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {s.workforce.map(w => (
                <div key={w.label} className="border-l-2 border-accent-400 pl-4">
                  <dt className="text-[14px] font-bold text-ink">{w.label}</dt>
                  <dd className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{w.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        }>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?industry=${key}`} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('quote')}?industry=${key}`} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
      </ProductHero>

      <ChipNav items={nav} always />

      <section id="pains" aria-labelledby="h-pains" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-pains" eyebrow={s.name} title={l.pains} lead={l.painsLead} />
          <ol className="grid gap-5 lg:grid-cols-2">
            {s.pains.map((p, i) => (
              <li key={p.title} className={`flex flex-col p-6 sm:p-7 ${card}`}>
                <p className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.1em] text-amber-800"><TriangleAlert className="h-4 w-4" aria-hidden="true" />{l.situation} {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-[18px] font-bold leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink-muted">{p.text}</p>
                <div className="mt-5 rounded-xl bg-surface p-4 sm:p-5">
                  <p className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.1em] text-accent-800"><Check className="h-4 w-4" aria-hidden="true" />{l.handled}</p>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink">{p.answer}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="legal" aria-labelledby="h-legal" className={`${band} bg-canvas`}>
        <Container>
          <Heading id="h-legal" eyebrow={s.name} title={l.legal} lead={l.legalLead} />
          <ul className={`divide-y divide-slate-200 ${card}`}>
            {s.legal.map(g => (
              <li key={g.topic} className="grid gap-2 p-5 sm:p-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
                <h3 className="text-[16px] font-bold text-ink">{g.topic}</h3>
                <p className="text-[15px] leading-[1.65] text-ink-muted">{g.rule}</p>
                <p className="flex items-start gap-1.5 text-[13.5px] font-semibold leading-snug text-brand-800"><Gavel className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{g.cite}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{l.legalNote}</p>
        </Container>
      </section>

      <section id="capabilities" aria-labelledby="h-caps" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-caps" title={l.caps} lead={l.capsLead} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {caps.map((p, i) => (
              <li key={p} className={`p-5 sm:p-6 ${card}`}>
                <h3 className="flex items-baseline gap-2 text-[16px] font-bold text-ink"><span className="text-[13px] tabular-nums text-brand-700">{String(i + 1).padStart(2, '0')}</span>{l.process[p]}</h3>
                <ul className="mt-3 space-y-2.5">
                  {s.capabilities[p]!.map(x => <li key={x} className="flex gap-2 text-[14.5px] leading-snug text-ink-muted"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{x}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="workflow" aria-labelledby="h-workflow" className={`${band} bg-canvas`}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-16">
            <div className="lg:sticky lg:top-[148px] lg:self-start"><Heading id="h-workflow" title={l.workflow} lead={l.workflowLead} /></div>
            <ol className="relative space-y-4 border-l-2 border-brand-100 pl-6 sm:pl-8">
              {s.workflow.map((w, i) => (
                <li key={w.when + i} className="relative">
                  <span className="absolute -left-[33px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand bg-white sm:-left-[41px]" aria-hidden="true" />
                  <div className={`p-5 ${card}`}>
                    <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-brand-700">{w.when}</p>
                    <p className="mt-1.5 text-[15px] leading-[1.65] text-ink">{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="metrics" aria-labelledby="h-metrics" className={`${band} bg-white`}>
        <Container>
          <Heading id="h-metrics" title={l.metrics} lead={l.metricsLead} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.metrics.map(m => (
              <li key={m.name} className={`p-5 sm:p-6 ${card}`}>
                <h3 className="text-[16px] font-bold text-ink">{m.name}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{m.why}</p>
              </li>
            ))}
          </ul>
          <h3 className="mb-5 mt-16 text-[13px] font-bold uppercase tracking-[0.12em] text-brand-700">{l.modules}</h3>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{s.modules.map(k => <li key={k}><ModuleCard k={k} dense /></li>)}</ul>
        </Container>
      </section>

      {stories.length > 0 && (
        <section id="stories" aria-labelledby="h-stories" className={`${band} bg-canvas`}>
          <Container>
            <Heading id="h-stories" title={l.stories} />
            <ul className="grid gap-5 md:grid-cols-3">{stories.slice(0, 3).map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
          </Container>
        </section>
      )}

      <section id="faq" aria-labelledby="h-faq" className={`${band} bg-white`}>
        <Container><div className="mx-auto max-w-3xl"><FaqList title={l.faq} faq={s.faq} id="h-faq" /></div></Container>
      </section>

      <section id="related" aria-labelledby="h-related" className={`${band} border-t border-slate-200 bg-canvas`}>
        <Container>
          <Heading id="h-related" title={l.related} lead={l.relatedLead} />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(r => (
              <li key={r.id}><Link to={path(r.id)} className={`group flex h-full items-start gap-3 p-4 hover:border-brand-300 ${card}`}>
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="flex-1 text-[15px] font-semibold leading-snug text-ink group-hover:text-brand-700">{r.label}</span>
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              </Link></li>
            ))}
            <li><Link to={path('category:hr')} className="flex h-full items-center gap-3 rounded-2xl border border-brand bg-brand p-4 text-[15px] font-semibold text-white hover:bg-brand-700">
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="flex-1">{l.hub}</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link></li>
          </ul>
          <p className="mt-10 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
