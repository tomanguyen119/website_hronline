import { Bot, Check, ClipboardCheck, Cloud, FileLock2, History, Info, KeyRound, ListChecks, Minus, Server, Users, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { CtaBand } from '../components/CtaBand';
import { Container, Eyebrow, FaqList, FeatureText, LinkButton, Section, StatusBadge, TextLink, featureKey } from '../components/ui';
import { BrandWaves } from '../components/brand/Wave';
import type { ControlIcon } from '../content/vi/tech';
import { Kicker, ProductHero } from '../components/product/Hero';
import { BandHead, NumberedList, ProcessFlow, bandTitle } from '../components/product/bands';
import { SingleShot } from '../components/shots/RealShot';

const controlIcons: Record<ControlIcon, LucideIcon> = { login: KeyRound, scope: Users, approval: ListChecks, history: History, files: FileLock2, ai: Bot };

function Faq({ title, faq, eyebrow }: { title: string; faq: { q: string; a: string }[]; eyebrow: string }) {
  return (
    <Section labelledBy="h-faq" size="lg">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div><Eyebrow>{eyebrow}</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{title}</h2></div>
        <FaqList faq={faq} />
      </div>
    </Section>
  );
}

/** Navy band shell matching the Home dark bands. */
function Navy({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby={id}>
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" />
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function Security({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const s = c.security;
  const vi = locale === 'vi';
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark>{s.eyebrow}</Kicker>} title={s.title} lead={s.lead}
        // Zoomed on the permission matrix (function rights × data scope) so the ticks read at hero size.
        aside={<SingleShot shot="nocode/permissions/01-nhom-quyen" priority dark zoom={{ x: 0.052, y: 0.02, w: 0.58, h: 0.48 }} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('consultation')}?source=security`} variant="light" size="lg" event="click_consultation" arrow>{c.ui.cta.consult}</LinkButton>
          <LinkButton to={path('architecture')} variant="white" size="lg">{s.architectureLink}</LinkButton>
        </div>
        <p className="mt-7 flex max-w-xl items-start gap-2 text-[13.5px] leading-relaxed text-white/75"><Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{s.note}</p>
      </ProductHero>

      <Section labelledBy="h-risks" size="lg">
        <BandHead id="h-risks" eyebrow={s.risksEyebrow} title={s.risksTitle} lead={s.risksLead} />
        <NumberedList items={s.risks} />
      </Section>

      <Section tone="tint" labelledBy="h-controls" size="lg">
        <BandHead id="h-controls" eyebrow={s.controlsEyebrow} title={s.controlsTitle} lead={s.controlsLead} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {s.controls.map(x => { const I = controlIcons[x.icon]; return (
            <li key={x.title} className="flex flex-col bg-white p-7 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><I className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.015em] text-ink">{x.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{x.text}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">{x.points.map(p => <li key={featureKey(p)} className="flex gap-2.5 text-[14.5px] leading-snug text-ink"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" /><span className="min-w-0"><FeatureText item={p} /></span></li>)}</ul>
            </li>
          ); })}
        </ul>
      </Section>

      <Section labelledBy="h-scope" size="lg">
        <BandHead id="h-scope" eyebrow={s.scopeEyebrow} title={s.scopeTitle} lead={s.scopeLead} />
        <div role="region" aria-labelledby="h-scope" tabIndex={0} className="mt-12 overflow-x-auto rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 lg:mt-16">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead><tr className="border-b-2 border-ink/80 text-eyebrow font-semibold uppercase text-ink-muted">
              <th scope="col" className="py-3 pr-6">{vi ? 'Vai trò' : 'Role'}</th><th scope="col" className="py-3 pr-6">{vi ? 'Thấy và làm' : 'Sees and does'}</th><th scope="col" className="py-3">{vi ? 'Không thấy' : 'Does not see'}</th>
            </tr></thead>
            <tbody>{s.scope.map(r => (
              <tr key={r.role} className="border-b border-line align-top">
                <th scope="row" className="py-5 pr-6 text-[16px] font-semibold text-ink">{r.role}</th>
                <td className="py-5 pr-6 text-ink"><span className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{r.sees}</span></td>
                <td className="py-5 text-ink-muted"><span className="flex gap-2.5"><Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />{r.not}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Section>

      <Navy id="h-law">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Eyebrow light>{s.lawEyebrow}</Eyebrow>
            <h2 id="h-law" className={`${bandTitle} text-white`}>{s.lawTitle}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{s.lawText}</p>
            <p className="mt-6 max-w-lg text-[13.5px] leading-relaxed text-white/75">{s.lawNote}</p>
          </div>
          <ol className="grid gap-px self-start overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10">
            {s.lawPoints.map((p, i) => <li key={p} className="flex gap-5 bg-navy/95 p-6 sm:p-7"><span className="text-[28px] font-bold leading-none tracking-[-0.03em] text-accent-300" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="text-[17px] font-medium leading-snug text-white">{p}</span></li>)}
          </ol>
        </div>
      </Navy>

      <Section labelledBy="h-shared" size="lg">
        <BandHead id="h-shared" eyebrow={s.eyebrow} title={s.sharedTitle} lead={s.sharedLead} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {([[s.vendorTitle, s.vendor, Cloud], [s.customerTitle, s.customer, Server]] as [string, string[], LucideIcon][]).map(([h, xs, I]) => (
            <div key={h} className="rounded-3xl border border-line bg-white p-7 sm:p-8">
              <h3 className="flex items-center gap-3 text-[20px] font-semibold tracking-[-0.015em] text-ink"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><I className="h-5 w-5" aria-hidden="true" /></span>{h}</h3>
              <ul className="mt-6 space-y-3">{xs.map(x => <li key={x} className="flex gap-3 text-[15.5px] leading-relaxed text-ink"><Check className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-8"><TextLink to={path('privacy')}>{s.privacyLink}</TextLink></p>
      </Section>

      <Section tone="tint" labelledBy="h-check" size="lg">
        <BandHead id="h-check" eyebrow={s.checklistEyebrow} title={s.checklistTitle} lead={s.checklistLead} />
        <ol className="mt-12 grid gap-x-10 border-t border-line md:grid-cols-2 lg:mt-16">
          {s.checklist.map((q, i) => <li key={q} className="flex gap-4 border-b border-line py-5"><ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" /><span className="text-[16px] leading-relaxed text-ink"><span className="sr-only">{i + 1}. </span>{q}</span></li>)}
        </ol>
        <div className="mt-10"><LinkButton to={`${path('consultation')}?source=security`} size="lg" arrow>{c.ui.cta.consult}</LinkButton></div>
      </Section>

      <Faq title={s.faqTitle} faq={s.faq} eyebrow={vi ? 'Hỏi đáp' : 'FAQ'} />
      <CtaBand />
    </>
  );
}

export function Architecture({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const a = c.architecture;
  const vi = locale === 'vi';
  return (
    <>
      <ProductHero trail={trailFor(page, locale)} kicker={<Kicker>{a.eyebrow}</Kicker>} title={a.title} lead={a.lead}
        // One employee record seen from every module (360° view): the "one data source" claim of the headline.
        aside={<SingleShot shot="core-hr/employee-360/01-toan-canh" priority zoom={{ x: 0, y: 0, w: 0.605, h: 0.52 }} />}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?source=architecture`} size="lg" event="click_demo" arrow>{c.ui.cta.demo}</LinkButton>
          <LinkButton to={path('security')} variant="outline" size="lg">{a.securityLink}</LinkButton>
        </div>
      </ProductHero>

      <Section labelledBy="h-flow" size="lg">
        <BandHead id="h-flow" eyebrow={a.flowEyebrow} title={a.flowTitle} lead={a.flowLead} />
        <ProcessFlow steps={a.flow} labels={vi ? ['Thao tác', 'Kiểm tra quyền', 'Phê duyệt', 'Cập nhật'] : ['Action', 'Permission check', 'Approval', 'Update']} />
      </Section>

      <Navy id="h-data">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Eyebrow light>{a.dataEyebrow}</Eyebrow>
            <h2 id="h-data" className={`${bandTitle} text-white`}>{a.dataTitle}</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{a.dataLead}</p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2">
            {a.data.map((d, i) => <li key={d.title} className="bg-navy/95 p-6 sm:p-7"><span className="text-[13px] font-semibold text-accent-300">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-3 text-[18px] font-semibold text-white">{d.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-white/80">{d.text}</p></li>)}
          </ol>
        </div>
      </Navy>

      <Section labelledBy="h-deploy" size="lg">
        <BandHead id="h-deploy" eyebrow={a.deployEyebrow} title={a.deployTitle} lead={a.deployLead} />
        <div role="region" aria-labelledby="h-deploy" tabIndex={0} className="mt-12 overflow-x-auto rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 lg:mt-16">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead><tr className="border-b-2 border-ink/80">
              <td className="py-3 pr-6" />
              <th scope="col" className="py-3 pr-6 text-[17px] font-semibold text-ink"><span className="flex items-center gap-2"><Cloud className="h-5 w-5 text-brand-700" aria-hidden="true" />{a.compareHead[1]}</span></th>
              <th scope="col" className="py-3 text-[17px] font-semibold text-ink"><span className="flex items-center gap-2"><Server className="h-5 w-5 text-brand-700" aria-hidden="true" />{a.compareHead[2]}</span></th>
            </tr></thead>
            <tbody>{a.compare.map(r => (
              <tr key={r.label} className="border-b border-line align-top">
                <th scope="row" className="w-[26%] py-5 pr-6 text-[14px] font-semibold uppercase tracking-wide text-ink-muted">{r.label}</th>
                <td className="py-5 pr-6 text-ink">{r.cloud}</td>
                <td className="py-5 text-ink">{r.prem}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-8"><TextLink to={path('pricing')}>{c.ui.nav.pricing}</TextLink></p>
      </Section>

      <Section tone="tint" labelledBy="h-connect" size="lg">
        <BandHead id="h-connect" eyebrow={a.connectEyebrow} title={a.connectTitle} lead={a.connectLead} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {a.connects.map(x => <li key={x.title} className="bg-white p-6"><h3 className="flex flex-wrap items-center gap-2 text-[17px] font-semibold text-ink">{x.title}{x.status && x.status !== 'live' && <StatusBadge status={x.status} />}</h3><p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{x.text}</p></li>)}
        </ul>
        <p className="mt-6 text-[14px] text-ink-muted">{a.connectNote}</p>
      </Section>

      <Section labelledBy="h-eval" size="lg">
        <BandHead id="h-eval" eyebrow={a.evalEyebrow} title={a.evalTitle} lead={a.evalLead} aside={<p className="mt-5"><Link to={path('security')} className="font-semibold text-brand-700 underline-offset-4 hover:underline">{a.securityLink}</Link></p>} />
        <NumberedList items={a.evalSteps} cols={4} />
      </Section>

      <Faq title={a.faqTitle} faq={a.faq} eyebrow={vi ? 'Hỏi đáp' : 'FAQ'} />
      <CtaBand />
    </>
  );
}
