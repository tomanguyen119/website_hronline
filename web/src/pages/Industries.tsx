import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BedDouble, BookOpen, Building, Building2, Bus, Code2, Factory, Globe2, GraduationCap, Handshake,
  Headset, Info, Landmark, Network, Pill, Shirt, ShieldCheck, Sprout, Stethoscope, Store, UtensilsCrossed, Warehouse,
  HardHat, type LucideIcon,
} from 'lucide-react';
import { industryKeys, storyKeys, type CategoryKey, type IndustryKey, type Locale, type PageDef, type SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { Container, Eyebrow, FaqList, LinkButton, Section } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { useCopy } from '../components/product/copy';
import { Kicker, ProductHero } from '../components/product/Hero';
import { BandHead, NumberedList, bandTitle } from '../components/product/bands';
import { accentCls } from '../components/industry/IndustryScene';
import { industryView } from '../components/industry/data';
import type { Comp } from '../components/shots/Stage';
import { Composition } from '../components/shots/Stage';
import { industryComp } from '../components/shots/heroComps';
import { MonthFlow, QuickFacts } from '../components/industry/bands';
import { AgentStrip, LegalMetrics, ModulesChecklist, StoryRow } from '../components/industry/compact';
import { IndustryCta, PainProof } from '../components/industry/PainProof';
import { MoreButton, tightPy, useMore } from '../components/industry/mobile';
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
    profile: 'Đặc điểm lực lượng lao động', pains: 'Nỗi đau thường gặp và cách HROnline xử lý', painsLead: 'Tình huống HR của ngành gặp mỗi tháng, kèm màn hình thật xử lý tình huống đó.',
    situation: 'Tình huống', handled: 'Xử lý trên HROnline',
    legal: 'Điểm pháp lý cần nắm', legalLead: 'Các quy định ảnh hưởng trực tiếp đến nghiệp vụ nhân sự của ngành. Tham chiếu tại thời điểm 12/2026.',
    legalNote: 'Thông tin pháp lý mang tính tham khảo, cần đối chiếu văn bản gốc và văn bản sửa đổi mới nhất trước khi áp dụng.',
    caps: 'Checklist nghiệp vụ nhân sự toàn diện', capsLead: 'Những việc hệ thống nhân sự của ngành cần làm được, chia theo quy trình.',
    process: { recruit: 'Tuyển dụng', onboard: 'Tiếp nhận & hồ sơ', time: 'Chấm công & ca', payroll: 'Tính lương', insurance: 'BHXH & thuế TNCN', training: 'Đào tạo & chứng chỉ', performance: 'Đánh giá & KPI', offboard: 'Nghỉ việc' } as Record<IndustryProcess, string>,
    workflow: 'Chu trình HR một tháng điển hình', workflowLead: 'Trình tự công việc để chốt công, chốt lương và nộp bảo hiểm đúng hạn.',
    metrics: 'Chỉ số nhân sự nên theo dõi', metricsLead: 'Lấy trực tiếp từ dữ liệu chấm công, lương, hồ sơ trên hệ thống thay vì tổng hợp tay.',
    modules: 'Phân hệ HROnline liên quan', stories: 'Câu chuyện khách hàng', faq: 'Câu hỏi thường gặp',
    related: 'Kiến thức liên quan', relatedLead: 'Bài viết chuyên sâu trong trung tâm kiến thức nhân sự.', hub: 'Trung tâm kiến thức nhân sự',
    consult: 'Liên hệ tư vấn', demo: 'Đăng ký demo', flow: 'Luồng dữ liệu qua các phân hệ', cycle: 'Lịch việc trong tháng',
    workflowLead2: 'Dữ liệu đi một chiều từ ca đến bảo hiểm: không nhập lại, không đối chiếu giữa nhiều file. Bấm từng bước để xem phân hệ.',
    modulesLead: 'Các phân hệ ngành này dùng hằng tháng. Mục cần thiết bị hoặc tài khoản bên ngoài được ghi rõ là cần cấu hình.',
    agents: 'AI Agent hỗ trợ HR của ngành', agentsLead: 'Agent đọc dữ liệu trong phạm vi được phép, kiểm tra và soạn đề xuất; người phụ trách xem và quyết định.',
    resources: 'Công cụ và tài liệu cho HR', problem: 'Vấn đề',
    modsTitle: 'Phân hệ và checklist nghiệp vụ của ngành', modsLead: 'Các phân hệ ngành này dùng hằng tháng (mục cần thiết bị hoặc tài khoản bên ngoài được ghi rõ là cần cấu hình) và những việc hệ thống phải làm được, chia theo quy trình.',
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
    profile: 'Workforce profile', pains: 'Common pain points, and how HROnline handles them', painsLead: 'Situations HR teams in this industry face every month, with the real screen that handles each one.',
    situation: 'Situation', handled: 'On HROnline',
    legal: 'Legal points to know', legalLead: 'Rules that directly shape HR work in this industry. Referenced as of 12/2026.',
    legalNote: 'Legal information is for reference only; check the original text and the latest amendments before applying it.',
    caps: 'Comprehensive HR capability checklist', capsLead: 'What the HR system for this industry needs to handle, grouped by process.',
    process: { recruit: 'Recruitment', onboard: 'Onboarding & records', time: 'Time & shifts', payroll: 'Payroll', insurance: 'Social insurance & PIT', training: 'Training & certificates', performance: 'Performance & KPIs', offboard: 'Offboarding' } as Record<IndustryProcess, string>,
    workflow: 'A typical monthly HR cycle', workflowLead: 'The sequence that closes timesheets, payroll and insurance on time.',
    metrics: 'HR metrics to track', metricsLead: 'Taken straight from time, payroll and employee data in the system instead of manual spreadsheets.',
    modules: 'Related HROnline modules', stories: 'Customer stories', faq: 'Frequently asked questions',
    related: 'Related knowledge', relatedLead: 'In-depth articles from the HR knowledge centre.', hub: 'HR knowledge centre',
    consult: 'Talk to an advisor', demo: 'Book a demo', flow: 'How data flows across modules', cycle: 'The month, day by day',
    workflowLead2: 'Data moves one way from shifts to insurance: no re-keying, no reconciling several files. Open each step to see the module.',
    modulesLead: 'The modules this industry uses every month. Items that need a device or an outside account are marked as needing setup.',
    agents: 'AI agents for this industry’s HR work', agentsLead: 'Agents read data within their permitted scope, check it and draft proposals; the person in charge reviews and decides.',
    resources: 'Tools and resources for HR', problem: 'Problem',
    modsTitle: 'Modules and the HR checklist for this industry', modsLead: 'The modules this industry uses every month (items that need a device or an outside account are marked as needing setup) and what the system has to handle, grouped by process.',
  },
} satisfies Record<Locale, unknown>;


