import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Handshake, Lock, Mail, MonitorPlay, Palette, Phone, PhoneCall, UserPlus, Users } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { promoActive, site, telHref } from '../config/site';
import { submitPartner, type PartnerPayload } from '../lib/api';
import { readAttribution } from '../lib/attribution';
import { track } from '../lib/analytics';
import { CheckList, Container, FaqList, Section, SectionHead } from '../components/ui';
import { PageHero } from '../components/PageHero';
import { PromoCard } from '../components/PromoCard';
import type { PartnerType } from '../content/vi/partner';

const partnerTypes: PartnerType[] = ['REFERRAL', 'COLLABORATOR', 'RESELLER'];
const typeIcon: Record<PartnerType, typeof Users> = { REFERRAL: UserPlus, COLLABORATOR: Users, RESELLER: Handshake };
const supportIcons = [GraduationCap, MonitorPlay, Palette, BookOpen];

type Values = {
  type: string; fullName: string; phone: string; email: string; province: string; companyName: string; taxCode: string;
  occupation: string; experience: string; expectedCustomers: string; targets: string; source: string; note: string; consent: boolean; website: string;
};
type Key = keyof Values;
const empty: Values = { type: '', fullName: '', phone: '', email: '', province: '', companyName: '', taxCode: '', occupation: '', experience: '', expectedCustomers: '', targets: '', source: '', note: '', consent: false, website: '' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Vietnamese tax code: 10 digits, or 10 + 3 for a branch (with or without a hyphen). Same rule as PartnerRules.TaxCode. */
const TAX = /^\d{10}(-?\d{3})?$/;
const maxLen: Partial<Record<Key, number>> = { fullName: 120, email: 200, province: 100, companyName: 200, taxCode: 14, targets: 300, note: 2000 };

/** /doi-tac – partner programme: referral, sales associate, reseller; registration posts to our own API only. */
export function Partners({ page }: { page: PageDef }) {
  const { c, locale } = useLocale();
  const t = c.pricing.partner;
  const commission = site.partner.commission;
  const [type, setType] = useState<string>('');
  const formRef = useRef<HTMLDivElement>(null);
  const choose = (k: PartnerType) => {
    setType(k);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestAnimationFrame(() => document.getElementById(`pt-${k}`)?.focus({ preventScroll: true }));
  };
  const commissionRows = commission ? ([['referral', commission.referral], ['collaborator', commission.collaborator], ['reseller', commission.reseller], ['paymentTerms', commission.paymentTerms]] as const).filter(([, v]) => v) : [];
  return (
    <>
      <PageHero trail={trailFor(page, locale)} eyebrow={t.eyebrow} title={t.title} lead={t.lead}
        aside={
          <div className="hidden rounded-3xl border border-line bg-white p-6 shadow-float sm:p-8 lg:block">
            <p className="text-eyebrow font-semibold uppercase text-accent-700">{t.typesTitle}</p>
            <ol className="mt-5 space-y-3">
              {partnerTypes.map((k, i) => { const I = typeIcon[k]; return (
                <li key={k}>
                  <button type="button" onClick={() => choose(k)} className="group flex w-full items-start gap-4 rounded-2xl border border-line bg-canvas p-4 text-left transition-colors hover:border-brand-300 hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-brand-100" aria-hidden="true"><I className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 text-[15.5px] font-semibold text-ink group-hover:text-brand-700"><span className="text-[12px] font-bold tabular-nums text-accent-700" aria-hidden="true">0{i + 1}</span>{t.types[k].name}</span>
                      <span className="mt-1 block text-[13.5px] leading-snug text-ink-muted">{t.types[k].commitment}</span>
                    </span>
                    <ArrowRight className="mt-2.5 h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </li>
              ); })}
            </ol>
            {site.contact.phone && <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-4 text-[13.5px] leading-relaxed text-ink-muted"><PhoneCall className="h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />{t.form.contactLead}<a href={telHref(site.contact.phone)} onClick={() => track('click_phone', { placement: 'partner_hero' })} className="font-semibold text-brand-700 hover:underline">{site.contact.phone}</a></p>}
          </div>
        }>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#partner-form" className="inline-flex h-11 items-center justify-center rounded-xl bg-brand-600 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2" onClick={() => track('click_partner_apply', { placement: 'hero' })}>{t.heroCta}</a>
          <a href="#h-partner-steps" className="inline-flex h-11 items-center justify-center rounded-xl border border-brand-300 bg-white px-5 text-[15px] font-semibold text-brand-700 transition-colors hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">{t.heroSecondary}</a>
        </div>
      </PageHero>

      <Section tone="canvas" labelledBy="h-partner-types">
        <SectionHead title={t.typesTitle} lead={t.typesLead} id="h-partner-types" />
        <ul className="grid gap-5 lg:grid-cols-3">
          {partnerTypes.map(k => {
            const x = t.types[k];
            const I = typeIcon[k];
            return (
              <li key={k}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card" aria-labelledby={`h-pt-${k}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-brand-700" aria-hidden="true"><I className="h-5 w-5" /></span>
                  <h3 id={`h-pt-${k}`} className="mt-4 text-h3 font-bold text-ink">{x.name}</h3>
                  <dl className="mt-4 flex-1 space-y-3.5 text-[14.5px] leading-relaxed">
                    {(['suits', 'you', 'we', 'commitment'] as const).map(f => (
                      <div key={f}><dt className="font-semibold text-ink">{t.typeLabels[f]}</dt><dd className="mt-0.5 text-ink-muted">{x[f]}</dd></div>
                    ))}
                  </dl>
                  <button type="button" onClick={() => choose(k)} className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-brand-300 px-4 text-[15px] font-semibold text-brand-700 transition-colors hover:bg-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2">
                    {t.heroCta}<span className="sr-only">: {x.name}</span>
                  </button>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section labelledBy="h-partner-steps">
        <SectionHead title={t.stepsTitle} id="h-partner-steps" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[14px] font-bold text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-3 text-h4 font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
            </li>
          ))}
          {t.steps.length % 4 !== 0 && (
            <li className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-card sm:col-span-1">
              <p className="text-[16px] font-semibold leading-snug">{t.form.title}</p>
              <a href="#partner-form" onClick={() => track('click_partner_apply', { placement: 'steps' })} className="mt-4 inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-white px-4 text-[15px] font-semibold text-navy transition-colors hover:bg-accent-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy">{t.heroCta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </li>
          )}
        </ol>
      </Section>

      <Section tone="tint" labelledBy="h-partner-support">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="h-partner-support" className="text-h2 font-bold text-ink">{t.supportTitle}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {t.support.map((s, i) => { const I = supportIcons[i] ?? BookOpen; return (
                <li key={s.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                  <I className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  <h3 className="mt-3 text-h4 font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{s.text}</p>
                </li>
              ); })}
            </ul>
          </div>
          <div>
            <h2 id="h-partner-benefits" className="text-h2 font-bold text-ink">{t.benefitsTitle}</h2>
            <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-card" data-testid="partner-commission">
              {commissionRows.length > 0
                ? <dl className="space-y-3 text-[15px]">{commissionRows.map(([k, v]) => <div key={k}><dt className="font-semibold text-ink">{t.benefitLabels[k]}</dt><dd className="mt-0.5 text-ink-muted">{v![locale]}</dd></div>)}</dl>
                : <p className="text-[16px] font-medium leading-relaxed text-ink">{t.benefitsDefault}</p>}
            </div>
            <CheckList items={t.benefits} className="mt-6" />
          </div>
        </div>
      </Section>

      {promoActive() && <PromoCard title={c.pages.home.promo.title} eyebrow={t.promoTitle} />}

      <Section tone="canvas" labelledBy="h-partner-faq">
        <div className="mx-auto max-w-3xl"><FaqList title={t.faqTitle} faq={t.faq} id="h-partner-faq" /></div>
      </Section>

      <div ref={formRef} id="partner-form" className="scroll-mt-24">
        <PartnerForm type={type} onType={setType} />
      </div>
    </>
  );
}

function PartnerForm({ type, onType }: { type: string; onType: (t: string) => void }) {
  const { c, locale, path } = useLocale();
  const t = c.pricing.partner;
  const pf = t.form;
  const f = c.pages.form;
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const started = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const reseller = v.type === 'RESELLER';

  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { if (type && type !== v.type) setV(x => ({ ...x, type })); }, [type]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  const set = <K extends Key>(k: K, val: Values[K]) => { setV(x => ({ ...x, [k]: val })); if (errors[k]) setErrors(e => ({ ...e, [k]: undefined })); };

  function validate(): Partial<Record<Key, string>> {
    const e = f.errors;
    const err: Partial<Record<Key, string>> = {};
    for (const k of ['type', 'fullName', 'phone', 'email', 'province', 'occupation'] as const) if (!v[k].trim()) err[k] = e.required;
    if (reseller) for (const k of ['companyName', 'taxCode'] as const) if (!v[k].trim()) err[k] = e.required;
    if (v.email.trim() && !EMAIL.test(v.email.trim())) err.email = e.email;
    if (v.phone.trim() && !/^\d{9,15}$/.test(v.phone.replace(/[\s().+-]/g, ''))) err.phone = e.phone;
    if (v.taxCode.trim() && !TAX.test(v.taxCode.trim())) err.taxCode = pf.errors.taxCode;
    for (const [k, n] of Object.entries(maxLen)) if (String(v[k as Key]).length > n!) err[k as Key] = e.tooLong;
    if (!v.consent) err.consent = e.consent;
    return err;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFormError(null);
    const err = validate();
    setErrors(err);
    if (Object.values(err).some(Boolean)) {
      setFormError(f.errors.summary);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('sending');
    const opt = (s: string) => s.trim() || undefined;
    const payload: PartnerPayload = {
      type: v.type as PartnerPayload['type'], fullName: v.fullName.trim(), phone: v.phone.trim(), email: v.email.trim(), province: v.province.trim(),
      companyName: opt(v.companyName), taxCode: opt(v.taxCode), occupation: v.occupation, experience: opt(v.experience), expectedCustomers: opt(v.expectedCustomers),
      targets: opt(v.targets), source: opt(v.source), note: opt(v.note), consent: v.consent, consentVersion: site.consentVersion, locale,
      sourcePage: window.location.pathname, website: v.website, elapsedMs: Date.now() - started.current, ...readAttribution(),
    };
    const r = await submitPartner(payload);
    setStatus('idle');
    if (r.ok) {
      track('submit_partner', { partner_type: payload.type, locale });
      setDone(r.code);
      return;
    }
    if (r.kind === 'validation' && r.fields) {
      const mapped: Partial<Record<Key, string>> = {};
      for (const k of Object.keys(r.fields)) if (k in empty) mapped[k as Key] = k === 'email' ? f.errors.email : k === 'phone' ? f.errors.phone : k === 'taxCode' ? pf.errors.taxCode : f.errors.required;
      setErrors(mapped);
      setFormError(f.errors.summary);
    } else setFormError(r.kind === 'rateLimited' ? f.errors.rateLimited : r.kind === 'network' ? f.errors.network : f.errors.server);
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  const fl = pf.fields;
  const input = (k: Key) => `mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-sm outline-none transition hover:border-brand-300 focus:border-brand-600 focus:ring-4 focus:ring-brand-500/20 ${errors[k] ? 'border-red-500' : 'border-slate-300'}`;
  const describedBy = (k: Key, hint?: string) => [hint, errors[k] ? `perr-${k}` : undefined].filter(Boolean).join(' ') || undefined;
  const aria = (k: Key, hint?: string) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': describedBy(k, hint) });
  const Err = ({ k }: { k: Key }) => (errors[k] ? <p id={`perr-${k}`} className="mt-1 text-[13px] font-medium text-red-700">{errors[k]}</p> : null);
  const Label = ({ k, req }: { k: Exclude<Key, 'consent' | 'website'>; req?: boolean }) => (
    <label htmlFor={`p-${k}`} className="text-[14px] font-semibold text-ink">{fl[k]}{req && <span className="text-red-600" aria-hidden="true"> *</span>}</label>
  );
  const text = (k: 'fullName' | 'phone' | 'email' | 'province' | 'companyName' | 'taxCode' | 'targets', req: boolean, type = 'text', autoComplete?: string, hint?: string, placeholder?: string) => (
    <div>
      <Label k={k} req={req} />
      <input id={`p-${k}`} name={k} type={type} value={v[k]} required={req} autoComplete={autoComplete} maxLength={maxLen[k] ?? 40} placeholder={placeholder}
        onChange={e => set(k, e.target.value)} className={input(k)} {...aria(k, hint ? `p-${k}-hint` : undefined)} />
      {hint && <p id={`p-${k}-hint`} className="mt-1 text-[12.5px] text-ink-soft">{hint}</p>}
      <Err k={k} />
    </div>
  );
  const select = (k: 'occupation' | 'experience' | 'expectedCustomers' | 'source', req = false) => (
    <div>
      <Label k={k} req={req} />
      <select id={`p-${k}`} name={k} value={v[k]} required={req} onChange={e => set(k, e.target.value)} className={input(k)} {...aria(k)}>
        <option value="">{f.fields.select}</option>
        {(pf.options[k] as [string, string][]).map(([val, label]) => <option key={val} value={val}>{label}</option>)}
      </select>
      <Err k={k} />
    </div>
  );
  const { phone, tel, email } = site.contact;

  return (
    <section className="bg-tint py-16 sm:py-24" aria-labelledby="h-partner-form">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
          <div className="rounded-2xl bg-navy p-7 text-white shadow-card sm:p-9 lg:sticky lg:top-24">
            <h2 id="h-partner-form" className="text-h2 font-bold text-white">{pf.title}</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/85">{pf.lead}</p>
            <p className="mt-6 flex gap-2.5 rounded-xl bg-white/10 p-4 text-[14px] leading-relaxed text-white/85 ring-1 ring-white/20"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{f.privacyNote}</p>
            <div className="mt-8 border-t border-white/15 pt-6" data-testid="partner-contact">
              <h3 className="text-h4 font-semibold">{pf.contactTitle}</h3>
              <p className="mt-1 text-[14px] text-white/75">{pf.contactLead}</p>
              <ul className="mt-3 space-y-0 text-[15px] lg:mt-4">
                {phone && <li><a href={telHref(phone)} onClick={() => track('click_phone', { placement: 'partners' })} className="flex min-h-[44px] items-center gap-2.5 font-semibold hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.hotline}: {phone}</a></li>}
                {tel && <li><a href={telHref(tel)} className="flex min-h-[44px] items-center gap-2.5 text-white/85 hover:text-white"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.tel}: {tel}</a></li>}
                {email && <li><a href={`mailto:${email}`} onClick={() => track('click_email', { placement: 'partners' })} className="flex min-h-[44px] items-center gap-2.5 break-all text-white/85 hover:text-white"><Mail className="h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{email}</a></li>}
              </ul>
            </div>
          </div>

          {done ? (
            <div className="rounded-2xl border border-line bg-white p-8 text-center shadow-card sm:p-12" role="status" data-testid="partner-success">
              <CheckCircle2 className="mx-auto h-12 w-12 text-accent-600" aria-hidden="true" />
              <h3 ref={doneRef} tabIndex={-1} className="mt-5 text-h2 font-bold text-ink outline-none">{pf.successTitle}</h3>
              <p className="mx-auto mt-3 max-w-lg text-[16px] leading-relaxed text-ink-muted">{pf.successText}</p>
              <p className="mt-5 text-[14.5px] text-ink-muted">{pf.successCode}: <strong className="font-mono text-ink" data-testid="partner-code">{done}</strong></p>
              <Link to={path('home')} className="mt-7 inline-flex h-11 items-center rounded-xl border border-brand-300 px-5 text-[15px] font-semibold text-brand-700 hover:bg-tint">{pf.successBack}</Link>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="relative rounded-2xl border border-line bg-white p-6 shadow-card sm:p-9" aria-labelledby="h-partner-form" data-testid="partner-form">
              <div ref={summaryRef} tabIndex={-1} role="alert" aria-live="assertive" className="outline-none">
                {formError && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-[14.5px] font-medium text-red-800 ring-1 ring-red-200">{formError}</p>}
              </div>
              <p className="mb-5 text-[13px] text-ink-soft"><span className="text-red-600">*</span> {f.fields.requiredHint}</p>

              <fieldset aria-describedby={errors.type ? 'perr-type' : undefined}>
                <legend className="text-[14px] font-semibold text-ink">{fl.type}<span className="text-red-600" aria-hidden="true"> *</span></legend>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {partnerTypes.map(k => (
                    <label key={k} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-3 text-[14px] transition focus-within:ring-4 focus-within:ring-brand-500/20 ${v.type === k ? 'border-brand-600 bg-tint font-semibold text-brand-800' : 'border-slate-300 text-ink hover:border-brand-300'}`}>
                      <input id={`pt-${k}`} type="radio" name="type" value={k} checked={v.type === k} onChange={() => { set('type', k); onType(k); }} className="h-4 w-4 shrink-0 accent-brand-600" aria-invalid={errors.type ? true : undefined} />
                      {t.types[k].name}
                    </label>
                  ))}
                </div>
                <Err k="type" />
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {text('fullName', true, 'text', 'name')}
                {text('phone', true, 'tel', 'tel')}
                {text('email', true, 'email', 'email')}
                {text('province', true, 'text', 'address-level1')}
                {text('companyName', reseller, 'text', 'organization', reseller ? undefined : fl.companyHint)}
                {text('taxCode', reseller, 'text', 'off', reseller ? undefined : fl.companyHint)}
                {select('occupation', true)}
                {select('experience')}
                {select('expectedCustomers')}
                {select('source')}
                <div className="sm:col-span-2">{text('targets', false, 'text', 'off', undefined, fl.targetsPlaceholder)}</div>
              </div>

              <div className="mt-5">
                <Label k="note" />
                <textarea id="p-note" name="note" rows={4} maxLength={2000} value={v.note} placeholder={fl.notePlaceholder} onChange={e => set('note', e.target.value)} className={input('note')} {...aria('note')} />
                <Err k="note" />
              </div>

              {/* Honeypot: hidden from people and assistive tech; bots that fill it are rejected server-side. */}
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="p-website">{f.fields.honeypot}</label>
                <input id="p-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={e => set('website', e.target.value)} />
              </div>

              <div className="mt-6">
                <label className="flex cursor-pointer gap-3 text-[14px] leading-relaxed text-ink">
                  <input id="p-consent" type="checkbox" name="consent" checked={v.consent} onChange={e => set('consent', e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-brand-600" {...aria('consent')} />
                  <span>{fl.consent} <Link to={path('privacy')} className="font-semibold text-brand-700 underline hover:text-brand-800" target="_blank">{fl.consentLink}</Link>.<span className="text-red-600" aria-hidden="true"> *</span></span>
                </label>
                <Err k="consent" />
              </div>

              <button type="submit" disabled={status === 'sending'} className="mt-7 inline-flex h-[52px] w-full items-center justify-center rounded-xl bg-brand-600 px-6 text-[15.5px] font-bold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:opacity-70">
                {status === 'sending' ? pf.sending : pf.submit}
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
