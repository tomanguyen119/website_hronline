import { useState } from 'react';
import type { PageDef } from '../i18n/routes';
import { Callout, Section, Tag } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { Bullets, DetailLayout, Disclaimer, ItemCard, KcFaq, KcHero, KcNav, KcPromo, RefList, Related, Reviewed, SectionTitle, itemId, itemInfo, useKc } from '../components/knowledge/kc';
import { kcTitle, registerKcHead } from '../knowledge/head';
import type { Law, LawStatus } from '../knowledge/types';
import { fmt } from '../knowledge/strings';
import { kcPages } from '../knowledge/ui';
import { Link } from 'react-router-dom';

const all = Object.values(import.meta.glob<Law>('../knowledge/laws/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || b.effective.localeCompare(a.effective));
const byKey = new Map(all.map(l => [l.key, l]));
const dmy = (iso: string) => (iso ? iso.split('-').reverse().join('/') : '—');

registerKcHead(['kc-law'], (page, locale) => {
  const l = byKey.get(page.param!)!;
  const x = l[locale];
  return { name: x.title, title: kcTitle(x.metaTitle ?? `${x.title} (${l.number}) – ${locale === 'vi' ? 'tóm tắt cho HR' : 'summary for HR'}`), description: x.metaDescription ?? x.summary, faq: x.faq };
});

const statusTone = (s: LawStatus) => (s === 'in-force' ? 'accent' : s === 'upcoming' ? 'brand' : 'neutral') as 'accent' | 'brand' | 'neutral';

export function LawsIndex({ page }: { page: PageDef }) {
  const { locale, path, t } = useKc();
  const s = t.laws;
  const [status, setStatus] = useState<LawStatus | 'all'>('all');
  const list = all.filter(l => status === 'all' || l.status === status);
  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-full px-4 text-[14px] font-semibold ring-1 sm:min-h-[40px] transition-colors ${on ? 'bg-navy text-white ring-navy' : 'bg-white text-ink ring-line hover:ring-brand-300'}`;
  return (
    <>
      <KcHero page={page} title={kcPages[locale]['kc-laws'].name} lead={s.lead} meta={<Tag tone="accent">{fmt(s.count, all.length)}</Tag>} />
      <KcNav current="kc-laws" />
      <Section size="sm">
        <div role="group" aria-label={s.filter} className="mb-8 flex flex-wrap gap-2">
          {(['all', 'in-force', 'upcoming', 'replaced'] as const).filter(x => x === 'all' || all.some(l => l.status === x)).map(x => (
            <button key={x} type="button" aria-pressed={status === x} className={chip(status === x)} onClick={() => setStatus(x)}>{x === 'all' ? s.all : s.statuses[x]}</button>
          ))}
        </div>
        <h2 className="sr-only">{kcPages[locale]['kc-laws'].name}</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {list.map(l => (
            <li key={l.key}>
              <ItemCard to={path(itemId('law', l.key))} title={l[locale].title} summary={l[locale].summary}
                tags={<><Tag tone="brand">{l.number}</Tag><Tag tone={statusTone(l.status)}>{s.statuses[l.status]}</Tag><Tag tone="neutral">{s.effective}: {dmy(l.effective)}</Tag></>} />
            </li>
          ))}
        </ul>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}

export function LawDetail({ page }: { page: PageDef }) {
  const { locale, path, t } = useKc();
  const s = t.laws;
  const l = byKey.get(page.param!)!;
  const x = l[locale];
  const link = (k: string) => { const i = itemInfo(locale, 'law', k); return i ? <Link key={k} to={path(itemId('law', k))} className="font-semibold text-brand-700 underline-offset-4 hover:underline">{i.number ?? i.title}</Link> : null; };
  const facts: [string, React.ReactNode][] = [
    [s.number, l.number], [s.type, s.types[l.type]], [s.issuer, l.issuer], [s.issued, dmy(l.issued)], [s.effective, dmy(l.effective)],
    [s.status, <Tag key="st" tone={statusTone(l.status)}>{s.statuses[l.status]}</Tag>],
    ...(l.replaces?.length ? [[s.replaces, <span key="r" className="flex flex-wrap gap-x-3">{l.replaces.map(k => link(k) ?? <span key={k}>{k}</span>)}</span>] as [string, React.ReactNode]] : []),
    ...(l.replacedBy ? [[s.replacedBy, link(l.replacedBy) ?? l.replacedBy] as [string, React.ReactNode]] : []),
  ];
  return (
    <>
      <KcHero page={page} title={x.title} lead={x.summary} meta={<><Tag tone="brand">{l.number}</Tag><Tag tone={statusTone(l.status)}>{s.statuses[l.status]}</Tag></>}><Reviewed /></KcHero>
      <KcNav current="kc-laws" />
      <DetailLayout aside={
        <div className="space-y-8 rounded-2xl border border-line bg-white p-6 shadow-card">
          <dl className="space-y-3 text-[14.5px]">
            {facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0"><dt className="text-ink-muted">{k}</dt><dd className="text-right font-medium text-ink">{v}</dd></div>)}
          </dl>
          <Related templates={l.templates} tools={l.tools} articles={l.articles} />
        </div>
      }>
        <section aria-labelledby="pain"><SectionTitle id="pain">{s.pain}</SectionTitle><p className="text-[16.5px] leading-relaxed text-ink-muted">{x.pain}</p></section>
        <section aria-labelledby="mustdo" className="mt-12"><SectionTitle id="mustdo">{s.mustDo}</SectionTitle><Bullets items={x.mustDo} /></section>
        <section aria-labelledby="key" className="mt-12"><SectionTitle id="key">{s.keyArticles}</SectionTitle><RefList items={x.keyArticles} /></section>
        {(x.note || l.confidence === 'medium') && <div className="mt-10"><Callout tone="warn" title={s.status}>{x.note ?? s.medium}</Callout></div>}
        <KcPromo type="law" itemKey={l.key} />
        <KcFaq faq={x.faq} />
        <div className="mt-12"><Disclaimer /></div>
      </DetailLayout>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}