function IndustryIcon({ k, className = 'h-5 w-5' }: { k: IndustryKey; className?: string }) {
  const Icon = industryIcons[k];
  return <Icon className={className} aria-hidden="true" />;
}

/** Hub hero: three real screens industries live in (rosters, the monthly timesheet, the payroll report). */
const hubComp: Comp = { kind: 'stack', shots: ['shifts/schedule/01-xep-lich-tuan', 'attendance/summary/01-bang-tong-hop', 'payroll/reports/01-tong-quan'],
  zooms: [{ x: 0.035, y: 0.045, w: 0.8, h: 0.8 }, { x: 0.035, y: 0.045, w: 0.8, h: 0.8 }, { x: 0.2, y: 0.045, w: 0.8, h: 0.74 }],
  callout: { icon: 'check', text: { vi: 'Ca, công, lương trên một nền tảng', en: 'Shifts, time and pay on one platform' } } };

const hubL = {
  vi: { missing: 'Không thấy đúng ngành của bạn?', missingText: 'HROnline cấu hình theo quy chế lương, ca làm và quy trình duyệt của từng doanh nghiệp. Kể cho chuyên viên cách bạn đang vận hành.' },
  en: { missing: 'Don’t see your industry?', missingText: 'HROnline is configured to each company’s pay rules, shifts and approval flow. Tell an advisor how you work today.' },
};

