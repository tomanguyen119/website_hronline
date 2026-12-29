import { Lock } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { Section, Tag } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { Bullets, DetailLayout, Disclaimer, ItemCard, KcFaq, KcHero, KcNav, KcPromo, RefList, Related, Reviewed, SectionTitle, itemId, useKc } from '../components/knowledge/kc';
import { calculators } from '../components/knowledge/calculators';
import { kcTitle, registerKcHead } from '../knowledge/head';
import type { Tool } from '../knowledge/types';
import { kcPages } from '../knowledge/ui';

const all = Object.values(import.meta.glob<Tool>('../knowledge/tools/*.json', { eager: true, import: 'default' }))
  .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.key.localeCompare(b.key));
const byKey = new Map(all.map(t => [t.key, t]));

registerKcHead(['kc-tool'], (page, locale) => {
  const t = byKey.get(page.param!)!;
  const x = t[locale];
  return {
    name: x.title, title: kcTitle(x.metaTitle ?? `${x.title} 2027`), description: x.metaDescription ?? x.summary, faq: x.faq,
    jsonLd: [{ '@type': 'WebApplication', name: x.title, description: x.summary, applicationCategory: 'FinanceApplication', operatingSystem: 'Web', isAccessibleForFree: true, inLanguage: locale === 'vi' ? 'vi-VN' : 'en' }],
  };
});

export function ToolsIndex({ page }: { page: PageDef }) {
  const { locale, path, t } = useKc();
  return (
    <>
      <KcHero page={page} title={kcPages[locale]['kc-tools'].name} lead={t.tools.lead} />
      <KcNav current="kc-tools" />
      <Section size="sm">
        <h2 className="sr-only">{kcPages[locale]['kc-tools'].name}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {all.map(x => (
            <li key={x.key}><ItemCard to={path(itemId('tool', x.key))} title={x[locale].title} summary={x[locale].summary} cta={t.open} tags={x.popular ? <Tag tone="accent">{t.popular}</Tag> : undefined} /></li>
          ))}
        </ul>
        <div className="mt-12"><Disclaimer /></div>
      </Section>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}

export function ToolDetail({ page }: { page: PageDef }) {
  const { locale, t } = useKc();
  const tool = byKey.get(page.param!)!;
  const x = tool[locale];
  const Calc = calculators[tool.calc];
  return (
    <>
      <KcHero page={page} title={x.title} lead={x.summary}><Reviewed /></KcHero>
      <KcNav current="kc-tools" />
      <DetailLayout aside={<div className="space-y-8 rounded-2xl border border-line bg-white p-6 shadow-card"><Related laws={tool.laws} templates={tool.templates} articles={tool.articles} /></div>}>
        <section aria-labelledby="calc">
          <h2 id="calc" className="sr-only">{x.title}</h2>
          {Calc && <Calc />}
          <p className="mt-3 flex items-center gap-2 text-[13.5px] text-ink-muted"><Lock className="h-4 w-4 shrink-0" aria-hidden="true" />{t.tools.privacy}</p>
        </section>
        <KcPromo type="tool" itemKey={tool.key} className="mt-10" />
        <section aria-labelledby="pain" className="mt-12"><SectionTitle id="pain">{t.templates.pain}</SectionTitle><p className="text-[16.5px] leading-relaxed text-ink-muted">{x.pain}</p></section>
        <section aria-labelledby="how" className="mt-12"><SectionTitle id="how">{t.tools.how}</SectionTitle><Bullets items={x.how} /></section>
        {x.example && <section aria-labelledby="example" className="mt-12"><SectionTitle id="example">{t.tools.example}</SectionTitle><p className="rounded-2xl border border-line bg-canvas p-5 text-[15.5px] leading-relaxed text-ink-muted">{x.example}</p></section>}
        <section aria-labelledby="legal" className="mt-12"><SectionTitle id="legal">{t.tools.legal}</SectionTitle><RefList items={x.legal} /></section>
        <KcFaq faq={x.faq} />
        <div className="mt-12"><Disclaimer /></div>
      </DetailLayout>
      <CtaBand title={t.cta.title} text={t.cta.text} />
    </>
  );
}
