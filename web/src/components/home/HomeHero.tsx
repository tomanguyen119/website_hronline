import { Link } from 'react-router-dom';
import { ArrowRight, Check, Gift } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { promoActive } from '../../config/site';
import { track } from '../../lib/analytics';
import { Container, LinkButton } from '../ui';
import { AccentTail } from '../brand/Highlight';
import { HeroScene } from './HeroScene';

/** Layered brand field: navy → primary blue → teal, soft wave swooshes (brand sheet motif). Decorative only. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(118deg,#0B2545_0%,#0D2E58_32%,#16508F_58%,#2878C8_82%,#1A9FB0_100%)]" />
      <div className="absolute -right-[12%] -top-[30%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(20,187,166,.42),transparent)]" />
      <div className="absolute -bottom-[25%] right-[8%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(0,169,157,.35),transparent)]" />
      <div className="absolute -left-[10%] top-[10%] h-[70%] w-[45%] rounded-full bg-[radial-gradient(closest-side,rgba(40,120,200,.28),transparent)]" />
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_30%_20%,black_10%,transparent_65%)]" />
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" focusable="false">
        <defs>
          <linearGradient id="hw1" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#2878C8" stopOpacity="0" /><stop offset=".55" stopColor="#5AA2DD" stopOpacity=".35" /><stop offset="1" stopColor="#14BBA6" stopOpacity=".55" /></linearGradient>
          <linearGradient id="hw2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#14BBA6" stopOpacity="0" /><stop offset="1" stopColor="#14BBA6" stopOpacity=".35" /></linearGradient>
        </defs>
        <path d="M-40 560C260 470 520 640 820 560S1240 330 1500 360V760H-40Z" fill="url(#hw2)" opacity=".7" />
        <path d="M-40 640C300 560 600 700 900 630S1300 470 1500 500V760H-40Z" fill="url(#hw1)" opacity=".6" />
        <path d="M560 760C760 600 980 520 1180 430S1420 250 1520 150" fill="none" stroke="url(#hw2)" strokeWidth="90" strokeLinecap="round" opacity=".35" />
        <path d="M-60 470C280 400 560 560 860 480S1260 250 1500 270" fill="none" stroke="url(#hw1)" strokeWidth="2" />
        <path d="M-60 520C300 450 600 600 900 520S1280 310 1500 320" fill="none" stroke="url(#hw1)" strokeWidth="1.2" opacity=".6" />
      </svg>
    </div>
  );
}

export function HomeHero() {
  const { c, path } = useLocale();
  const h = c.pages.home.hero;
  const promoHref = `${path('consultation')}?promo=free-1-year`;
  return (
    <section aria-labelledby="h-hero" className="relative -mt-[69px] overflow-hidden bg-navy pt-[69px] text-white">
      <HeroBackdrop />
      <Container className="relative grid items-center gap-12 pb-24 pt-10 sm:pb-28 sm:pt-14 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-8 lg:pb-28 lg:pt-14 xl:gap-12">
        <div className="max-w-[620px]">
          <p className={`${promoActive() ? 'sm:hidden' : ''} inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-[12.5px] font-medium ring-1 ring-inset ring-white/25`}>{h.eyebrow}</p>
          {promoActive() && (
            <Link to={promoHref} onClick={() => track('click_promo', { placement: 'hero_chip' })}
              className="group hidden max-w-full sm:inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/15 sm:text-[13.5px]">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-300 text-navy"><Gift className="h-3.5 w-3.5" aria-hidden="true" /></span>
              <span className="min-w-0">{h.promoChip}<span className="hidden text-white/75 sm:inline"> · {h.promoUntil}</span></span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
          <h1 id="h-hero" className="mt-7 text-[clamp(2.1rem,1.3rem+2.9vw,3.45rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
            <AccentTail text={h.title} accent={h.accent} light />
          </h1>
          <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/85 sm:text-[18.5px]">{h.lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3 max-[359px]:[&>a]:w-full">
            <LinkButton to={path('consultation')} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
            <LinkButton to={path('demo')} variant="white" size="lg" event="click_demo" className="!border-white/60">{c.ui.cta.demo}</LinkButton>
          </div>
          <ul className="mt-9 grid gap-2.5 text-[14px] text-white/85 sm:text-[14.5px]">
            {h.points.map(p => <li key={p} className="flex items-start gap-2.5"><span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-300/25 text-accent-300"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}
          </ul>
        </div>
        <div className="min-w-0 lg:-mr-10 xl:-mr-20"><HeroScene /></div>
      </Container>
      {/* Wave hand-off into the white logo band */}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] block h-12 w-full sm:h-16">
        <path d="M0 48C240 16 480 8 720 30s480 48 720 10v40H0Z" fill="#fff" />
      </svg>
    </section>
  );
}
