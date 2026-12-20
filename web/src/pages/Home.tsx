import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Bot, Briefcase, Check, CircleUser, Clock, Database, FileWarning, Gauge, GitBranch, KeyRound, Layers3, Lock,
  MapPin, Scale, ScrollText, ShieldCheck, Sparkles, Users, Wallet, X,
} from 'lucide-react';
import { agentKeys, industryKeys } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { moduleGroups } from '../content/moduleGroups';
import { agentCard } from '../content/agentCard';
import { site } from '../config/site';
import { Container, FaqList, IconTile, LinkButton, Section, SectionHead, StatusBadge, TextLink } from '../components/ui';
import { BrowserFrame, FloatingShot, PhoneFrame, ShowcaseTabs, ShotFrame } from '../components/Shot';
import { IndustryCard, SolutionCard, StoryCard } from '../components/cards';
import { SolutionIcon } from '../components/icons';
import { agentIcons } from '../components/agentIcons';
import { CtaBand } from '../components/CtaBand';
import { shotSize, shotSrc, shotSrcSet, type ShotId } from '../content/shots';

const challengeIcons = [Database, Wallet, Scale, FileWarning, Gauge, BarChart3];
const benefitIcons = [Briefcase, Users, CircleUser, Sparkles];
const securityIcons = [KeyRound, Layers3, Lock, ScrollText];

function HeroShot({ id }: { id: ShotId }) {
  const { c } = useLocale();
  const { width, height } = shotSize(id);
  return (
    <img data-shot="" src={shotSrc(id)} srcSet={shotSrcSet(id)} sizes="(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw" width={width} height={height}
      alt={c.shots[id].alt} {...{ fetchpriority: 'high' }} decoding="async" className="block h-auto w-full" />
  );
}

