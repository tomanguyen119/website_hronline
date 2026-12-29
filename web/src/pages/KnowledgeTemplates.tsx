import { useState } from 'react';
import { Download } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { Section, Tag } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { Bullets, DetailLayout, Disclaimer, DocPreview, ItemCard, KcFaq, KcHero, KcNav, KcPromo, RefList, Reviewed, Related, SectionTitle, SheetPreview, itemId, useKc } from '../components/knowledge/kc';
import { kcTitle, registerKcHead } from '../knowledge/head';
import { templateGroups, type Template, type TemplateGroup } from '../knowledge/types';
import { kcStrings, fmt } from '../knowledge/strings';
import { kcPages } from '../knowledge/ui';

const all = Object.values(import.meta.glob<Template>('../knowledge/templates/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.key.localeCompare(b.key));
const byKey = new Map(all.map(t => [t.key, t]));
/** Download path of a generated file (scripts/knowledge/build-templates.py). */
export const templateFile = (t: Template, locale: 'vi' | 'en') => `/bieu-mau/${t.key}-${locale}.${t.format}`;

registerKcHead(['kc-template'], (page, locale) => {
  const t = byKey.get(page.param!)!;
  const x = t[locale];
  return { name: x.title, title: kcTitle(x.metaTitle ?? `${x.title} – ${kcStrings[locale].templates.download} ${t.format === 'docx' ? 'Word' : 'Excel'}`), description: x.metaDescription ?? x.summary, faq: x.faq };
});

export function TemplatesIndex({ page }: { page: PageDef }) {
  const { locale, path, t } = useKc();
  const [group, setGroup] = useState<TemplateGroup | 'all'>('all');
  const list = all.filter(x => group === 'all' || x.group === group);
  const chip = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-full px-4 text-[14px] font-semibold ring-1 sm:min-h-[40px] transition-colors ${on ? 'bg-navy text-white ring-navy' : 'bg-white text-ink ring-line hover:ring-brand-300'}`;
  return (
    <>
      <KcHero page={page} title={kcPages[locale]['kc-templates'].name} lead={t.templates.lead} meta={<Tag tone="accent">{fmt(t.templates.count, all.length)}</Tag>} />
      <KcNav current="kc-templates" />
      <Section size="sm">
        <div role="group" aria-label={t.templates.filter} className="mb-8 flex flex-wrap gap-2">
          <button type="button" aria-pressed={group === 'all'} className={chip(group === 'all')} onClick={() => setGroup('all')}>{t.templates.all}</button>
          {templateGroups.filter(g => all.some(x => x.group === g)).map(g => (
            <button key={g} type="button" aria-pressed={group === g} className={chip(group === g)} onClick={() => setGroup(g)}>{t.templates.groups[g]}</button>
          ))}
        </div>
        {templateGroups.filter(g => list.some(x => x.group === g)).map(g => (
          <section key={g} aria-labelledby={`g-${g}`} className="mb-12 last:mb-0">
            <SectionTitle id={`g-${g}`}>{t.templates.groups[g]}</SectionTitle>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.filter(x => x.group === g).map(x => (
                <li key={x.key}>
                  <ItemCard to={path(itemId('template', x.key))} title={x[locale].title} summary={x[locale].summary}
                    tags={<><Tag tone={x.format === 'docx' ? 'brand' : 'accent'}>{x.format === 'docx' ? 'Word' : 'Excel'}</Tag>{x.popular && <Tag tone="neutral">{t.popular}</Tag>}</>} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}

export function TemplateDetail({ page }: { page: PageDef }) {
  const { locale, t } = useKc();
  const tpl = byKey.get(page.param!)!;
  const x = tpl[locale];
  const s = t.templates;
  const file = templateFile(tpl, locale);
  const download = (
    <a href={file} download className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-[15px] font-semibold text-white shadow-card transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
      <Download className="h-4 w-4" aria-hidden="true" />{s.download} {tpl.format === 'docx' ? s.docx : s.xlsx}
    </a>
  );
  return (
    <>
      <KcHero page={page} title={x.title} lead={x.summary}
        meta={<><Tag tone="brand">{s.groups[tpl.group]}</Tag><Tag tone="accent">{tpl.format === 'docx' ? 'Word' : 'Excel'}</Tag><Tag tone="neutral">{t.updated} {tpl.updated.split('-').reverse().join('/')}</Tag></>}>
        <div className="mt-7 flex flex-wrap items-center gap-3">{download}<span className="text-[13.5px] text-ink-muted">{s.placeholder}</span></div>
        <Reviewed />
      </KcHero>
      <KcNav current="kc-templates" />
      <DetailLayout aside={<div className="space-y-8 rounded-2xl border border-line bg-white p-6 shadow-card">{download}<Related laws={tpl.laws} tools={tpl.tools} articles={tpl.articles} /></div>}>
        <section aria-labelledby="pain"><SectionTitle id="pain">{s.pain}</SectionTitle><p className="text-[16.5px] leading-relaxed text-ink-muted">{x.pain}</p></section>
        <section aria-labelledby="purpose" className="mt-12"><SectionTitle id="purpose">{s.purpose}</SectionTitle><Bullets items={x.purpose} /></section>
        <section aria-labelledby="legal" className="mt-12"><SectionTitle id="legal">{s.legal}</SectionTitle><RefList items={x.legal} /></section>
        <section aria-labelledby="fields" className="mt-12">
          <SectionTitle id="fields">{s.fields}</SectionTitle>
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            {x.fields.map(f => (
              <div key={f.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className="text-[15px] font-semibold text-ink">{f.name}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-muted">{f.note}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="mistakes" className="mt-12"><SectionTitle id="mistakes">{s.mistakes}</SectionTitle><Bullets items={x.mistakes} tone="warn" /></section>
        <section aria-labelledby="preview" className="mt-12">
          <SectionTitle id="preview" sub={s.previewNote}>{s.preview}</SectionTitle>
          {x.doc && <DocPreview title={x.doc.title} subtitle={x.doc.subtitle} blocks={x.doc.blocks} label={`${s.preview}: ${x.doc.title}`} />}
          {x.sheet && <SheetPreview sheet={x.sheet} label={`${s.preview}: ${x.sheet.name}`} />}
        </section>
        <KcPromo type="template" itemKey={tpl.key} group={tpl.group} />
        <KcFaq faq={x.faq} />
        <div className="mt-12"><Disclaimer /></div>
      </DetailLayout>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}
