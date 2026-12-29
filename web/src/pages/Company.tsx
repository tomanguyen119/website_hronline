import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, LayoutGrid, Library, Users, CalendarDays, Check, Cloud, Flame, Handshake, HeartHandshake, Lightbulb, Mail, MapPin, Phone, Quote, Scale, Target, UsersRound } from 'lucide-react';
import { type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { site, telHref } from '../config/site';
import { Container, LinkButton, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { SingleShot } from '../components/shots/RealShot';
import { CtaBand } from '../components/CtaBand';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TocDesktop, TocMobile } from '../components/content/ReadingKit';
import { editorial, headingIds } from '../components/content/strings';
import { BrandGlow, BrandSwoosh, BrandWaves } from '../components/brand/Wave';
import { knowledgeLinks } from '../components/knowledgeLinks';
import { AccentTail } from '../components/brand/Highlight';

const valueIcons = [Flame, HeartHandshake, Scale, Lightbulb];

/** /gioi-thieu */
export function About({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const a = c.pages.about;
  const t = editorial(locale);
  const { phone, email } = site.contact;
  const facts = [
    { icon: CalendarDays, value: site.legalEntity.productSince, label: t.founded },
    { icon: Building2, value: site.developer, label: t.developer },
    { icon: Cloud, value: t.deploymentValue, label: t.deployment },
    { icon: UsersRound, value: locale === 'vi' ? '1.000+' : '1,000+', label: locale === 'vi' ? 'Doanh nghiệp tin dùng' : 'Businesses using HROnline' },
  ];
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={a.eyebrow} title={a.title} lead={a.lead} accent={locale === 'vi' ? 'vươn ra thế giới' : 'ready for the world'}
        aside={<SingleShot shot="core-hr/reports/01-tong-quan" priority zoom={{ x: 0.2, y: 0.02, w: 0.8, h: 0.66 }} />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton to={`${path('demo')}?source=about`} size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('product')} variant="outline" size="lg">{c.ui.nav.productOverview}</LinkButton>
        </div>
      </PageHero>

      <section aria-label={t.facts} className="relative bg-white py-8 sm:py-10">
        <Container>
          <ul className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-2 shadow-card ring-1 ring-line sm:gap-0 sm:p-0 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {facts.map(({ icon: I, value, label }) => (
              <li key={label} className={`flex items-center gap-4 px-3 py-5 sm:px-6 sm:py-7 lg:px-7`}>
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 sm:flex"><I className="h-5 w-5" aria-hidden="true" /></span>
                <div className="flex min-w-0 flex-col-reverse">
                  <span className="mt-0.5 text-[13px] font-medium text-ink-muted">{label}</span>
                  <span className="break-words text-[20px] font-bold leading-tight tracking-tight text-ink sm:text-[22px]">{value}</span>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {site.founder.photo && (
        <Section tone="tint" labelledBy="h-founder">
          <div className="grid items-center gap-10 lg:grid-cols-[400px_1fr] lg:gap-16">
            <img src={site.founder.photo} srcSet={`${site.founder.photo.replace('-800.webp', '-400.webp')} 400w, ${site.founder.photo} 800w`} sizes="(min-width: 1024px) 400px, 90vw" width={800} height={800} alt={site.founder.name} loading="lazy"
              className="mx-auto aspect-square w-full max-w-[400px] rounded-3xl border border-line object-cover shadow-lift" />
            <figure>
              <p className="mb-4 inline-flex items-center gap-2 text-eyebrow font-semibold uppercase text-accent-700"><span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />{locale === 'vi' ? 'Nhà sáng lập' : 'Founder'}</p>
              <h2 id="h-founder" className="text-h2 font-bold text-ink">{site.founder.name}</h2>
              <p className="mt-1 text-[16px] font-medium text-ink-muted">{site.founder.title[locale]} · HROnline</p>
              <Quote className="mt-8 h-8 w-8 text-brand-300" aria-hidden="true" />
              <blockquote className="mt-3 text-[19px] font-medium leading-[1.6] tracking-[-0.01em] text-ink sm:text-[22px]">{site.founder.quote[locale]}</blockquote>
              <figcaption className="sr-only">{site.founder.name} – {site.founder.title[locale]}</figcaption>
            </figure>
          </div>
        </Section>
      )}

      <Section labelledBy="h-story">
        <SectionHead title={a.storyTitle} id="h-story" />
        {/* Timeline: vertical on phones, horizontal rail from lg. */}
        <ol className="relative grid gap-0 lg:grid-cols-6 lg:gap-5">
          <span className="absolute bottom-3 left-[10px] top-3 w-[3px] rounded-full bg-gradient-to-b from-brand-600 to-accent-500 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[10px] lg:h-[3px] lg:w-auto lg:bg-gradient-to-r" aria-hidden="true" />
          {a.timeline.map((s, i) => {
            const now = i === a.timeline.length - 1;
            return (
              <li key={s.year} className="relative pb-8 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10">
                <span className={`absolute left-0 top-0.5 h-[23px] w-[23px] rounded-full border-[5px] ring-4 ring-white lg:top-0 ${now ? 'border-accent-500 bg-white shadow-glow' : 'border-brand-100 bg-brand-600'}`} aria-hidden="true" />
                <p className={`text-[26px] font-extrabold leading-none tracking-tight ${now ? 'text-accent-700' : 'text-brand-600'}`}>{s.year}</p>
                <h3 className="mt-2 text-[16.5px] font-bold leading-snug text-ink">{s.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <WhatWeBuild />

      <section className="bg-brand-gradient-soft py-16 sm:py-24" aria-labelledby="h-vision">
        <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-brand-gradient-dark p-8 pb-24 text-white shadow-float sm:p-10 sm:pb-28">
            <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-20 sm:h-24" />
            <BrandSwoosh tone="dark" className="absolute -right-8 top-4 w-40 opacity-30" />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25"><Target className="h-6 w-6 text-accent-200" aria-hidden="true" /></span>
              <h2 id="h-vision" className="mt-5 text-[26px] font-bold tracking-tight sm:text-[30px]">{a.visionTitle}</h2>
              <p className="mt-4 text-[20px] font-semibold leading-relaxed text-white/90 sm:text-[24px]">{a.vision}</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-brand-100 sm:p-10">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient-vivid" />
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" /></span>
            <h2 className="mt-5 text-[26px] font-bold tracking-tight text-ink sm:text-[30px]">{a.missionTitle}</h2>
            <ul className="mt-5 space-y-3">
              {a.mission.map((m, i) => (
                <li key={m} className="flex gap-4 rounded-xl bg-canvas px-4 py-3.5 text-[16px] leading-relaxed text-ink ring-1 ring-brand-100/70">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-[12px] font-extrabold tabular-nums text-white" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{m}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Container>
      </section>

      <Section labelledBy="h-values">
        <SectionHead title={a.valuesTitle} id="h-values" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => {
            const I = valueIcons[i % valueIcons.length];
            return (
              <li key={v.title} className="group h-full rounded-2xl bg-white p-6 shadow-card ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-float hover:ring-brand-300 motion-reduce:transform-none">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><I className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-5 text-[18px] font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{v.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-24" aria-labelledby="h-awards">
        <BrandGlow className="opacity-50" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 id="h-awards" className="text-[28px] font-bold tracking-tight sm:text-[36px]"><AccentTail text={a.awardsTitle} words={2} light /></h2>
              <ul className="mt-8 space-y-3">
                {a.awards.map(w => (
                  <li key={w} className="flex items-center gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/15 backdrop-blur-sm transition hover:ring-accent-300/50 sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient-vivid text-white shadow-glow"><Award className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="text-[15.5px] font-medium leading-snug">{w}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] leading-relaxed text-white/70">{a.awardsNote}</p>
            </div>
            <div>
              <h2 className="text-[28px] font-bold tracking-tight sm:text-[36px]"><AccentTail text={a.companyTitle} words={2} light /></h2>
              <p className="mt-8 text-[18px] font-bold">{locale === 'vi' ? site.legalEntity.name : site.legalEntity.nameEn}</p>
              <ul className="mt-5 space-y-3.5">{site.offices.map(o => <li key={o.vi} className="flex gap-3 text-[15px] leading-relaxed text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{o[locale]}</li>)}</ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={telHref(phone)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-brand-800 shadow-glow hover:bg-brand-50"><Phone className="h-4 w-4" aria-hidden="true" />{t.hotline} {phone}</a>
                <a href={`mailto:${email}`} className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-[15px] font-semibold text-white ring-1 ring-white/30 hover:bg-white/10"><Mail className="h-4 w-4" aria-hidden="true" />{email}</a>
              </div>
              <p className="mt-8 text-[14px] text-white/70">{c.ui.footer.poweredBy} <span className="font-semibold text-white">{site.developer}</span></p>
            </div>
          </div>
        </Container>
      </section>
      <PartnerBand />
      <CtaBand />
    </>
  );
}

/** What HROnline builds: the platform, the knowledge centre and the implementation team. Texts inline (About only). */
function WhatWeBuild() {
  const { locale, path } = useLocale();
  const vi = locale === 'vi';
  const pillars = [
    { Icon: LayoutGrid, title: vi ? 'Nền tảng nhân sự' : 'The HR platform',
      text: vi ? 'Hồ sơ, hợp đồng, chấm công, ca, đơn từ, tính lương, BHXH, thuế TNCN, tuyển dụng, đào tạo, KPI và quy trình duyệt trên một dữ liệu, có ứng dụng di động cho nhân viên.' : 'Records, contracts, attendance, shifts, requests, payroll, social insurance, PIT, recruitment, training, KPIs and approvals on one data set, with a mobile app for employees.',
      links: [[vi ? 'Tổng quan sản phẩm' : 'Product overview', path('product')], [vi ? 'Tất cả tính năng' : 'All features', path('features')]] },
    { Icon: Library, title: vi ? 'Trung tâm kiến thức' : 'The knowledge centre',
      text: vi ? 'Nơi người làm nhân sự học mỗi ngày: cẩm nang chuyên sâu, biểu mẫu tải về, văn bản luật, công cụ tính và trắc nghiệm, cập nhật theo quy định hiện hành.' : 'Where HR people learn every day: in-depth guides, downloadable templates, the law, calculators and quizzes, kept current with regulations.',
      links: [[vi ? 'Kiến thức nhân sự' : 'HR knowledge hub', path('kc-hub')], [vi ? 'Biểu mẫu' : 'Templates', path('kc-templates')], [vi ? 'Công cụ tính' : 'Calculators', path('kc-tools')]] },
    { Icon: Users, title: vi ? 'Đội ngũ triển khai' : 'The implementation team',
      text: vi ? 'Chuyên viên khảo sát quy trình, cấu hình theo quy chế lương thưởng, chuyển dữ liệu và đào tạo người dùng; triển khai On Cloud hoặc On Premise.' : 'Consultants who map your processes, configure pay policies, migrate data and train users; deployed On Cloud or On Premise.',
      links: [[vi ? 'Bảng giá' : 'Pricing', path('pricing')], [vi ? 'Đăng ký demo' : 'Book a demo', path('demo')]] },
  ] as const;
  return (
    <Section tone="canvas" labelledBy="h-build">
      <SectionHead eyebrow={vi ? 'Chúng tôi xây dựng gì' : 'What we build'} title={vi ? 'Một nền tảng, một nơi học và một đội ngũ đồng hành' : 'One platform, one place to learn, one team beside you'} id="h-build" />
      <ul className="grid gap-5 lg:grid-cols-3">
        {pillars.map(({ Icon, title, text, links }, i) => (
          <li key={title} className={`flex h-full flex-col rounded-2xl border p-7 shadow-card ${i === 1 ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}>
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${i === 1 ? 'bg-white/10 text-accent-300 ring-1 ring-white/20' : 'bg-brand-100 text-brand-700'}`} aria-hidden="true"><Icon className="h-6 w-6" /></span>
            <h3 className={`mt-5 text-[20px] font-bold ${i === 1 ? 'text-white' : 'text-ink'}`}>{title}</h3>
            <p className={`mt-2 flex-1 text-[15px] leading-relaxed ${i === 1 ? 'text-white/80' : 'text-ink-muted'}`}>{text}</p>
            <ul className={`mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 ${i === 1 ? 'border-white/15' : 'border-line'}`}>
              {links.map(([label, to]) => <li key={to}><Link to={to} className={`inline-flex min-h-[44px] items-center gap-1 text-[14.5px] font-semibold underline-offset-4 hover:underline ${i === 1 ? 'text-accent-300' : 'text-brand-700'}`}>{label}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link></li>)}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Small band pointing to the partner programme (/doi-tac). Texts inline: About does not load the pricing section. */
function PartnerBand() {
  const { locale, path } = useLocale();
  const t = locale === 'vi'
    ? { title: 'Trở thành đối tác của HROnline', text: 'Giới thiệu khách hàng, làm cộng tác viên hoặc đại lý triển khai – có đào tạo, tài khoản demo và đội ngũ HROnline hỗ trợ.', cta: 'Tìm hiểu chương trình đối tác' }
    : { title: 'Become an HROnline partner', text: 'Refer customers, work as a sales associate or become an implementation partner – with training, a demo account and the HROnline team behind you.', cta: 'Explore the partner programme' };
  return (
    <section className="bg-white py-12 sm:py-16" aria-labelledby="h-partner-band">
      <Container>
        <div className="flex flex-col gap-6 rounded-2xl border border-line bg-tint p-6 shadow-card sm:p-8 md:flex-row md:items-center">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-brand-100 md:flex" aria-hidden="true"><Handshake className="h-6 w-6" /></span>
          <div className="min-w-0 flex-1">
            <h2 id="h-partner-band" className="text-h3 font-bold text-ink">{t.title}</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{t.text}</p>
          </div>
          <LinkButton to={path('partners')} variant="outline" arrow className="shrink-0">{t.cta}</LinkButton>
        </div>
      </Container>
    </section>
  );
}

/** Legal page: numbered sections, sticky contents on desktop, collapsible on mobile, ~70ch measure. */
export function Privacy({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const l = c.legal;
  const t = editorial(locale);
  const titles = l.sections.map(s => s.title.replace(/^\d+[.)]\s*/, ''));
  const ids = headingIds(titles);
  const toc = titles.map((text, i) => ({ id: ids[i], text }));
  const { phone, email } = site.contact;
  return (
    <>
      <header className="relative overflow-hidden bg-brand-gradient-soft pb-16 pt-8 sm:pb-24 sm:pt-10">
        <BrandGlow className="opacity-50" />
        <BrandWaves className="absolute inset-x-0 bottom-0 h-14 sm:h-20" />
        <Container className="relative">
          <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
          <h1 className="max-w-[22ch] text-[30px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[44px]">{l.title}</h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-ink-muted sm:text-[18px]">{l.intro}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-sm ring-1 ring-brand-100">
            <CalendarDays className="h-4 w-4 text-brand-600" aria-hidden="true" />{l.updatedLabel}: <span className="font-mono text-ink">{site.consentVersion}</span>
          </p>
        </Container>
      </header>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-28"><TocDesktop items={toc} title={t.contents} /></div>
          </aside>
          <div className="min-w-0 max-w-[720px]">
            <div className="mb-10"><TocMobile items={toc} title={t.contents} count={locale === 'vi' ? `${toc.length} mục` : `${toc.length} sections`} /></div>
            {l.sections.map((s, i) => (
              <section key={s.title} aria-labelledby={ids[i]} className="border-t border-slate-200 py-9 first:border-t-0 first:pt-0">
                <h2 id={ids[i]} className="flex scroll-mt-28 gap-3 text-[21px] font-bold leading-snug text-ink sm:text-[24px]">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-[14px] font-extrabold tabular-nums text-white" aria-hidden="true">{i + 1}</span>
                  <span>{titles[i]}</span>
                </h2>
                <div className="sm:pl-11">
                  {s.paragraphs?.map(p => <p key={p} className="mt-4 text-[16.5px] leading-[1.8] text-slate-800">{p}</p>)}
                  {s.items && (
                    <ul className="mt-4 space-y-3">
                      {s.items.map(it => <li key={it} className="relative pl-6 text-[16.5px] leading-[1.75] text-slate-800"><span className="absolute left-0.5 top-[0.72em] h-1.5 w-1.5 rounded-full bg-accent-600" aria-hidden="true" />{it}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
            <aside className="mt-6 rounded-2xl bg-brand-gradient-soft p-6 ring-1 ring-brand-100 sm:p-8" aria-label={t.legalContact}>
              <p className="text-[18px] font-bold text-ink">{t.legalContact}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{t.legalContactText}</p>
              <p className="mt-1 text-[14px] text-ink-soft">{locale === 'vi' ? site.legalEntity.name : site.legalEntity.nameEn}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={telHref(phone)} className="inline-flex h-11 items-center gap-2 btn-gradient rounded-xl px-5 text-[15px] font-semibold text-white shadow-glow"><Phone className="h-4 w-4" aria-hidden="true" />{t.hotline} {phone}</a>
                <a href={`mailto:${email}`} className="inline-flex h-11 items-center gap-2 rounded-xl border border-brand-300 bg-white px-5 text-[15px] font-semibold text-brand-700 hover:bg-brand-50"><Mail className="h-4 w-4" aria-hidden="true" />{email}</a>
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </>
  );
}

export function NotFound() {
  const { c, locale, path } = useLocale();
  // The content list plus the two most-used knowledge sections (templates, calculators), so the grid is 3 × 2.
  const kc = knowledgeLinks(locale).filter(k => k.key === 'templates' || k.key === 'tools');
  const links = [...c.pages.notFoundLinks, ...kc.map(k => k.id)];
  const label = (id: string) => kc.find(k => k.id === id)?.label ?? (id === 'features' ? c.ui.nav.allFeatures : id === 'pricing' ? c.ui.nav.pricing : id === 'insights' ? c.ui.nav.insights : c.ui.nav.contact);
  return (
    <section className="relative overflow-hidden bg-brand-gradient-soft">
      <BrandGlow />
      <BrandWaves className="absolute inset-x-0 bottom-0 h-20 sm:h-28" />
      <Container className="relative py-20 pb-28 text-center sm:py-28 sm:pb-36">
        <p className="text-[88px] font-extrabold leading-none tracking-tight sm:text-[120px]"><span className="text-brand-600">404</span></p>
        <h1 className="mt-4 text-[28px] font-bold text-ink sm:text-[36px]">{c.ui.notFound.title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-[17px] text-ink-muted">{c.ui.notFound.text}</p>
        <div className="mt-8"><LinkButton to={path('home')} size="lg" >{c.ui.cta.backHome}</LinkButton></div>
        <p className="mt-12 text-[12.5px] font-bold uppercase tracking-[0.14em] text-accent-700">{c.ui.notFound.suggest}</p>
        <ul className="mx-auto mt-4 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map(id => (
            <li key={id}>
              <Link to={path(id)} className="group flex min-h-[56px] items-center justify-between rounded-xl bg-white px-5 text-left text-[15.5px] font-semibold text-ink shadow-card ring-1 ring-brand-100 transition hover:text-brand-700 hover:ring-brand-300">
                {label(id)}<ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
