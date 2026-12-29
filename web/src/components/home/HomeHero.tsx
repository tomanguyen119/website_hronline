import { Check, MapPin, PhoneCall, Sparkles } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { site, telHref } from '../../config/site';
import { track } from '../../lib/analytics';
import { CallbackForm } from '../CallbackForm';
import { Container, LinkButton } from '../ui';
import { AccentTail } from '../brand/Highlight';
import { ShotDuo } from '../shots/RealShot';
import { homeHeroShots } from '../shots/heroShots';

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
  return (
    <section aria-labelledby="h-hero" className="relative -mt-[69px] overflow-hidden bg-navy pt-[69px] text-white">
      <HeroBackdrop />
      <Container className="relative grid items-center gap-12 pb-32 pt-10 sm:pb-36 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-8 lg:pb-40 lg:pt-12 xl:gap-12">
        <div className="max-w-[620px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-2 pr-3.5 text-[12.5px] font-medium ring-1 ring-inset ring-white/25">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-300/25 text-accent-200" aria-hidden="true"><Sparkles className="h-3 w-3" /></span>{h.eyebrow}
          </p>
          <h1 id="h-hero" className="mt-6 text-[clamp(2.1rem,1.3rem+2.9vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
            <AccentTail text={h.title} accent={h.accent} light />
          </h1>
          <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-white/85 sm:text-[18px]">{h.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 max-[359px]:[&>a]:w-full">
            <LinkButton to={path('consultation')} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
            <LinkButton to={path('demo')} variant="white" size="lg" event="click_demo" className="!border-white/60">{c.ui.cta.demo}</LinkButton>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-[14px] text-white/85 sm:text-[14.5px]">
            {h.points.map(p => <li key={p} className="flex items-center gap-2"><span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-300/25 text-accent-300"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}
          </ul>
        </div>
        <div className="min-w-0 lg:-mr-6 xl:-mr-14">
          <ShotDuo spec={homeHeroShots} priority dark chips={
            <p aria-hidden="true" className="absolute -left-4 bottom-[4%] hidden items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-3.5 text-[12.5px] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(3,14,32,.6)] ring-1 ring-black/5 lg:inline-flex xl:-left-8">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint text-accent-700"><MapPin className="h-3.5 w-3.5" /></span>{h.chip}
            </p>} />
        </div>
      </Container>
      {/* Wave hand-off into the white logo band */}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] block h-12 w-full sm:h-16">
        <path d="M0 48C240 16 480 8 720 30s480 48 720 10v40H0Z" fill="#fff" />
      </svg>
    </section>
  );
}

/** Call-back card that overlaps the bottom of the hero: the shortest path to "Liên hệ tư vấn" (name + phone). */
export function HeroCallback() {
  const { c } = useLocale();
  const h = c.pages.home.callback;
  const phone = site.contact.phone;
  return (
    <div className="relative z-10 -mt-24 sm:-mt-28 lg:-mt-32">
      <Container>
        <div className="mx-auto grid max-w-[1080px] items-center gap-5 rounded-3xl bg-white p-5 shadow-[0_0_0_1px_rgba(11,37,69,.06),0_24px_60px_-24px_rgba(11,37,69,.45)] sm:p-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8 lg:p-8">
          <div className="flex gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient-vivid text-white sm:flex" aria-hidden="true"><PhoneCall className="h-5 w-5" /></span>
            <div>
              <h2 id="h-callback" className="text-[19px] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[21px]">{h.title}</h2>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{h.text}</p>
              {phone && <p className="mt-2 text-[14px] text-ink-muted">{h.or} <a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'home_callback' })} className="-my-3 inline-flex min-h-[44px] items-center font-semibold text-brand-700 hover:underline">{phone}</a></p>}
            </div>
          </div>
          <CallbackForm placement="home_hero" tone="light" title={null} label={h.title} bare />
        </div>
      </Container>
    </div>
  );
}
