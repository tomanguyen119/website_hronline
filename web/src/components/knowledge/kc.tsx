import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BookOpen, Calculator, CalendarDays, FileText, GraduationCap, Scale, Languages } from 'lucide-react';
import type { ReactNode } from 'react';
import search from 'virtual:knowledge-search';
import type { PageDef, SolutionKey } from '../../i18n/routes';
import { pageById } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { trailFor } from '../../seo/head';
import { PageHero } from '../PageHero';
import { Callout, FaqList, Tag } from '../ui';
import { kcStrings } from '../../knowledge/strings';
import { kcPages, type KcStaticKind } from '../../knowledge/ui';
import type { DocBlock, Faq, Ref, Sheet, TemplateGroup } from '../../knowledge/types';
import { site } from '../../config/site';
import { ModulePromo } from '../content/ModulePromo';

export const useKc = () => { const l = useLocale(); return { ...l, t: kcStrings[l.locale] }; };
type ItemType = 'template' | 'law' | 'tool';
export const itemId = (type: ItemType, key: string) => `kc-${type}:${key}`;
/** Title/summary of any item (from the small generated index), so pages can link across types without loading their data. */
export function itemInfo(locale: 'vi' | 'en', type: ItemType, key: string) {
  return search[locale].find(s => s.type === type && s.key === key);
}

/** Hero with breadcrumbs for every knowledge-centre page. */
export function KcHero({ page, title, lead, children, meta, aside }: { page: PageDef; title: string; lead?: string; children?: ReactNode; meta?: ReactNode; aside?: ReactNode }) {
  const { locale, t } = useKc();
  return (
    <PageHero trail={trailFor(page, locale)} eyebrow={t.eyebrow} title={title} lead={lead} accent={0} aside={aside}>
      {meta && <div className="mt-6 flex flex-wrap gap-2">{meta}</div>}
      {children}
    </PageHero>
  );
}

const sections = [
  { id: 'kc-hub', icon: BookOpen }, { id: 'kc-templates', icon: FileText }, { id: 'kc-laws', icon: Scale },
  { id: 'kc-tools', icon: Calculator }, { id: 'kc-glossary', icon: Languages }, { id: 'kc-calendar', icon: CalendarDays },
  { id: 'quizzes', kind: 'kc-quizzes', icon: GraduationCap },
] as const;

