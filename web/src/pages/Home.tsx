import { Link } from 'react-router-dom';
import { customerLogos } from '../content/customerLogos';
import { ArrowRight, Award, Check, Cloud, GitBranch, Gift, Quote, Scale, Smartphone } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { promoActive, site } from '../config/site';
import { Card, CheckList, Container, Eyebrow, FaqList, IconBox, LinkButton, Section, SectionHead, TextLink } from '../components/ui';
import { BrowserFrame, PhoneFrame } from '../components/Shot';
import { StoryCard } from '../components/cards';
import { SolutionIcon } from '../components/icons';
import { CtaBand } from '../components/CtaBand';
import { BrandWaves } from '../components/brand/Wave';
import { AccentTail } from '../components/brand/Highlight';
import { knowledgeLinks } from '../components/knowledgeLinks';
import { shotSize, shotSrc, shotSrcSet, type ShotId } from '../content/shots';

const whyIcons = [Scale, Cloud, Smartphone, GitBranch];

function Shot({ id, sizes, priority = false }: { id: ShotId; sizes: string; priority?: boolean }) {
  const { c } = useLocale();
  const { width, height } = shotSize(id);
  return (
    <img data-shot="" src={shotSrc(id)} srcSet={shotSrcSet(id)} sizes={sizes} width={width} height={height} alt={c.shots[id].alt}
      {...(priority ? { fetchpriority: 'high' } : { loading: 'lazy' as const })} decoding="async" className="block h-auto w-full" />
  );
}
function MobileShot({ id }: { id: ShotId }) {
  const { c } = useLocale();
  const { width, height } = shotSize(id);
  return <img data-shot="" src={shotSrc(id)} width={width} height={height} alt={c.shots[id].alt} loading="lazy" decoding="async" className="block h-auto w-full" />;
}

