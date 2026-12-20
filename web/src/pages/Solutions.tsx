import { Link } from 'react-router-dom';
import { Bot, Check, Cloud, Info, Server } from 'lucide-react';
import type { PageDef, SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import type { FeatureStatus } from '../content/types';
import { moduleGroups } from '../content/moduleGroups';
import { FaqList, IconTile, LinkButton, Section, SectionHead, StatusBadge, TextLink } from '../components/ui';
import { Gallery, ShotFrame, useLightbox } from '../components/Shot';
import { PageHero } from '../components/PageHero';
import { CtaBand } from '../components/CtaBand';
import { AgentCardLink, SolutionCard } from '../components/cards';
import { SolutionIcon } from '../components/icons';

/** /san-pham – product overview. */
export function Product({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.product;
  const hero = useLightbox(['appLauncher']);
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead}
        aside={<><ShotFrame id="appLauncher" priority onOpen={() => hero.openAt(0)} sizes="(min-width: 1024px) 640px, 100vw" />{hero.node}</>}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('demo')} event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('features')} variant="outline">{c.ui.nav.allFeatures}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-pillars">
        <SectionHead title={p.pillarsTitle} lead={p.pillarsLead} id="h-pillars" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {moduleGroups.map(g => (
            <div key={g.id} className={`rounded-xl p-5 ring-1 ${g.id === 'data' ? 'bg-navy text-white ring-navy' : 'bg-white ring-slate-200'}`}>
              <h3 className="font-display text-[16px] font-bold">{c.ui.groups[g.id].title}</h3>
              <p className={`mt-1 text-[13px] ${g.id === 'data' ? 'text-white/60' : 'text-ink-soft'}`}>{c.ui.groups[g.id].desc}</p>
              <ul className="mt-4 space-y-1">
                {g.keys.map(k => <li key={k}><Link to={path(`solution:${k}`)} className={`-mx-2 flex items-center gap-2 rounded-md px-2 py-1.5 text-[14px] font-medium ${g.id === 'data' ? 'text-white/85 hover:bg-white/10' : 'text-ink hover:bg-canvas hover:text-brand'}`}>
                  <SolutionIcon k={k} className={`h-4 w-4 ${g.id === 'data' ? 'text-accent-300' : 'text-brand'}`} />{c.solutions[k].name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="h-foundation">
        <SectionHead title={p.foundationTitle} id="h-foundation" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.foundation.map(f => <li key={f.title}><IconTile icon={<Check className="h-5 w-5" aria-hidden="true" />} title={f.title} text={f.text} /></li>)}
        </ul>
      </Section>

      <Section labelledBy="h-tour">
        <SectionHead title={p.tourTitle} lead={p.tourLead} id="h-tour" />
        <Gallery ids={p.tour} />
      </Section>

      <Section tone="canvas" labelledBy="h-deploy">
        <SectionHead title={p.deployTitle} id="h-deploy" />
        <div className="grid gap-5 md:grid-cols-2">
          {p.deploy.map((d, i) => (
            <div key={d.title} className={`rounded-xl p-7 ring-1 ${i === 0 ? 'bg-white ring-slate-200' : 'bg-navy text-white ring-navy'}`}>
              {i === 0 ? <Cloud className="h-7 w-7 text-brand" aria-hidden="true" /> : <Server className="h-7 w-7 text-accent-300" aria-hidden="true" />}
              <h3 className="mt-4 font-display text-xl font-bold">{d.title}</h3>
              <p className={`mt-2 text-[15.5px] leading-relaxed ${i === 0 ? 'text-ink-muted' : 'text-white/70'}`}>{d.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink to={path('pricing')}>{c.ui.nav.pricing}</TextLink>
          <TextLink to={path('security')}>{c.ui.nav.security}</TextLink>
          <TextLink to={path('architecture')}>{c.ui.nav.architecture}</TextLink>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

/** /tinh-nang – all modules grouped by pillar. */
export function FeaturesHub({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const p = c.pages.features;
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={p.eyebrow} title={p.title} lead={p.lead}>
        <nav className="mt-7 flex flex-wrap gap-2" aria-label={p.eyebrow}>
          {moduleGroups.map(g => <a key={g.id} href={`#g-${g.id}`} className="rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-ink ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">{c.ui.groups[g.id].title}</a>)}
        </nav>
      </PageHero>
      {moduleGroups.map((g, i) => (
        <Section key={g.id} id={`g-${g.id}`} tone={i % 2 ? 'canvas' : 'white'} labelledBy={`h-g-${g.id}`} className="scroll-mt-16">
          <SectionHead title={c.ui.groups[g.id].title} lead={c.ui.groups[g.id].desc} id={`h-g-${g.id}`} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{g.keys.map(k => <li key={k}><SolutionCard k={k} /></li>)}</ul>
        </Section>
      ))}
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex w-full max-w-site flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15"><Bot className="h-6 w-6 text-accent-300" aria-hidden="true" /></span>
            <div><h2 className="font-display text-xl font-bold">{p.aiTitle}</h2><p className="mt-1 max-w-3xl text-[15px] leading-relaxed text-white/70">{p.aiText}</p></div>
          </div>
          <LinkButton to={path('ai-agents')} variant="light" arrow>{c.ui.nav.allAgents}</LinkButton>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/** A module page, e.g. /tinh-nang-cham-cong.html. */
export function Solution({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const s = c.solutions[page.param as SolutionKey];
  const u = c.ui.solution;
  const hero = useLightbox([s.shots[0]]);
  const item = (it: string | { text: string; status: FeatureStatus }) => (typeof it === 'string' ? { text: it, status: undefined } : it);
  const mod = s.key.toUpperCase().replace(/-/g, '_');
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={s.eyebrow} title={s.heroTitle} lead={s.heroLead}
        aside={<><ShotFrame id={s.shots[0]} priority onOpen={() => hero.openAt(0)} sizes="(min-width: 1024px) 640px, 100vw" />{hero.node}</>}>
        <ul className="mt-6 space-y-2.5">
          {s.highlights.map(hl => <li key={hl} className="flex gap-2.5 text-[15.5px] text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden="true" />{hl}</li>)}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('consultation')}?module=${mod}`} event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={`${path('demo')}?module=${mod}`} variant="outline" event="click_demo">{c.ui.cta.demo}</LinkButton>
        </div>
      </PageHero>

      <Section labelledBy="h-features">
        <SectionHead eyebrow={s.name} title={u.features} id="h-features" />
        <div className="grid gap-5 lg:grid-cols-2">
          {s.groups.map(g => (
            <div key={g.title} className="rounded-xl bg-white p-6 ring-1 ring-slate-200">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[18px] font-bold text-ink">{g.title}</h3>
                {g.status && g.status !== 'live' && <StatusBadge status={g.status} />}
              </div>
              <ul className="mt-4 space-y-2.5">
                {g.items.map(raw => { const it = item(raw); return (
                  <li key={it.text} className="flex gap-2.5 text-[15px] leading-relaxed text-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />
                    <span>{it.text}{it.status && it.status !== 'live' && <> <StatusBadge status={it.status} /></>}</span>
                  </li>
                ); })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-soft"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{c.ui.statusLegend}</p>
      </Section>

      {s.agents?.length ? (
        <section className="bg-navy py-16 text-white sm:py-20" aria-labelledby="h-agents">
          <div className="mx-auto w-full max-w-site px-5 sm:px-8">
            <SectionHead eyebrow={c.ui.nav.agents} title={u.agents} id="h-agents" light />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.agents.map(k => <li key={k}><AgentCardLink code={k} dark /></li>)}</ul>
          </div>
        </section>
      ) : null}

      <Section tone="canvas" labelledBy="h-benefits">
        <SectionHead title={u.benefits} id="h-benefits" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.benefits.map(b => <li key={b.title} className="rounded-xl bg-white p-6 ring-1 ring-slate-200"><h3 className="font-display text-[17px] font-bold text-ink">{b.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{b.text}</p></li>)}
        </ul>
      </Section>

      <Section labelledBy="h-flow">
        <SectionHead eyebrow={u.flow} title={s.flowTitle} id="h-flow" />
        <ol className="grid gap-px overflow-hidden rounded-xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
          {s.flow.map((f, i) => (
            <li key={f} className="bg-white p-5">
              <span className="font-display text-[13px] font-bold text-accent-700">{u.step} {i + 1}</span>
              <p className="mt-2 text-[15px] font-medium leading-snug text-ink">{f}</p>
            </li>
          ))}
        </ol>
      </Section>

      {s.shots.length > 1 && (
        <Section tone="canvas" labelledBy="h-gallery">
          <SectionHead title={u.gallery} lead={u.galleryNote} id="h-gallery" />
          <Gallery ids={s.shots.slice(1)} />
        </Section>
      )}

      {s.notes?.length || s.faq?.length ? (
        <Section labelledBy="h-scope">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
            {s.notes?.length ? (
              <div>
                <h2 id="h-scope" className="font-display text-2xl font-bold text-ink sm:text-[30px]">{u.scope}</h2>
                <ul className="mt-6 space-y-3">{s.notes.map(n => <li key={n} className="flex gap-2.5 rounded-lg bg-amber-50 p-4 text-[15px] leading-relaxed text-ink ring-1 ring-amber-200"><Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />{n}</li>)}</ul>
              </div>
            ) : null}
            {s.faq?.length ? <div className={s.notes?.length ? '' : 'lg:col-span-2'}><FaqList title={u.faq} faq={s.faq} id={s.notes?.length ? 'h-faq' : 'h-scope'} /></div> : null}
          </div>
        </Section>
      ) : null}

      <Section tone="canvas" labelledBy="h-related">
        <SectionHead title={u.related} id="h-related" />
        <ul className="grid gap-4 md:grid-cols-3">{s.related.map(k => <li key={k}><SolutionCard k={k} /></li>)}</ul>
      </Section>
      <CtaBand />
    </>
  );
}
