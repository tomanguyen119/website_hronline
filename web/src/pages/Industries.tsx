import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BedDouble, BookOpen, Building, Building2, Bus, Check, Code2, Factory, Gavel, Globe2, GraduationCap, Handshake,
  Headset, Info, Landmark, Network, Pill, Shirt, ShieldCheck, Sprout, Stethoscope, Store, UtensilsCrossed, Warehouse,
  HardHat, type LucideIcon,
} from 'lucide-react';
import { industryKeys, storyKeys, type CategoryKey, type IndustryKey, type Locale, type PageDef, type SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container, Eyebrow, FaqList, LinkButton, Section } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { StoryCard } from '../components/cards';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { BandHead, NumberedList, bandTitle } from '../components/product/bands';
import { BrandWaves } from '../components/brand/Wave';
import { SolutionIcon } from '../components/icons';
import { ModuleScene } from '../components/moduleScenes';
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

      <section className="bg-tint py-16 sm:py-24" aria-labelledby="h-ind-list">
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
                  <Link to={path(`industry:${k}`)} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-brand-300">
                    <span className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><IndustryIcon k={k} /></span>
                      {g && <span className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-semibold text-accent-800">{l.group[g]}</span>}
                    </span>
                    <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">{s.name}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700">{l.view}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <Section labelledBy="h-ind-inside" size="lg">
        <BandHead id="h-ind-inside" eyebrow={p.eyebrow} title={l.insideTitle} lead={l.insideLead} />
        <NumberedList items={l.inside.map(([title, text]) => ({ title, text }))} />
        <p className="mt-14 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
      </Section>
      <CtaBand />
    </>
  );
}

function relatedLink(id: string, c: ReturnType<typeof useLocale>['c']): string | undefined {
  const [kind, key] = id.split(':') as [string, string];
  if (kind === 'article') return c.articles[key]?.title;
  if (kind === 'category') return c.pages.insights.categories[key as CategoryKey]?.name;
  if (kind === 'solution') return c.solutions[key as SolutionKey]?.name;
  return undefined;
}

/** Last cell of a gap-px grid spans the leftover columns so no empty tinted cell shows. */
function spanLast(n: number) {
  const sm = n % 2 === 1 ? 'sm:col-span-2' : '';
  const lg = n % 3 === 1 ? 'lg:col-span-3' : n % 3 === 2 ? 'lg:col-span-2' : sm ? 'lg:col-span-1' : '';
  return `${sm} ${lg}`;
}

