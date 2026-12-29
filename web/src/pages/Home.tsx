import { useLocale } from '../i18n/context';
import { FaqList, LinkButton, Section } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { HeroCallback, HomeHero } from '../components/home/HomeHero';
import { LogoMarquee } from '../components/home/LogoMarquee';
import { AiBand, MobileAppBand, ModulesShowcase, PainsBand, ProofBand, Spotlights, StartSteps } from '../components/home/sections';

/**
 * Home: hero → call-back card → customer logos → pains (with what changes) → three spotlights + CTA → modules with real screens → mobile app →
 * three steps to start (free data migration) → AI Agents → stories + founder → FAQ → closing CTA.
 * A consultation path sits in the hero, the call-back card, the start steps, the AI band, the FAQ and the closing band.
 */
export function Home() {
  const { c, path } = useLocale();
  const h = c.pages.home;

  return (
    <>
      <HomeHero />
      <HeroCallback />
      <LogoMarquee moreLabel={h.trusted.more} />
      <PainsBand />
      <Spotlights />
      <ModulesShowcase />
      <MobileAppBand />
      <StartSteps />
      <AiBand />
      <ProofBand />

      <Section labelledBy="h-faq">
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

      <CtaBand />
    </>
  );
}
