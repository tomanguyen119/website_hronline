import { Link } from 'react-router-dom';
import { Award, Check, Flame, HeartHandshake, Lightbulb, MapPin, Scale, Target } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { site } from '../config/site';
import { Container, IconTile, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { ShotFrame } from '../components/Shot';
import { CtaBand } from '../components/CtaBand';

const valueIcons = [Flame, HeartHandshake, Scale, Lightbulb];

/** /gioi-thieu */
export function About({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const a = c.pages.about;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={a.eyebrow} title={a.title} lead={a.lead}
        aside={<ShotFrame id="home" priority sizes="(min-width: 1024px) 640px, 100vw" />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('product')} arrow>{c.ui.nav.productOverview}</LinkButton>
          <LinkButton to={path('customers')} variant="outline">{c.ui.nav.customers}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-story">
        <SectionHead title={a.storyTitle} id="h-story" />
        <ol className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-6">
          {a.timeline.map((t, i) => (
            <li key={t.year} className={`rounded-xl p-5 ring-1 ${i === a.timeline.length - 1 ? 'bg-navy text-white ring-navy' : 'bg-white ring-slate-200'}`}>
              <span className={`font-display text-[26px] font-extrabold ${i === a.timeline.length - 1 ? 'text-accent-300' : 'text-brand'}`}>{t.year}</span>
              <h3 className="mt-2 font-display text-[16px] font-bold">{t.title}</h3>
              <p className={`mt-2 text-[14px] leading-relaxed ${i === a.timeline.length - 1 ? 'text-white/70' : 'text-ink-muted'}`}>{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="canvas" labelledBy="h-vision">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl bg-white p-8 ring-1 ring-slate-200">
            <Target className="h-7 w-7 text-brand" aria-hidden="true" />
            <h2 id="h-vision" className="mt-4 font-display text-2xl font-bold text-ink">{a.visionTitle}</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-ink-muted">{a.vision}</p>
          </div>
          <div className="rounded-xl bg-white p-8 ring-1 ring-slate-200">
            <Check className="h-7 w-7 text-accent-700" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-bold text-ink">{a.missionTitle}</h2>
            <ul className="mt-3 space-y-2.5">{a.mission.map(m => <li key={m} className="flex gap-2.5 text-[15.5px] leading-relaxed text-ink-muted"><Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{m}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="h-values">
        <SectionHead title={a.valuesTitle} id="h-values" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => { const I = valueIcons[i % valueIcons.length]; return <li key={v.title}><IconTile icon={<I className="h-5 w-5" aria-hidden="true" />} title={v.title} text={v.text} /></li>; })}
        </ul>
      </Section>

      <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="h-awards">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="h-awards" className="font-display text-[28px] font-bold sm:text-[34px]">{a.awardsTitle}</h2>
              <ul className="mt-6 space-y-3">{a.awards.map(w => <li key={w} className="flex gap-3 rounded-lg bg-white/[0.04] p-4 text-[15.5px] ring-1 ring-white/10"><Award className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{w}</li>)}</ul>
            </div>
            <div>
              <h2 className="font-display text-[28px] font-bold sm:text-[34px]">{a.companyTitle}</h2>
              <p className="mt-6 font-semibold">{locale === 'vi' ? site.legalEntity.name : site.legalEntity.nameEn}</p>
              <ul className="mt-4 space-y-3">{site.offices.map(o => <li key={o.vi} className="flex gap-2.5 text-[15px] leading-relaxed text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</li>)}</ul>
              <p className="mt-6 text-[14px] text-white/60">{c.ui.footer.poweredBy} <span className="font-semibold text-white">{site.developer}</span></p>
            </div>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

export function Privacy({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const l = c.legal;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} title={l.title} lead={l.intro}>
        <p className="mt-4 text-sm text-ink-soft">{l.updatedLabel}: {site.consentVersion}</p>
      </PageHero>
      <Container className="max-w-[860px] pb-20">
        {l.sections.map(s => (
          <section key={s.title} className="mt-10">
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{s.title}</h2>
            {s.paragraphs?.map(p => <p key={p} className="mt-4 text-[16px] leading-relaxed text-ink">{p}</p>)}
            {s.items && <ul className="mt-4 list-disc space-y-2 pl-6 text-[16px] leading-relaxed text-ink">{s.items.map(i => <li key={i}>{i}</li>)}</ul>}
          </section>
        ))}
      </Container>
    </>
  );
}

export function NotFound() {
  const { c, path } = useLocale();
  const links = c.pages.notFoundLinks;
  const label = (id: string) => (id === 'features' ? c.ui.nav.allFeatures : id === 'pricing' ? c.ui.nav.pricing : id === 'insights' ? c.ui.nav.insights : c.ui.nav.contact);
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-ink">{c.ui.notFound.title}</h1>
      <p className="mt-3 text-lg text-ink-muted">{c.ui.notFound.text}</p>
      <div className="mt-8"><LinkButton to={path('home')}>{c.ui.cta.backHome}</LinkButton></div>
      <p className="mt-10 text-[14px] font-semibold uppercase tracking-wider text-ink-soft">{c.ui.notFound.suggest}</p>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">{links.map(id => <li key={id}><Link to={path(id)} className="font-semibold text-brand hover:underline">{label(id)} →</Link></li>)}</ul>
    </Container>
  );
}