export function IndustriesIndex({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const t = useCopy();
  const l = L[locale];
  const h = hubL[locale];
  const p = c.pages.industriesHub;
  const [group, setGroup] = useState<IndustryGroup | 'all'>('all');
  const groupOf = (k: IndustryKey): IndustryGroup | undefined => c.industries[k].group;
  const shown = industryKeys.filter(k => group === 'all' || groupOf(k) === group);
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker icon={<Building2 className="h-3.5 w-3.5" aria-hidden="true" />}>{p.eyebrow} · {industryKeys.length} {t.industriesCount}</Kicker>} title={p.title} lead={p.lead} aside={<Composition comp={hubComp} priority />}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={path('demo')} event="click_demo" size="lg" arrow>{l.demo}</LinkButton>
          <LinkButton to={path('consultation')} variant="outline" size="lg" event="click_consultation">{l.consult}</LinkButton>
        </div>
      </ProductHero>

      <section className="bg-tint py-16 sm:py-24" aria-labelledby="h-ind-list">
        <Container>
          <h2 id="h-ind-list" className="sr-only">{l.list}</h2>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label={l.filter} className="flex flex-wrap gap-2">
              {(['all', ...groups] as const).map(g => (
                <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}
                  className={`min-h-[44px] rounded-full border px-4 text-[14px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${group === g ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white text-ink hover:border-brand hover:text-brand-700'}`}>
                  {g === 'all' ? l.all : l.group[g]}
                </button>
              ))}
            </div>
            <p className="shrink-0 whitespace-nowrap text-[14px] text-ink-muted" aria-live="polite">{l.showing} {shown.length} {l.of} {industryKeys.length} {l.industries}</p>
          </div>
          {groups.filter(g => group === 'all' || group === g).map(g => {
            const ks = industryKeys.filter(k => groupOf(k) === g);
            if (!ks.length) return null;
            return (
              <div key={g} className="mt-12 first-of-type:mt-10">
                <h3 className="flex items-center gap-3 text-eyebrow font-semibold uppercase text-accent-700">{l.group[g]}<span className="h-px flex-1 bg-line" aria-hidden="true" /><span className="tabular-nums text-ink-muted">{ks.length}</span></h3>
                <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${ks.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
                  {ks.map(k => {
                    const s = c.industries[k];
                    const a = accentCls[industryView[k].accent];
                    return (
                      <li key={k}>
                        <Link to={path(`industry:${k}`)} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
                          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${a.soft}`}><IndustryIcon k={k} /></span>
                          <span className="flex min-w-0 flex-1 flex-col self-stretch">
                            <span className="text-[17.5px] font-semibold leading-snug tracking-[-0.015em] text-ink group-hover:text-brand-700">{s.name}</span>
                            <span className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>
                            <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700">{l.view}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
          <div className="mt-12 flex flex-col gap-6 rounded-3xl bg-navy p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[24px] font-bold leading-snug tracking-[-0.02em]">{h.missing}</p>
              <p className="mt-2 text-[15.5px] leading-relaxed text-white/80">{h.missingText}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <LinkButton to={path('consultation')} event="click_consultation" size="lg" arrow variant="light">{l.consult}</LinkButton>
              <LinkButton to={path('demo')} event="click_demo" size="lg" variant="white">{l.demo}</LinkButton>
            </div>
          </div>
        </Container>
      </section>

      <Section labelledBy="h-ind-inside">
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

/**
 * Page rhythm per industry (v6): the same building blocks in a different order, so the 21 pages read as written for
 * their industry rather than one template. Compliance-heavy industries put the legal points right after the pains,
 * shift-heavy ones the monthly cycle, knowledge businesses the modules and checklist.
 */
type Rhythm = 'ops' | 'compliance' | 'people';
const rhythm: Record<IndustryKey, Rhythm> = {
  fdi: 'compliance', construction: 'compliance', security: 'compliance', pharma: 'compliance', healthcare: 'compliance', garment: 'compliance', soe: 'compliance', finance: 'compliance',
  manufacturing: 'ops', retail: 'ops', fnb: 'ops', logistics: 'ops', hospitality: 'ops', bpo: 'ops', transport: 'ops', agriculture: 'ops', services: 'ops',
  technology: 'people', education: 'people', 'real-estate': 'people', 'multi-branch': 'people',
};

export function Industry({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const l = L[locale];
  const key = page.param as IndustryKey;
  const s = c.industries[key];
  const r = rhythm[key];
  const stories = storyKeys.filter(k => c.stories[k]?.industryKey === key && c.stories[k]?.kind === 'case').slice(0, 3);
  const caps = processes.filter(p => s.capabilities?.[p]?.length).map(p => ({ p, items: s.capabilities[p]! }));
  const related = (s.related ?? []).map(id => ({ id, label: relatedLink(id, c) })).filter((x): x is { id: string; label: string } => !!x.label);
  const more = useMore(related.length, 3);

  const flow = <MonthFlow key="flow" k={key} name={s.name} title={l.workflow} lead={l.workflowLead2} flowLabel={l.flow} cycleLabel={l.cycle} workflow={s.workflow} />;
  const mods = (tone: 'white' | 'tint') => <ModulesChecklist key="mods" k={key} name={s.name} title={l.modsTitle} lead={l.modsLead} modulesLabel={l.modules} checklistLabel={l.caps} modules={s.modules} caps={caps} processLabel={l.process} tone={tone} />;
  const agents = (tone: 'white' | 'tint') => <AgentStrip key="agents" k={key} name={s.name} title={l.agents} lead={l.agentsLead} tone={tone} />;
  const legal = (tone: 'white' | 'tint') => <LegalMetrics key="legal" name={s.name} legal={s.legal} metrics={s.metrics} t={l} tone={tone} />;
  const ctaB = (padTop: boolean) => <IndustryCta key="ctab" k={key} variant="b" placement={`industry-${key}-mid`} padTop={padTop} />;
  // Middle of the page, by rhythm; tones alternate so no two tinted bands touch and the CTA card never sits flush.
  const middle = r === 'compliance'
    ? [legal('tint'), flow, mods('tint'), agents('white'), ctaB(false)]
    : r === 'people'
      ? [mods('tint'), agents('white'), flow, legal('white'), ctaB(false)]
      : [flow, mods('tint'), agents('white'), ctaB(false), legal('tint')];
  const lastTint = r === 'ops';
  const storyTone = lastTint ? 'white' : 'tint';
  const faqTone = (stories.length ? !lastTint : lastTint) ? 'white' : 'tint';

  return (
    <>
      <ProductHero trail={trailFor(page, locale)}
        kicker={<Kicker icon={<IndustryIcon k={key} className="h-3.5 w-3.5" />}>{c.pages.industriesHub.eyebrow}<span className="mx-1.5 text-ink-soft" aria-hidden="true">/</span>{s.name}</Kicker>}
        title={s.heroTitle} lead={s.heroLead}
        aside={<Composition comp={industryComp(key)} priority />}
        below={<QuickFacts items={s.workforce} title={l.profile} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?industry=${key}`} event="click_demo" size="lg" arrow>{l.demo}</LinkButton>
          <LinkButton to={`${path('consultation')}?industry=${key}`} variant="outline" size="lg" event="click_consultation">{l.consult}</LinkButton>
        </div>
      </ProductHero>

      <section className="bg-white py-16 max-sm:py-12 sm:py-24" aria-labelledby="h-pains" id="pains">
        <Container>
          <BandHead id="h-pains" eyebrow={s.name} title={l.pains} lead={l.painsLead} />
          <PainProof k={key} pains={s.pains} mirror={r === 'ops'} />
        </Container>
      </section>
      <IndustryCta k={key} variant="a" placement={`industry-${key}-pains`} />

      {middle}

      <StoryRow keys={stories} name={s.name} title={l.stories} tone={storyTone} />

      <Section tone={faqTone} labelledBy="h-faq" id="faq" className={tightPy}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><Eyebrow>{s.name}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{l.faq}</h2>
            <p className="mt-6 flex max-w-md items-start gap-2 text-[13.5px] leading-relaxed text-ink-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{c.ui.industry.note}</p>
            <h3 id="h-related" className="mt-10 text-eyebrow font-semibold uppercase text-accent-700">{l.related}</h3>
            <ul id={more.id} className="mt-3 border-t border-line" aria-labelledby="h-related">
              {related.map((x, i) => (
                <li key={x.id} className={more.hide(i)}><Link to={path(x.id)} className="group flex items-start gap-3 border-b border-line py-3.5">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span className="flex-1 text-[15px] font-semibold leading-snug text-ink group-hover:text-brand-700">{x.label}</span>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                </Link></li>
              ))}
              <li><Link to={path('category:hr')} className="flex items-start gap-3 border-b border-line py-3.5 text-[15px] font-semibold text-brand-700">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span className="flex-1">{l.hub}</span><ArrowRight className="mt-0.5 h-4 w-4" aria-hidden="true" />
              </Link></li>
            </ul>
            <MoreButton m={more} />
          </div>
          <FaqList faq={s.faq} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