export function Industry({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const l = L[locale];
  const key = page.param as IndustryKey;
  const s = c.industries[key];
  const stories = storyKeys.filter(k => c.stories[k]?.industryKey === key);
  const caps = processes.filter(p => s.capabilities?.[p]?.length);
  const related = (s.related ?? []).map(id => ({ id, label: relatedLink(id, c) })).filter((x): x is { id: string; label: string } => !!x.label);
  const sceneKey: SolutionKey = s.modules[0] ?? 'core-hr';
  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<IndustryIcon k={key} className="h-3.5 w-3.5" />}>{c.pages.industriesHub.eyebrow}<span className="mx-1.5 text-ink-soft" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={<ModuleScene k={sceneKey} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?industry=${key}`} event="click_demo" size="lg" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={`${path('quote')}?industry=${key}`} variant="outline" size="lg" event="click_quote">{t.quote}</LinkButton>
        </div>
      </ProductHero>

      <Section labelledBy="h-profile" size="lg">
        <BandHead id="h-profile" eyebrow={s.name} title={l.profile} lead={s.short} />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {s.workforce.map((w, i) => (
            <div key={w.label} className={`bg-white p-6 sm:p-7 ${i === s.workforce.length - 1 ? spanLast(s.workforce.length) : ''}`}>
              <dt className="text-eyebrow font-semibold uppercase text-accent-700">{w.label}</dt>
              <dd className="mt-3 text-[16px] leading-relaxed text-ink">{w.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="tint" labelledBy="h-pains" size="lg" id="pains">
        <BandHead id="h-pains" eyebrow={l.situation} title={l.pains} lead={l.painsLead} />
        <ol className="mt-12 space-y-4 lg:mt-16">
          {s.pains.map((p, i) => (
            <li key={p.title} className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-6 sm:p-8">
                <span className="text-[28px] font-bold leading-none tracking-[-0.03em] text-brand-700" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink">{p.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-ink-muted">{p.text}</p>
              </div>
              <div className="border-t border-line bg-mint p-6 sm:p-8 lg:border-l lg:border-t-0">
                <p className="flex items-center gap-2 text-eyebrow font-semibold uppercase text-accent-800"><Check className="h-4 w-4" aria-hidden="true" />{l.handled}</p>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-ink">{p.answer}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="h-legal" size="lg" id="legal">
        <BandHead id="h-legal" eyebrow={s.name} title={l.legal} lead={l.legalLead} />
        <ul className="mt-12 border-t-2 border-ink/80 lg:mt-16">
          {s.legal.map(g => (
            <li key={g.topic} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)_minmax(0,1fr)] md:gap-8">
              <h3 className="text-[17px] font-semibold text-ink">{g.topic}</h3>
              <p className="text-[15.5px] leading-[1.65] text-ink-muted">{g.rule}</p>
              <p className="flex items-start gap-1.5 text-[13.5px] font-semibold leading-snug text-brand-800"><Gavel className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{g.cite}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{l.legalNote}</p>
      </Section>

      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-workflow" id="workflow">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
        <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-[120px] lg:self-start">
              <Eyebrow light>{s.name}</Eyebrow>
              <h2 id="h-workflow" className={`${bandTitle} text-white`}>{l.workflow}</h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/80">{l.workflowLead}</p>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10">
              {s.workflow.map((w, i) => (
                <li key={w.when + i} className="grid gap-2 bg-navy/95 p-6 sm:grid-cols-[150px_1fr] sm:gap-6 sm:p-7">
                  <p className="text-[14px] font-semibold text-accent-300">{w.when}</p>
                  <p className="text-[15.5px] leading-[1.6] text-white/90">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <Section labelledBy="h-caps" size="lg" id="capabilities">
        <BandHead id="h-caps" eyebrow={s.name} title={l.caps} lead={l.capsLead} />
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {caps.map((p, i) => (
            <div key={p} className="border-t-2 border-brand-600 pt-5">
              <h3 className="flex items-baseline gap-2 text-[17px] font-semibold text-ink"><span className="text-[13px] tabular-nums text-brand-700">{String(i + 1).padStart(2, '0')}</span>{l.process[p]}</h3>
              <ul className="mt-4 space-y-2.5">
                {s.capabilities[p]!.map(x => <li key={x} className="flex gap-2 text-[14.5px] leading-snug text-ink-muted"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint" labelledBy="h-metrics" size="lg" id="metrics">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow>{s.name}</Eyebrow>
            <h2 id="h-metrics" className={`${bandTitle} text-ink`}>{l.metrics}</h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-muted">{l.metricsLead}</p>
            <ul className="mt-10 border-t border-line">
              {s.metrics.map(m => <li key={m.name} className="border-b border-line py-5"><h3 className="text-[16.5px] font-semibold text-ink">{m.name}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{m.why}</p></li>)}
            </ul>
          </div>
          <div className="lg:pt-[52px]">
            <h3 className="text-eyebrow font-semibold uppercase text-accent-700">{l.modules}</h3>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line">
              {s.modules.map(k => (
                <li key={k}><Link to={path(`solution:${k}`)} className="group flex items-center gap-4 bg-white p-5 hover:bg-brand-50">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><SolutionIcon k={k} className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[16px] font-semibold text-ink group-hover:text-brand-700">{c.solutions[k].name}</span><span className="mt-0.5 block text-[14px] leading-snug text-ink-muted">{c.solutions[k].short}</span></span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {stories.length > 0 && (
        <Section labelledBy="h-stories" size="lg" id="stories">
          <BandHead id="h-stories" eyebrow={s.name} title={l.stories} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">{stories.slice(0, 3).map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
        </Section>
      )}

      <Section tone={stories.length ? 'tint' : 'white'} labelledBy="h-faq" size="lg" id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><Eyebrow>{s.name}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{l.faq}</h2></div>
          <FaqList faq={s.faq} />
        </div>
      </Section>

      <Section tone={stories.length ? 'white' : 'tint'} labelledBy="h-related" size="lg" id="related">
        <BandHead id="h-related" eyebrow={l.hub} title={l.related} lead={l.relatedLead} />
        <ul className="mt-12 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {related.map(r => (
            <li key={r.id}><Link to={path(r.id)} className="group flex h-full items-start gap-3 border-b border-line py-5">
              <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="flex-1 text-[15.5px] font-semibold leading-snug text-ink group-hover:text-brand-700">{r.label}</span>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            </Link></li>
          ))}
          <li><Link to={path('category:hr')} className="group flex h-full items-start gap-3 border-b border-line py-5 text-[15.5px] font-semibold text-brand-700">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span className="flex-1">{l.hub}</span><ArrowRight className="mt-0.5 h-4 w-4" aria-hidden="true" />
          </Link></li>
        </ul>
        <p className="mt-10 flex max-w-[80ch] items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
      </Section>
      <CtaBand />
    </>
  );
}