export function Home() {
  const { c, locale, path } = useLocale();
  const h = c.pages.home;
  const logos = customerLogos;
  const stories = h.stories.keys.filter(k => c.stories?.[k]);
  const kLinks = knowledgeLinks(locale);
  const kHub = kLinks.find(k => k.key === 'hub');
  const awards = c.pages.about.awards;
  const fd = site.founder;
  const promoHref = `${path('consultation')}?promo=free-1-year`;

  return (
    <>
      {/* 1 · Hero */}
      <section className="relative overflow-hidden bg-white" aria-labelledby="h-hero">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-tint via-brand-50 to-white" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" aria-hidden="true" />
        <Container className="relative pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />{h.hero.eyebrow}
            </p>
            <h1 id="h-hero" className="text-display-xl font-bold text-ink"><AccentTail text={h.hero.title} accent={h.hero.accent} /></h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-muted sm:text-lead">{h.hero.lead}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <LinkButton to={path('consultation')} size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('demo')} variant="outline" size="lg" event="click_demo">{c.ui.cta.demo}</LinkButton>
            </div>
            <ul className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2.5">
              {h.hero.points.map(p => <li key={p} className="inline-flex items-center gap-2 text-[14px] text-ink-muted"><Check className="h-4 w-4 shrink-0 text-accent-700" strokeWidth={2.5} aria-hidden="true" />{p}</li>)}
            </ul>
          </div>
          <div className="relative mx-auto mt-14 max-w-6xl sm:mt-16">
            <BrowserFrame><Shot id="home" sizes="(min-width: 1280px) 1150px, 100vw" priority /></BrowserFrame>
            <div className="absolute -bottom-10 -right-4 hidden w-[180px] lg:block xl:-right-10"><PhoneFrame><MobileShot id="mobileHome" /></PhoneFrame></div>
          </div>
        </Container>
      </section>

      {/* 2 · Customer logos – all existing logos, original colours */}
      <section className="border-y border-line bg-white py-14 sm:py-16" aria-labelledby="h-trusted">
        <Container>
          <h2 id="h-trusted" className="text-center text-[20px] font-semibold tracking-[-0.015em] text-ink sm:text-[22px]">{site.customersClaim[locale]}</h2>
          <ul className="mx-auto mt-9 grid max-w-6xl grid-cols-2 gap-3 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {logos.map(l => (
              <li key={l.file} className="flex h-24 items-center justify-center rounded-xl border border-line bg-white px-3 py-2 sm:h-28">
                <img src={`/images/customers/${l.file}`} width={480} height={240} alt={l.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
          <p className="mt-7 text-center"><Link to={path('customers')} className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-700 hover:underline">{h.trusted.more}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
        </Container>
      </section>

      {/* 3 · Real pains */}
      <Section tone="tint" labelledBy="h-pains">
        <SectionHead eyebrow={h.pains.eyebrow} title={h.pains.title} lead={h.pains.lead} id="h-pains" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {h.pains.items.map((it, i) => (
            <li key={it.title} className="bg-white p-6 sm:p-8">
              <span className="text-[13px] font-semibold tabular-nums text-accent-700">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-h4 font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{it.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4 · Modules */}
      <Section labelledBy="h-modules">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead eyebrow={h.modules.eyebrow} title={h.modules.title} lead={h.modules.lead} id="h-modules" className="!mb-0" />
          <div className="shrink-0 lg:pb-2"><LinkButton to={path('features')} variant="outline" arrow>{c.ui.nav.allFeatures}</LinkButton></div>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.modules.items.map(m => (
            <li key={m.key + m.title}>
              <Card to={path(`solution:${m.key}`)} pad="sm">
                <IconBox><SolutionIcon k={m.key} className="h-5 w-5" /></IconBox>
                <span className="mt-4 text-h4 font-semibold text-ink group-hover:text-brand-700">{m.title}</span>
                <span className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{m.text}</span>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5 · Why HROnline (dark band) */}
      <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby="h-why">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <SectionHead eyebrow={h.why.eyebrow} title={h.why.title} lead={h.why.lead} id="h-why" light />
              <ul className="grid gap-8 sm:grid-cols-2">
                {h.why.items.map((it, i) => { const I = whyIcons[i % whyIcons.length]; return (
                  <li key={it.title}>
                    <IconBox tone="light"><I className="h-5 w-5" /></IconBox>
                    <h3 className="mt-4 text-h4 font-semibold text-white">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{it.text}</p>
                  </li>
                ); })}
              </ul>
            </div>
            <div className="relative">
              <BrowserFrame dark><Shot id="payrollSheet" sizes="(min-width: 1024px) 620px, 100vw" /></BrowserFrame>
              <div className="absolute -bottom-8 -left-6 hidden w-[150px] sm:block"><PhoneFrame><MobileShot id="mobileApprovals" /></PhoneFrame></div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6 · Knowledge centre */}
      {kLinks.length > 0 && (
        <Section labelledBy="h-knowledge">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead eyebrow={h.knowledge.eyebrow} title={h.knowledge.title} lead={h.knowledge.lead} id="h-knowledge" className="!mb-8" />
              {kHub && <LinkButton to={path(kHub.id)} arrow>{h.knowledge.cta}</LinkButton>}
            </div>
            <ul className="grid content-start gap-4 sm:grid-cols-2">
              {kLinks.map(({ key, id, label, desc, Icon }) => (
                <li key={key}>
                  <Card to={path(id)} pad="sm" className="!flex-row items-start gap-4">
                    <IconBox tone="accent"><Icon className="h-5 w-5" /></IconBox>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-h4 font-semibold text-ink group-hover:text-brand-700">{label}<ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" /></span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-ink-muted">{desc}</span>
                    </span>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* 7 · Promo */}
      {promoActive() && (
        <section className="bg-white pb-16 sm:pb-24" aria-labelledby="h-promo">
          <Container>
            <div className="relative overflow-hidden rounded-3xl border border-accent-200 bg-mint">
              <BrandWaves className="absolute inset-x-0 bottom-0 h-28" />
              <div className="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <Eyebrow>{h.promo.eyebrow}</Eyebrow>
                  <h2 id="h-promo" className="text-h2 font-bold text-ink">{h.promo.title}</h2>
                  <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted">{h.promo.text}</p>
                  <CheckList items={h.promo.conditions} className="mt-6" />
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <LinkButton to={promoHref} size="lg" event="click_promo" arrow>{h.promo.cta}</LinkButton>
                    <span className="text-[13.5px] text-ink-muted">{h.promo.note}</span>
                  </div>
                </div>
                <div className="hidden justify-center lg:flex">
                  <div className="relative">
                    <span className="absolute -left-10 top-8 z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-accent-700 shadow-float" aria-hidden="true"><Gift className="h-8 w-8" /></span>
                    <div className="w-[220px] rotate-[4deg]"><PhoneFrame><MobileShot id="mobileCheckin" /></PhoneFrame></div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* 8 · Founder + awards */}
      <Section tone="tint" labelledBy="h-founder">
        <div className="grid items-center gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          {fd.photo && (
            <div className="mx-auto w-full max-w-[360px]">
              <img src={fd.photo} srcSet={`${fd.photo.replace('-800.webp', '-400.webp')} 400w, ${fd.photo} 800w`} sizes="360px" width={800} height={800} alt={fd.name} loading="lazy"
                className="aspect-square w-full rounded-3xl border border-line object-cover shadow-lift" />
            </div>
          )}
          <figure>
            <Eyebrow>{h.founder.eyebrow}</Eyebrow>
            <h2 id="h-founder" className="sr-only">{h.founder.eyebrow}</h2>
            <Quote className="h-9 w-9 text-brand-300" aria-hidden="true" />
            <blockquote className="mt-4 text-[20px] font-medium leading-[1.55] tracking-[-0.015em] text-ink sm:text-[24px]">{fd.quote[locale]}</blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-accent-500" aria-hidden="true" />
              <span className="text-[15.5px]"><span className="font-semibold text-ink">{fd.name}</span><span className="text-ink-muted"> – {fd.title[locale]}</span></span>
            </figcaption>
          </figure>
        </div>
        {awards.length > 0 && (
          <div className="mt-16 border-t border-brand-200/70 pt-10">
            <h3 className="text-center text-eyebrow font-semibold uppercase text-ink-soft">{h.founder.awardsTitle}</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {awards.map(a => <li key={a} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-5 shadow-card"><IconBox tone="accent" size="sm"><Award className="h-[18px] w-[18px]" /></IconBox><span className="text-[15px] font-semibold leading-snug text-ink">{a}</span></li>)}
            </ul>
          </div>
        )}
      </Section>

      {/* 9 · Customer stories */}
      {stories.length > 0 && (
        <Section labelledBy="h-stories">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHead eyebrow={h.stories.eyebrow} title={h.stories.title} id="h-stories" className="!mb-0" />
            <div className="shrink-0 sm:pb-2"><TextLink to={path('customers')}>{h.trusted.more}</TextLink></div>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">{stories.map(k => <li key={k}><StoryCard k={k} /></li>)}</ul>
        </Section>
      )}

      {/* 10 · FAQ */}
      <Section tone="canvas" labelledBy="h-faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="h-faq" className="text-h2 font-bold text-ink">{h.faq.title}</h2>
            <p className="mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-muted">{h.faq.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to={path('consultation')} event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
              <LinkButton to={path('pricing')} variant="outline">{c.ui.nav.pricing}</LinkButton>
            </div>
          </div>
          <FaqList faq={h.faq.items} />
        </div>
      </Section>

      {/* 11 · Final CTA */}
      <CtaBand />
    </>
  );
}
