import { Gift } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { CheckList, Container, Eyebrow, LinkButton } from './ui';
import { BrandWaves } from './brand/Wave';

/** The real promotion (site.promo), shown only while promoActive(). Used on the pricing and partner pages; texts from pages.home.promo (core). */
export function PromoCard({ title, eyebrow }: { title: string; eyebrow?: string }) {
  const { c, path } = useLocale();
  const h = c.pages.home.promo;
  return (
    <section className="bg-white py-10 sm:py-20" aria-labelledby="h-promo">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-accent-200 bg-mint">
          <BrandWaves className="absolute inset-x-0 bottom-0 h-14 sm:h-24" />
          <div className="relative grid items-center gap-5 p-5 pb-8 sm:gap-8 sm:p-10 lg:grid-cols-[auto_1fr_auto]">
            <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-white text-accent-700 shadow-card lg:flex" aria-hidden="true"><Gift className="h-7 w-7" /></span>
            <div>
              <Eyebrow>{eyebrow ?? h.eyebrow}</Eyebrow>
              <h2 id="h-promo" className="text-h2 font-bold text-ink">{title}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">{h.text}</p>
              <CheckList items={h.conditions} className="mt-4 sm:mt-5" />
              <p className="mt-3 text-[13.5px] text-ink-muted sm:mt-4">{h.note}</p>
            </div>
            <LinkButton to={`${path('consultation')}?promo=free-1-year`} size="lg" event="click_promo" arrow>{h.cta}</LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
