import { Check, CircleHelp, Info, TriangleAlert } from 'lucide-react';
import { industryKeys, storyKeys, type IndustryKey, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { FaqList, IconTile, LinkButton, Section, SectionHead } from '../components/ui';
import { Gallery, ShotFrame, useLightbox } from '../components/Shot';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink, IndustryCard, SolutionCard, StoryCard } from '../components/cards';

export function IndustriesIndex({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const p = c.pages.industriesHub;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <Section tone="canvas" className="!pt-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{industryKeys.map(k => <li key={k}><IndustryCard k={k} /></li>)}</ul>
      </Section>
      <CtaBand />
    </>
  );
}

export function Industry({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const key = page.param as IndustryKey;
  const s = c.industries[key];
  const u = c.ui.industry;
  const hero = useLightbox([s.shot]);
  const stories = storyKeys.filter(k => c.stories[k]?.industryKey === key);
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={s.name} title={s.heroTitle} lead={s.heroLead}
        aside={<><ShotFrame id={s.shot} priority onOpen={() => hero.openAt(0)} sizes="(min-width: 1024px) 640px, 100vw" />{hero.node}</>}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('consultation')}?industry=${key}`} event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={path('demo')} variant="outline" event="click_demo">{c.ui.cta.demo}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-context">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="h-context" className="font-display text-[28px] font-bold leading-tight text-ink sm:text-[34px]">{u.context}</h2>
          <ul className="space-y-4">{s.context.map(t => <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-ink-muted"><Check className="mt-1 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}</ul>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-pains">
        <SectionHead title={u.pains} id="h-pains" />
        <ul className="space-y-4">
          {s.pains.map(p => (
            <li key={p.title} className="grid overflow-hidden rounded-xl bg-white ring-1 ring-slate-200 md:grid-cols-2">
              <div className="p-6">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-amber-700"><TriangleAlert className="h-4 w-4" aria-hidden="true" />{u.problem}</p>
                <h3 className="mt-2 font-display text-[17px] font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{p.text}</p>
              </div>
              <div className="border-t border-slate-200 bg-brand-50/50 p-6 md:border-l md:border-t-0">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-brand"><Check className="h-4 w-4" aria-hidden="true" />{u.answer}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">{p.answer}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="h-ops">
        <SectionHead title={u.operations} id="h-ops" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.operations.map(o => <li key={o.title}><IconTile icon={<Check className="h-5 w-5" aria-hidden="true" />} title={o.title} text={o.text} /></li>)}</ul>
      </Section>

      <Section tone="canvas" labelledBy="h-solution">
        <SectionHead title={u.solution} id="h-solution">
          <div className="mt-4 space-y-3">{s.solution.map(t => <p key={t} className="text-[16.5px] leading-relaxed text-ink-muted">{t}</p>)}</div>
        </SectionHead>
        <h3 className="mb-5 font-display text-[18px] font-bold text-ink">{u.modules}</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{s.modules.map(k => <li key={k}><SolutionCard k={k} compact /></li>)}</ul>
      </Section>

      {s.agents?.length ? (
        <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="h-agents">
          <div className="mx-auto w-full max-w-site px-5 sm:px-8">
            <SectionHead eyebrow={c.ui.nav.agents} title={u.agents} id="h-agents" light />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.agents.map(k => <li key={k}><AgentCardLink code={k} dark /></li>)}</ul>
          </div>
        </section>
      ) : null}

      <Section labelledBy="h-benefits">
        <SectionHead title={u.benefits} id="h-benefits" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{s.benefits.map(b => <li key={b.title} className="rounded-xl bg-white p-6 ring-1 ring-slate-200"><h3 className="font-display text-[17px] font-bold text-ink">{b.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{b.text}</p></li>)}</ul>
      </Section>

      <Section tone="canvas" labelledBy="h-questions">
        <SectionHead eyebrow={u.questionsEyebrow} title={u.questionsTitle} lead={u.questionsLead} id="h-questions" />
        <ul className="grid gap-3 md:grid-cols-2">{s.questions.map(q => <li key={q} className="flex gap-3 rounded-lg bg-white p-4 text-[15px] font-medium text-ink ring-1 ring-slate-200"><CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{q}</li>)}</ul>
      </Section>

      {s.gallery.length > 0 && (
        <Section labelledBy="h-gallery">
          <SectionHead title={u.galleryTitle} lead={c.ui.solution.galleryNote} id="h-gallery" />
          <Gallery ids={s.gallery} />
        </Section>
      )}

      {stories.length > 0 && (
        <Section tone="canvas" labelledBy="h-stories">
          <SectionHead title={c.ui.story.case} id="h-stories" />
          <ul className="grid gap-5 md:grid-cols-3">{stories.slice(0, 3).map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
        </Section>
      )}

      {s.faq?.length ? <Section labelledBy="h-faq"><div className="mx-auto max-w-3xl"><FaqList title={u.faq} faq={s.faq} id="h-faq" /></div></Section> : null}

      <div className="mx-auto max-w-site px-5 pb-10 sm:px-8"><p className="flex items-start gap-2 text-[13.5px] text-ink-soft"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{u.note}</p></div>
      <CtaBand />
    </>
  );
}
