import { ArrowLeftRight } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { campaignActive, campaignUntil, site } from '../config/site';
import { CheckList, Container, Eyebrow, LinkButton } from './ui';

/**
 * The data-migration campaign (site.campaigns.dataMigration), shown next to the promo on the home, pricing and core-HR pages.
 * Texts from pages.home.migration (core). Renders nothing once the campaign has ended.
 */
export function MigrationCard({ className = 'py-10 sm:py-20', placement }: { className?: string; placement: string }) {
  const { c, locale, path } = useLocale();
  const camp = site.campaigns.dataMigration;
  if (!campaignActive(camp)) return null;
  const h = c.pages.home.migration;
  const until = campaignUntil(camp, locale);
  return (
    <section className={`bg-white ${className}`} aria-labelledby={`h-migration-${placement}`} data-testid="migration-card">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-tint">
          <div className="relative grid items-center gap-5 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[auto_1fr_auto]">
            <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-card lg:flex" aria-hidden="true"><ArrowLeftRight className="h-7 w-7" /></span>
            <div className="min-w-0">
              <Eyebrow>{h.eyebrow}{until && <span className="normal-case tracking-normal"> · {until}</span>}</Eyebrow>
              <h2 id={`h-migration-${placement}`} className="text-h2 font-bold text-ink">{h.title}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">{h.text}</p>
              <CheckList items={h.points} className="mt-4 sm:mt-5" />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <LinkButton to={path('migration')} size="lg" event={`click_campaign_${placement}`} arrow>{h.more}</LinkButton>
              <LinkButton to={`${path('consultation')}?campaign=${camp.key}`} size="lg" variant="outline" event="click_campaign_register">{h.cta}</LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
