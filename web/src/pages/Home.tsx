import { useLocale } from '../i18n/context';
import { promoActive } from '../config/site';
import { FaqList, LinkButton, Section, SectionHead, TextLink } from '../components/ui';
import { StoryCard } from '../components/cards';
import { CtaBand } from '../components/CtaBand';
import { HomeHero } from '../components/home/HomeHero';
import { MigrationCard } from '../components/MigrationCard';
import { LogoMarquee } from '../components/home/LogoMarquee';
import { FounderEditorial, KnowledgeCards, ModulesBento, PainsBand, PromoBand, WhyBand, MobileAppBand } from '../components/home/sections';

export function Home() {
  const { c, path } = useLocale();
  const h = c.pages.home;
  const stories = h.stories.keys.filter(k => c.stories?.[k]);

  return (
    <>
      {/* 1 · Hero (header sits transparently over it) */}
      <HomeHero />
      {/* 2 · Customer logos – all existing logos, original colours */}
      <LogoMarquee moreLabel={h.trusted.more} />
      {/* 3 · Real pains */}
      <PainsBand />
      {/* 4 · Modules bento */}
      <ModulesBento />
      {/* 5 · Why HROnline (the dark band) */}
      <WhyBand />

      <MobileAppBand />
      {/* 6 · Knowledge centre */}
      <KnowledgeCards />
      {/* 7 · Promo */}
      {promoActive() && <PromoBand />}
      {/* 7b · Data-migration campaign (site.campaigns.dataMigration) */}
      <MigrationCard placement="home" className={promoActive() ? 'pb-20 sm:pb-28' : undefined} />
      {/* 8 · Founder + awards */}
      <FounderEditorial />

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