export function Home() {
  const { c, path } = useLocale();
  const h = c.pages.home;
  const logos = c.pages.customers.logos;
  const names = c.pages.customers.names;
  const stories = h.stories.keys.filter(k => c.stories?.[k]);
  const mobileShots: ShotId[] = ['mobileHome', 'mobileCheckin', 'mobileLeave', 'mobilePayslip'];

  return (
    <>
      {/* 1 · Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-canvas">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" aria-hidden="true" />
        <Container className="relative grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12.5px] font-semibold text-brand-700 ring-1 ring-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />{h.hero.eyebrow}
            </p>
            <h1 className="font-display text-[36px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-[52px] lg:text-[56px]">
              {h.hero.title.split(/(?<=\.)\s+/).map((part, i) => (
                <span key={part} className={`block [text-wrap:balance] ${i > 0 ? 'text-brand-600' : ''}`}>{part}</span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-muted sm:text-lg">{h.hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to={path('consultation')} size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('features')} variant="outline" size="lg">{c.ui.cta.explore}</LinkButton>
              <LinkButton to={path('demo')} variant="ghost" size="lg" event="click_demo" className="max-sm:px-0">{c.ui.cta.demo}</LinkButton>
            </div>
            <ul className="mt-9 grid gap-2.5 sm:grid-cols-3 sm:gap-4">
              {h.hero.proof.map(p => <li key={p} className="flex items-start gap-2 text-[14px] font-medium leading-snug text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{p}</li>)}
            </ul>
            <p className="mt-8 text-[13px] font-medium text-ink-soft">Powered by <span className="font-bold text-navy">{site.developer}</span></p>
          </div>
          <div className="relative lg:pl-4">
            <BrowserFrame><HeroShot id="home" /></BrowserFrame>
            <FloatingShot id="aiProposals" title={h.hero.cards.ai} text={h.hero.cards.aiText} icon={<Bot className="h-4 w-4" aria-hidden="true" />} focus="30% 25%" tone="dark"
              className="float-slow absolute -left-6 bottom-10 hidden md:block xl:-left-10" />
            <FloatingShot id="payrollSheet" title={h.hero.cards.payroll} text={h.hero.cards.payrollText} icon={<Wallet className="h-4 w-4" aria-hidden="true" />} focus="20% 30%"
              className="float-slower absolute -right-4 -top-8 hidden md:block xl:-right-8" />
            <FloatingShot id="gpsAttendance" title={h.hero.cards.attendance} text={h.hero.cards.attendanceText} icon={<MapPin className="h-4 w-4" aria-hidden="true" />} focus="60% 40%"
              className="float-slow absolute -bottom-10 right-8 hidden lg:block" />
          </div>
        </Container>
      </section>

      {/* 2 · Trusted by */}
      <section className="border-b border-slate-200 bg-white py-12" aria-labelledby="h-trusted">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
            <div className="lg:w-72 lg:shrink-0">
              <h2 id="h-trusted" className="font-display text-[19px] font-bold leading-snug text-ink">{h.trusted.title}</h2>
              <p className="mt-1.5 text-[14px] text-ink-muted">{h.trusted.lead}</p>
            </div>
            <div className="min-w-0 flex-1">
              <ul className="grid grid-cols-3 items-center gap-6 sm:grid-cols-6">
                {logos.map(l => <li key={l.file} className="flex justify-center"><img src={`/images/customers/${l.file}`} width={240} height={240} alt={l.name} loading="lazy" className="h-14 w-14 object-contain grayscale transition hover:grayscale-0 sm:h-16 sm:w-16" /></li>)}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-5" aria-label={h.trusted.lead}>
                {names.map(n => <li key={n} className="text-[13.5px] font-semibold text-ink-soft">{n}</li>)}
                <li><Link to={path('customers')} className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand hover:underline">{h.trusted.more}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link></li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 3 · Challenges */}
      <Section labelledBy="h-challenges">
        <SectionHead eyebrow={h.challenges.eyebrow} title={h.challenges.title} lead={h.challenges.lead} id="h-challenges" />
        <ul className="grid gap-px overflow-hidden rounded-xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {h.challenges.items.map((it, i) => { const I = challengeIcons[i % challengeIcons.length]; return (
            <li key={it.title} className="bg-white p-6 sm:p-7">
              <I className="h-6 w-6 text-brand" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 font-display text-[17px] font-bold text-ink">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{it.text}</p>
            </li>
          ); })}
        </ul>
      </Section>

      {/* 4 · Platform overview: the employee lifecycle */}
      <Section tone="canvas" labelledBy="h-platform">
        <SectionHead eyebrow={h.platform.eyebrow} title={h.platform.title} lead={h.platform.lead} id="h-platform" />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {h.platform.stages.map((s, i) => (
            <li key={s.title}>
              <Link to={path(`solution:${s.key}`)} className="group flex h-full items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-slate-200 transition hover:ring-brand/50">
                <span className="font-display text-[13px] font-bold tabular-nums text-accent-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-display text-[16px] font-bold text-ink group-hover:text-brand"><SolutionIcon k={s.key} className="h-4 w-4 text-brand" />{s.title}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-ink-muted">{s.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-10"><TextLink to={path('product')}>{c.ui.nav.productOverview}</TextLink></div>
      </Section>

      {/* 5 · Ecosystem module map */}
      <Section labelledBy="h-ecosystem">
        <SectionHead eyebrow={h.ecosystem.eyebrow} title={h.ecosystem.title} lead={h.ecosystem.lead} id="h-ecosystem" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {moduleGroups.map(g => {
            const dark = g.id === 'data';
            return (
              <div key={g.id} className={`flex flex-col rounded-xl p-5 ring-1 ${dark ? 'bg-navy text-white ring-navy' : 'bg-white ring-slate-200'}`}>
                <h3 className={`font-display text-[16px] font-bold ${dark ? 'text-white' : 'text-ink'}`}>{c.ui.groups[g.id].title}</h3>
                <p className={`mt-1 text-[13px] leading-snug ${dark ? 'text-white/60' : 'text-ink-soft'}`}>{c.ui.groups[g.id].desc}</p>
                <ul className="mt-4 space-y-1">
                  {g.keys.map(k => (
                    <li key={k}><Link to={path(`solution:${k}`)} className={`-mx-2 flex items-center gap-2 rounded-md px-2 py-1.5 text-[14px] font-medium ${dark ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'text-ink hover:bg-canvas hover:text-brand'}`}>
                      <SolutionIcon k={k} className={`h-4 w-4 shrink-0 ${dark ? 'text-accent-300' : 'text-brand'}`} />{c.solutions[k].name}</Link></li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 6 · AI-first */}
      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-24" aria-labelledby="h-ai">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div>
              <SectionHead eyebrow={h.ai.eyebrow} title={h.ai.title} lead={h.ai.lead} id="h-ai" light />
              <ul className="-mt-4 space-y-5">
                {h.ai.points.map(p => (
                  <li key={p.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-300"><ShieldCheck className="h-4 w-4" aria-hidden="true" /></span>
                    <span><span className="block font-display text-[16px] font-bold">{p.title}</span><span className="mt-1 block text-[15px] leading-relaxed text-white/70">{p.text}</span></span>
                  </li>
                ))}
              </ul>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {h.ai.stats.map(s => <div key={s.label}><dt className="sr-only">{s.label}</dt><dd className="font-display text-[34px] font-extrabold text-accent-300">{s.value}</dd><dd className="text-[13.5px] leading-snug text-white/65">{s.label}</dd></div>)}
              </dl>
              <div className="mt-9"><LinkButton to={path('ai-agents')} variant="light" arrow>{h.ai.cta}</LinkButton></div>
            </div>
            <div>
              <BrowserFrame dark><ShotFrameImg id="aiAgents" /></BrowserFrame>
              <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {agentKeys.slice(0, 9).map(k => { const a = agentCard(c, k); const I = agentIcons[a.icon]; return (
                  <li key={k}><Link to={path(`agent:${k}`)} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-[13px] text-white/80 ring-1 ring-white/10 hover:bg-white/10 hover:text-white">
                    <I className="h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" /><span className="line-clamp-1">{a.name}</span></Link></li>
                ); })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 7 · Product showcase */}
      <Section labelledBy="h-showcase">
        <SectionHead eyebrow={h.showcase.eyebrow} title={h.showcase.title} lead={h.showcase.lead} id="h-showcase" />
        <ShowcaseTabs tabs={h.showcase.tabs} />
        <div className="mt-20 grid items-center gap-10 rounded-2xl bg-canvas p-6 ring-1 ring-slate-200 sm:p-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-display text-2xl font-bold text-ink">{h.showcase.mobileTitle}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">{h.showcase.mobileText}</p>
            <div className="mt-6"><TextLink to={path('solution:mobile')}>{c.solutions.mobile.name}</TextLink></div>
          </div>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {mobileShots.map(id => <li key={id}><PhoneFrame className="max-w-[180px]"><MobileImg id={id} /></PhoneFrame></li>)}
          </ul>
        </div>
      </Section>

      {/* Before / after workflow */}
      <Section tone="canvas" labelledBy="h-workflow">
        <SectionHead eyebrow={h.workflow.eyebrow} title={h.workflow.title} id="h-workflow" />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-[18px] font-bold text-ink-muted"><Clock className="h-5 w-5" aria-hidden="true" />{h.workflow.beforeTitle}</h3>
            <ol className="mt-5 space-y-4">
              {h.workflow.before.map((s, i) => <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-ink-muted"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[12px] font-bold text-slate-500"><X className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">{i + 1}</span></span>{s}</li>)}
            </ol>
          </div>
          <div className="rounded-xl bg-white p-6 ring-2 ring-brand sm:p-8">
            <h3 className="flex items-center gap-2 font-display text-[18px] font-bold text-brand"><GitBranch className="h-5 w-5" aria-hidden="true" />{h.workflow.afterTitle}</h3>
            <ol className="mt-5 space-y-4">
              {h.workflow.after.map((s, i) => <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-ink"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-700 text-[12px] font-bold text-white"><Check className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">{i + 1}</span></span>{s}</li>)}
            </ol>
          </div>
        </div>
      </Section>

      {/* 8 · Core modules */}
      <Section labelledBy="h-modules">
        <SectionHead eyebrow={h.modules.eyebrow} title={h.modules.title} lead={h.modules.lead} id="h-modules" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.modules.keys.map(k => <li key={k}><SolutionCard k={k} /></li>)}
        </ul>
        <div className="mt-10"><LinkButton to={path('features')} variant="outline" arrow>{c.ui.nav.allFeatures}</LinkButton></div>
      </Section>

      {/* 9 · Industries */}
      <Section tone="canvas" labelledBy="h-industries">
        <SectionHead eyebrow={h.industries.eyebrow} title={h.industries.title} lead={h.industries.lead} id="h-industries" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industryKeys.slice(0, 6).map(k => <li key={k}><IndustryCard k={k} /></li>)}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2">
          {industryKeys.slice(6).map(k => <li key={k}><Link to={path(`industry:${k}`)} className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-ink ring-1 ring-slate-200 hover:text-brand hover:ring-brand/40">{c.industries[k].name}</Link></li>)}
        </ul>
      </Section>

      {/* 10 · Benefits by role */}
      <Section labelledBy="h-benefits">
        <SectionHead eyebrow={h.benefits.eyebrow} title={h.benefits.title} id="h-benefits" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.benefits.items.map((b, i) => { const I = benefitIcons[i % benefitIcons.length]; return <li key={b.title}><IconTile icon={<I className="h-5 w-5" aria-hidden="true" />} title={b.title} text={b.text} /></li>; })}
        </ul>
      </Section>

      {/* 11 · Integrations (real only) */}
      <Section tone="canvas" labelledBy="h-integrations">
        <SectionHead eyebrow={h.integrations.eyebrow} title={h.integrations.title} lead={h.integrations.lead} id="h-integrations" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {h.integrations.items.map(it => (
            <li key={it.title} className="flex h-full flex-col rounded-xl bg-white p-5 ring-1 ring-slate-200">
              <span className="flex items-center justify-between gap-3"><span className="font-display text-[16px] font-bold text-ink">{it.title}</span><StatusBadge status={it.status} /></span>
              <span className="mt-2 text-[14px] leading-relaxed text-ink-muted">{it.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 12 · Security */}
      <Section labelledBy="h-security">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHead eyebrow={h.security.eyebrow} title={h.security.title} lead={h.security.lead} id="h-security" />
            <ul className="-mt-2 grid gap-5 sm:grid-cols-2">
              {h.security.items.map((it, i) => { const I = securityIcons[i % securityIcons.length]; return (
                <li key={it.title}><I className="h-5 w-5 text-brand" aria-hidden="true" /><h3 className="mt-2 font-display text-[16px] font-bold text-ink">{it.title}</h3><p className="mt-1 text-[14.5px] leading-relaxed text-ink-muted">{it.text}</p></li>
              ); })}
            </ul>
            <div className="mt-8"><TextLink to={path('security')}>{h.security.cta}</TextLink></div>
          </div>
          <ShotFrame id="securitySettings" sizes="(min-width: 1024px) 640px, 100vw" />
        </div>
      </Section>

      {/* 13 · Customer stories */}
      {stories.length > 0 && (
        <Section tone="canvas" labelledBy="h-stories">
          <SectionHead eyebrow={h.stories.eyebrow} title={h.stories.title} id="h-stories" />
          <ul className="grid gap-5 md:grid-cols-3">{stories.map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
          <div className="mt-10"><TextLink to={path('customers')}>{h.trusted.more}</TextLink></div>
        </Section>
      )}

      {/* 14 · Pricing teaser */}
      <Section labelledBy="h-pricing">
        <SectionHead eyebrow={h.pricing.eyebrow} title={h.pricing.title} lead={h.pricing.note} id="h-pricing" />
        <div className="grid gap-5 md:grid-cols-2">
          {[h.pricing.saas, h.pricing.onprem].map((p, i) => (
            <div key={p.title} className={`flex flex-col rounded-xl p-7 ring-1 ${i === 0 ? 'bg-white ring-slate-200' : 'bg-navy text-white ring-navy'}`}>
              <h3 className={`font-display text-[21px] font-bold ${i === 0 ? 'text-ink' : 'text-white'}`}>{p.title}</h3>
              <p className={`mt-3 flex-1 text-[15.5px] leading-relaxed ${i === 0 ? 'text-ink-muted' : 'text-white/70'}`}>{p.text}</p>
              <p className={`mt-6 font-display text-[18px] font-bold ${i === 0 ? 'text-brand' : 'text-accent-300'}`}>{c.ui.cta.contactSales}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={path('pricing')} arrow>{h.pricing.cta}</LinkButton>
          <LinkButton to={path('quote')} variant="outline">{c.ui.cta.quote}</LinkButton>
        </div>
      </Section>

      {/* 15 · FAQ */}
      <Section tone="canvas" labelledBy="h-faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="h-faq" className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[38px] sm:leading-[1.15]">{h.faq.title}</h2>
            <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-muted">{h.faq.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to={path('consultation')} event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('pricing')} variant="outline">{h.pricing.cta}</LinkButton>
            </div>
          </div>
          <FaqList faq={h.faq.items} />
        </div>
      </Section>

      {/* 16 · Final CTA */}
      <CtaBand />
    </>
  );
}

/** Image for a frame that is already drawn around it (AI section). */
function ShotFrameImg({ id }: { id: ShotId }) {
  const { c } = useLocale();
  const { width, height } = shotSize(id);
  return <img data-shot="" src={shotSrc(id)} srcSet={shotSrcSet(id)} sizes="(min-width: 1024px) 620px, 100vw" width={width} height={height} alt={c.shots[id].alt} loading="lazy" decoding="async" className="block h-auto w-full" />;
}

function MobileImg({ id }: { id: ShotId }) {
  const { c } = useLocale();
  const { width, height } = shotSize(id);
  return <img data-shot="" src={shotSrc(id)} width={width} height={height} alt={c.shots[id].alt} loading="lazy" decoding="async" className="block h-auto w-full" />;
}