/** Section switcher shown under the hero of every knowledge page. */
export function KcNav({ current }: { current: string }) {
  const { locale, path, t } = useKc();
  return (
    <nav aria-label={t.pillars} className="border-b border-line bg-white">
      <ul className="mx-auto flex w-full max-w-site gap-1 overflow-x-auto px-5 py-2 sm:px-8 xl:justify-between xl:gap-0 [scrollbar-width:thin]">
        {sections.map(s => {
          const { id, icon: I } = s;
          const on = current === id;
          return (
            <li key={id} className="shrink-0">
              <Link to={path(id)} aria-current={on ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-[14px] font-semibold xl:gap-1.5 xl:px-2 xl:text-[13px] transition-colors ${on ? 'bg-brand-50 text-brand-700' : 'text-ink-muted hover:bg-canvas hover:text-ink'}`}>
                <I className="h-4 w-4" aria-hidden="true" />{kcPages[locale][('kind' in s ? s.kind : id) as KcStaticKind].name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SectionTitle({ id, children, sub }: { id?: string; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-5">
      <h2 id={id} className="text-[22px] font-bold leading-tight text-ink sm:text-[26px]">{children}</h2>
      {sub && <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{sub}</p>}
    </div>
  );
}

/** Card for a template, law or tool in a list. */
export function ItemCard({ to, title, summary, tags, cta }: { to: string; title: string; summary: string; tags?: ReactNode; cta?: string }) {
  return (
    <Link to={to} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
      {tags && <div className="mb-3 flex flex-wrap gap-1.5">{tags}</div>}
      <h3 className="text-[17px] font-semibold leading-snug text-ink group-hover:text-brand-700">{title}</h3>
      <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{summary}</p>
      {cta && <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-700">{cta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>}
    </Link>
  );
}

export function RefList({ items }: { items: Ref[] }) {
  return (
    <ul className="space-y-3">
      {items.map(r => (
        <li key={r.ref} className="rounded-xl border border-line bg-white p-4">
          <p className="text-[14px] font-semibold text-brand-700">{r.ref}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{r.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Bullets({ items, tone = 'brand' }: { items: string[]; tone?: 'brand' | 'warn' }) {
  return (
    <ul className="space-y-2.5">
      {items.map(x => (
        <li key={x} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-muted">
          <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'warn' ? 'bg-amber-500' : 'bg-accent-500'}`} />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/** Links to related laws / tools / templates / articles. Unknown keys are skipped. */
export function Related({ laws = [], tools = [], templates = [], articles = [] }: { laws?: string[]; tools?: string[]; templates?: string[]; articles?: string[] }) {
  const { locale, path, c, t } = useKc();
  const groups: { title: string; links: { to: string; label: string; sub?: string }[] }[] = [
    { title: t.related.templates, links: templates.map(k => itemInfo(locale, 'template', k)).filter(Boolean).map(i => ({ to: path(itemId('template', i!.key)), label: i!.title })) },
    { title: t.related.laws, links: laws.map(k => itemInfo(locale, 'law', k)).filter(Boolean).map(i => ({ to: path(itemId('law', i!.key)), label: i!.title, sub: i!.number })) },
    { title: t.related.tools, links: tools.map(k => itemInfo(locale, 'tool', k)).filter(Boolean).map(i => ({ to: path(itemId('tool', i!.key)), label: i!.title })) },
    { title: t.related.articles, links: articles.filter(k => c.articles[k] && pageById(`article:${k}`)).map(k => ({ to: path(`article:${k}`), label: c.articles[k].title })) },
  ].filter(g => g.links.length);
  if (!groups.length) return null;
  return (
    <div className="space-y-6">
      {groups.map(g => (
        <div key={g.title}>
          <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-700">{g.title}</h3>
          <ul className="space-y-1">
            {g.links.map(l => (
              <li key={l.to}>
                <Link to={l.to} className="group flex min-h-[44px] items-start gap-2 rounded-lg py-2 text-[15px] font-medium leading-snug text-ink hover:text-brand-700">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                  <span>{l.label}{l.sub && <span className="block text-[13px] font-normal text-ink-soft">{l.sub}</span>}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Disclaimer() {
  const { t } = useKc();
  return <Callout tone="info" title={t.asOf}>{t.disclaimer}</Callout>;
}

export function KcFaq({ faq }: { faq: Faq[] }) {
  const { t } = useKc();
  if (!faq.length) return null;
  return <section aria-labelledby="kc-faq" className="mt-14"><FaqList id="kc-faq" title={t.faq} faq={faq} /></section>;
}

/** Paper-style preview of a .docx template. */
export function DocPreview({ title, subtitle, blocks, label }: { title: string; subtitle?: string; blocks: DocBlock[]; label: string }) {
  const { locale } = useLocale();
  const en = locale === 'en';
  return (
    <figure aria-label={label} className="overflow-hidden rounded-2xl border border-line bg-canvas p-3 sm:p-6">
      <div className="mx-auto max-w-[720px] rounded-lg bg-white px-5 py-7 text-[14.5px] leading-relaxed text-ink shadow-card sm:px-10 sm:py-10">
        <p className="text-center text-[12.5px] font-semibold uppercase tracking-wide text-ink-muted">{en ? 'Socialist Republic of Vietnam' : 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM'}<br /><span className="normal-case">{en ? 'Independence – Freedom – Happiness' : 'Độc lập – Tự do – Hạnh phúc'}</span></p>
        <p className="mt-6 text-center text-[18px] font-bold uppercase text-ink">{title}</p>
        {subtitle && <p className="mt-1 text-center text-[13.5px] italic text-ink-muted">{subtitle}</p>}
        <div className="mt-6 space-y-4">
          {blocks.map((b, i) => (
            <div key={i}>
              {b.h && <p className="font-semibold text-ink">{b.h}</p>}
              {b.p?.map(x => <p key={x} className="mt-1 text-ink-muted">{x}</p>)}
              {b.fields && <ul className="mt-1 space-y-1">{b.fields.map(f => <li key={f} className="text-ink-muted">{f}: <span className="inline-block min-w-[6rem] border-b border-dotted border-ink-soft align-bottom" aria-hidden="true">&nbsp;</span></li>)}</ul>}
              {b.table && (
                <div className="mt-2 overflow-x-auto" role="region" aria-label={b.h ?? title} tabIndex={0}>
                  <table className="w-full min-w-[420px] border-collapse text-[13px]">
                    <thead><tr>{b.table.cols.map(c => <th key={c} scope="col" className="border border-line bg-canvas px-2 py-1.5 text-left font-semibold">{c}</th>)}</tr></thead>
                    <tbody>{b.table.rows.map((r, j) => <tr key={j}>{r.map((x, k) => <td key={k} className="border border-line px-2 py-1.5 text-ink-muted">{x}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {b.sign && <div className="mt-6 grid gap-6 text-center sm:grid-cols-2">{b.sign.map(s => <p key={s} className="font-semibold">{s}<span className="block text-[12.5px] font-normal italic text-ink-soft">{en ? '(Signature, full name)' : '(Ký, ghi rõ họ tên)'}</span></p>)}</div>}
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

/** Spreadsheet-style preview of an .xlsx template. */
export function SheetPreview({ sheet, label }: { sheet: Sheet; label: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <figcaption className="border-b border-line bg-canvas px-4 py-2 text-[13px] font-semibold text-ink">{sheet.name}</figcaption>
      <div className="overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
        <table className="w-full min-w-[640px] border-collapse text-[13px]">
          <thead><tr>{sheet.cols.map(c => <th key={c} scope="col" className="border-b border-r border-line bg-brand-50 px-3 py-2 text-left font-semibold text-ink last:border-r-0">{c}</th>)}</tr></thead>
          <tbody>{sheet.rows.map((r, j) => <tr key={j} className="odd:bg-white even:bg-canvas/60">{r.map((x, k) => <td key={k} className="whitespace-nowrap border-b border-r border-line px-3 py-1.5 text-ink-muted last:border-r-0">{typeof x === 'number' ? x.toLocaleString('vi-VN') : x}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {sheet.notes && <div className="border-t border-line px-4 py-3 text-[13px] text-ink-muted">{sheet.notes.map(n => <p key={n}>{n}</p>)}</div>}
    </figure>
  );
}

export const TypeTag = ({ children }: { children: ReactNode }) => <Tag tone="neutral">{children}</Tag>;

/** Two-column layout of detail pages: content + sticky aside. */
export function DetailLayout({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-site gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
      <div className="min-w-0">{children}</div>
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">{aside}</aside>
    </div>
  );
}

/* ------------------------------------------------- trust + conversion (detail pages) */

/** "Reviewed by" line under the hero of templates, laws and tools (same reviewer as the articles). */
export function Reviewed({ updated }: { updated?: string }) {
  const { locale } = useKc();
  const r = site.reviewer;
  const d = updated ? updated.split('-').reverse().join('/') : undefined;
  return (
    <p className="mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-ink-muted">
      <BadgeCheck className="h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />
      {locale === 'vi' ? 'Thẩm định nội dung' : 'Reviewed by'}: <span className="font-semibold text-navy">{r.name}</span> – {r.role[locale]}
      {d && <><span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />{locale === 'vi' ? 'Cập nhật' : 'Updated'} {d}</>}
    </p>
  );
}

/** Module that handles the work behind each tool / template group / law (contextual CTA). */
const toolModule: Record<string, SolutionKey> = {
  'gross-net': 'payroll', 'net-gross': 'payroll', 'employer-cost': 'payroll', severance: 'payroll', pit: 'insurance-tax', insurance: 'insurance-tax',
  maternity: 'insurance-tax', unemployment: 'insurance-tax', overtime: 'attendance', 'annual-leave': 'requests',
};
const groupModule: Record<TemplateGroup, SolutionKey> = {
  recruitment: 'recruitment', contract: 'core-hr', onboarding: 'core-hr', time: 'attendance', payroll: 'payroll', performance: 'performance',
  discipline: 'core-hr', offboarding: 'core-hr', policy: 'documents',
};
const lawModule = (key: string): SolutionKey =>
  /min-wage|base-salary/.test(key) ? 'payroll'
    : /pit|resolution-110|social-insurance|decree-158|union|employment-law/.test(key) ? 'insurance-tax'
      : /e-transactions/.test(key) ? 'esign'
        : /osh/.test(key) ? 'training'
          : 'core-hr';

const promoText = {
  vi: {
    eyebrow: 'Làm việc này trên HROnline',
    tool: { title: 'Tính cho cả công ty, không chỉ một người', text: 'Trên HROnline, phép tính này chạy cho toàn bộ nhân viên từ dữ liệu chấm công và hồ sơ, theo tham số doanh nghiệp đã cấu hình. HR rà soát và chốt; nhân viên xem kết quả của mình trên ứng dụng di động.' },
    template: { title: 'Từ biểu mẫu rời đến quy trình trên một hệ thống', text: 'Hồ sơ, hợp đồng và quyết định được lưu theo từng nhân viên, trình duyệt theo quy trình và ký điện tử với HROnline Sign – không còn tìm file Word trong email.' },
    law: { title: 'Quy định đổi, cập nhật một lần cho cả công ty', text: 'Mức lương, tỷ lệ bảo hiểm và tham số thuế được cấu hình tập trung trên HROnline. Chuyên viên tư vấn cùng bạn rà lại quy trình hiện tại theo văn bản mới.' },
  },
  en: {
    eyebrow: 'Do this in HROnline',
    tool: { title: 'Run it for the whole company, not one person', text: 'In HROnline this calculation runs for every employee from attendance data and records, using the parameters your company has set up. HR reviews and closes; employees see their own figures in the mobile app.' },
    template: { title: 'From loose templates to one connected workflow', text: 'Records, contracts and decisions are kept per employee, routed for approval and signed in-app with HROnline Sign – no more hunting for Word files in email.' },
    law: { title: 'When a rule changes, update it once for the whole company', text: 'Pay rates, insurance rates and tax parameters are configured centrally in HROnline. An advisor reviews your current process against the new rule with you.' },
  },
};

/** Contextual CTA card for a knowledge-centre detail page. */
export function KcPromo({ type, itemKey, group, className = 'mt-14' }: { type: ItemType; itemKey: string; group?: TemplateGroup; className?: string }) {
  const { locale } = useKc();
  const p = promoText[locale];
  const module = type === 'tool' ? toolModule[itemKey] ?? 'payroll' : type === 'template' ? groupModule[group ?? 'contract'] : lawModule(itemKey);
  return <ModulePromo module={module} eyebrow={p.eyebrow} title={p[type].title} text={p[type].text} source={`kc-${type}`} sourceId={itemKey} headingId={`kc-promo-${itemKey}`} className={className} />;
}
