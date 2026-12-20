import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import { solutionKeys, type PageDef, type SolutionKey } from '../i18n/routes';
import { onpremPlanKeys, packageValue, packageValues, saasPlanKeys } from '../content/pricing-keys';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { site, telHref } from '../config/site';
import { submitLead, type LeadPayload } from '../lib/api';
import { readAttribution } from '../lib/attribution';
import { track } from '../lib/analytics';
import { Container } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';

type Values = {
  fullName: string; companyName: string; jobTitle: string; phone: string; email: string; industry: string; companySize: string;
  branches: string; deployment: string; modules: string[]; requirements: string; contactTime: string; preferredDate: string; consent: boolean; website: string;
  package: string;
};
const empty: Values = { fullName: '', companyName: '', jobTitle: '', phone: '', email: '', industry: '', companySize: '', branches: '', deployment: '', modules: [], requirements: '', contactTime: '', preferredDate: '', consent: false, website: '', package: '' };
export const LEAD_TYPE_KEY = 'hro_lead_type';
export const LEAD_CODE_KEY = 'hro_lead_code';
/** Module values of the lead API: solution keys in UPPER_SNAKE (core-hr → CORE_HR). */
const moduleValue = (k: SolutionKey) => k.toUpperCase().replace(/-/g, '_');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const maxLen: Partial<Record<keyof Values, number>> = { fullName: 120, companyName: 200, jobTitle: 120, email: 200, requirements: 2000 };

export function validate(v: Values, e: ReturnType<typeof useLocale>['c']['pages']['form']['errors'], quote = false) {
  const err: Partial<Record<keyof Values, string>> = {};
  for (const k of ['fullName', 'companyName', 'phone', 'email', 'industry', 'companySize'] as const) if (!v[k].trim()) err[k] = e.required;
  if (quote && !v.package) err.package = e.required;
  if (quote && !v.deployment) err.deployment = e.required;
  if (v.email.trim() && !EMAIL.test(v.email.trim())) err.email = e.email;
  const digits = v.phone.replace(/[\s().+-]/g, '');
  if (v.phone.trim() && !/^\d{9,15}$/.test(digits)) err.phone = e.phone;
  if (!v.modules.length) err.modules = e.modules;
  for (const [k, n] of Object.entries(maxLen)) if (String(v[k as keyof Values]).length > n!) err[k as keyof Values] = e.tooLong;
  if (!v.consent) err.consent = e.consent;
  return err;
}

export function LeadForm({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const kind = page.kind === 'demo' ? 'demo' : page.kind === 'quote' ? 'quote' : 'consultation';
  const quote = kind === 'quote';
  const f = c.pages.form;
  const t = kind === 'quote' ? c.pricing.quote : f[kind];
  const aside = quote ? c.pricing.quote.aside : f.aside;
  const [fromPricing, setFromPricing] = useState(quote);
  const moduleOptions: [string, string][] = solutionKeys.map(k => [moduleValue(k), c.solutions[k].name]);
  const pr = c.pricing;
  const packageOptions: [string, string][] = [
    ...saasPlanKeys.map(k => [packageValue('saas', k), `SaaS · ${pr.saas[k].name}`] as [string, string]),
    ...onpremPlanKeys.map(k => [packageValue('onprem', k), `On-Premise · ${pr.onprem[k].name}`] as [string, string]),
    ['UNSURE', pr.quote.unsure],
  ];
  const navigate = useNavigate();
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const started = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const q = new URLSearchParams(window.location.search);
    const m = q.get('module');
    if (m && moduleOptions.some(([val]) => val === m)) setV(x => ({ ...x, modules: [m] }));
    const ind = (q.get('industry') || '').toUpperCase().replace(/-/g, '_');
    if (ind && f.options.industry.some(([val]) => val === ind)) setV(x => ({ ...x, industry: ind }));
    // Pricing-card CTAs pass ?package=ONPREM_ENTERPRISE: preselect package and deployment on the quote form.
    const pk = (q.get('package') || '').toUpperCase();
    if (quote && (packageValues as string[]).includes(pk)) {
      setV(x => ({ ...x, package: pk, deployment: pk === 'UNSURE' ? x.deployment : pk.startsWith('ONPREM') ? 'ONPREM' : 'SAAS' }));
      setFromPricing(true);
    }
    if (q.get('source') === 'pricing') setFromPricing(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = <K extends keyof Values>(k: K, val: Values[K]) => { setV(x => ({ ...x, [k]: val })); if (errors[k]) setErrors(e => ({ ...e, [k]: undefined })); };
  const toggleModule = (m: string) => set('modules', v.modules.includes(m) ? v.modules.filter(x => x !== m) : [...v.modules, m]);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFormError(null);
    const err = validate(v, f.errors, quote);
    setErrors(err);
    if (Object.values(err).some(Boolean)) {
      setFormError(f.errors.summary);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('sending');
    const payload: LeadPayload = {
      type: kind === 'demo' ? 'DEMO' : quote ? 'QUOTE' : 'CONSULTATION',
      fullName: v.fullName.trim(), companyName: v.companyName.trim(), jobTitle: v.jobTitle.trim(), phone: v.phone.trim(), email: v.email.trim(),
      industry: v.industry, companySize: v.companySize, branches: v.branches || undefined, deployment: (v.deployment || undefined) as LeadPayload['deployment'], modules: v.modules, requirements: v.requirements.trim(),
      contactTime: v.contactTime, preferredDate: v.preferredDate || undefined, consent: v.consent, consentVersion: site.consentVersion, locale,
      sourcePage: window.location.pathname, website: v.website,
      package: quote ? v.package : undefined, leadSource: fromPricing ? 'PRICING_PAGE' : 'WEBSITE', elapsedMs: Date.now() - started.current, ...readAttribution(),
    };
    const r = await submitLead(payload);
    setStatus('idle');
    if (r.ok) {
      try { sessionStorage.setItem(LEAD_CODE_KEY, r.code); sessionStorage.setItem(LEAD_TYPE_KEY, payload.type); } catch { /* ignore */ }
      track('submit_lead', { form_type: payload.type, modules: (payload.modules ?? []).join(','), package: payload.package, lead_source: payload.leadSource, locale });
      navigate(path('thanks'));
      return;
    }
    if (r.kind === 'validation' && r.fields) {
      const mapped: Partial<Record<keyof Values, string>> = {};
      for (const k of Object.keys(r.fields)) if (k in empty) mapped[k as keyof Values] = k === 'email' ? f.errors.email : k === 'phone' ? f.errors.phone : f.errors.required;
      setErrors(mapped);
      setFormError(f.errors.summary);
    } else setFormError(r.kind === 'rateLimited' ? f.errors.rateLimited : r.kind === 'network' ? f.errors.network : f.errors.server);
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  const fld = f.fields;
  const input = (k: keyof Values) => `mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 ${errors[k] ? 'border-red-500' : 'border-slate-300'}`;
  const aria = (k: keyof Values) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `err-${k}` : undefined });
  const Err = ({ k }: { k: keyof Values }) => (errors[k] ? <p id={`err-${k}`} className="mt-1 text-[13px] font-medium text-red-700">{errors[k]}</p> : null);
  const Label = ({ k, text, req }: { k: string; text: string; req?: boolean }) => (
    <label htmlFor={`f-${k}`} className="text-[14px] font-semibold text-ink">{text}{req && <span className="text-red-600" aria-hidden="true"> *</span>}</label>
  );
  const options = (k: 'industry' | 'companySize' | 'branches' | 'deployment' | 'contactTime' | 'package') => (k === 'package' ? packageOptions : f.options[k]);
  const select = (k: 'industry' | 'companySize' | 'branches' | 'deployment' | 'contactTime' | 'package', req = false, label: string = k === 'package' ? pr.quote.package : fld[k]) => (
    <div>
      <Label k={k} text={label} req={req} />
      <select id={`f-${k}`} name={k} value={v[k]} required={req} onChange={e => set(k, e.target.value)} className={input(k)} {...aria(k)}>
        <option value="">{fld.select}</option>
        {options(k).map(([val, label]) => <option key={val} value={val}>{label}</option>)}
      </select>
      <Err k={k} />
    </div>
  );
  const text = (k: 'fullName' | 'companyName' | 'jobTitle' | 'phone' | 'email', req: boolean, type = 'text', autoComplete?: string) => (
    <div>
      <Label k={k} text={fld[k]} req={req} />
      <input id={`f-${k}`} name={k} type={type} value={v[k]} required={req} autoComplete={autoComplete} maxLength={maxLen[k] ?? 40} onChange={e => set(k, e.target.value)} className={input(k)} {...aria(k)} />
      <Err k={k} />
    </div>
  );

  return (
    <section className="bg-canvas pb-20 pt-8 sm:pt-10">
      <Container>
        <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-700">{t.eyebrow}</p>
            <h1 className="font-display text-[32px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[42px]">{t.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">{t.lead}</p>
            <h2 className="mt-10 font-display text-lg font-bold text-ink">{f.asideTitle}</h2>
            <ul className="mt-4 space-y-3">{aside.map(a => <li key={a} className="flex gap-2.5 text-[15px] text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />{a}</li>)}</ul>
            <p className="mt-8 flex gap-2.5 rounded-lg bg-white p-4 text-[14px] leading-relaxed text-ink-muted ring-1 ring-slate-200"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />{f.privacyNote}</p>
            {kind === 'consultation' && (
              <div className="mt-8 rounded-lg bg-navy p-6 text-white" data-testid="contact-info">
                <h2 className="font-display text-lg font-bold">{f.contactTitle}</h2>
                <p className="mt-1 text-[14px] text-white/65">{f.contactLead}</p>
                <ul className="mt-5 space-y-3 text-[15px]">
                  <li><a href={telHref(site.contact.phone)} onClick={() => track('click_phone', { placement: 'contact' })} className="flex items-center gap-2.5 font-semibold hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.hotline}: {site.contact.phone}</a></li>
                  {site.contact.tel && <li><a href={telHref(site.contact.tel)} className="flex items-center gap-2.5 text-white/85 hover:text-white"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.tel}: {site.contact.tel}</a></li>}
                  <li><a href={`mailto:${site.contact.email}`} onClick={() => track('click_email', { placement: 'contact' })} className="flex items-center gap-2.5 text-white/85 hover:text-white"><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{site.contact.email}</a></li>
                </ul>
                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {site.offices.map(o => <li key={o.vi} className="flex gap-2 text-[13.5px] leading-relaxed text-white/65"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{o[locale]}</li>)}
                </ul>
              </div>
            )}
          </div>

          <form noValidate onSubmit={onSubmit} className="rounded-xl bg-white p-6 shadow-card ring-1 ring-slate-200 sm:p-8" aria-labelledby="form-title" data-testid="lead-form">
            <h2 id="form-title" className="sr-only">{t.title}</h2>
            <div ref={summaryRef} tabIndex={-1} role="alert" aria-live="assertive" className="outline-none">
              {formError && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-[14.5px] font-medium text-red-800 ring-1 ring-red-200">{formError}</p>}
            </div>
            <p className="mb-5 text-[13px] text-ink-soft"><span className="text-red-600">*</span> {fld.requiredHint}</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {text('fullName', true, 'text', 'name')}
              {text('companyName', true, 'text', 'organization')}
              {text('jobTitle', false, 'text', 'organization-title')}
              {text('phone', true, 'tel', 'tel')}
              <div className="sm:col-span-2">{text('email', true, 'email', 'email')}</div>
              {select('industry', true)}
              {select('companySize', true)}
              {select('branches')}
              {select('deployment', quote)}
              {quote && select('package', true)}
              {select('contactTime')}
              {kind === 'demo' && (
                <div>
                  <Label k="preferredDate" text={fld.preferredDate} />
                  <input id="f-preferredDate" name="preferredDate" type="date" value={v.preferredDate} min={new Date(Date.now() + 864e5).toISOString().slice(0, 10)} onChange={e => set('preferredDate', e.target.value)} className={input('preferredDate')} />
                </div>
              )}
            </div>

            <fieldset className="mt-6" aria-describedby={errors.modules ? 'err-modules' : undefined}>
              <legend className="text-[14px] font-semibold text-ink">{fld.modules}<span className="text-red-600" aria-hidden="true"> *</span></legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {moduleOptions.map(([val, label]) => (
                  <label key={val} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-[14px] transition ${v.modules.includes(val) ? 'border-brand bg-brand-50 text-brand-800' : 'border-slate-300 text-ink hover:border-brand/40'}`}>
                    <input type="checkbox" name="modules" value={val} checked={v.modules.includes(val)} onChange={() => toggleModule(val)} className="h-4 w-4 accent-[#286CB4]" />{label}
                  </label>
                ))}
              </div>
              <Err k="modules" />
            </fieldset>

            <div className="mt-6">
              <Label k="requirements" text={quote ? fld.quoteRequirements : fld.requirements} />
              <textarea id="f-requirements" name="requirements" rows={4} maxLength={2000} value={v.requirements} placeholder={fld.requirementsPlaceholder} onChange={e => set('requirements', e.target.value)} className={input('requirements')} {...aria('requirements')} />
              <Err k="requirements" />
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots that fill it are rejected server-side. */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="f-website">{fld.honeypot}</label>
              <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={e => set('website', e.target.value)} />
            </div>

            <div className="mt-6">
              <label className="flex cursor-pointer gap-3 text-[14px] leading-relaxed text-ink">
                <input id="f-consent" type="checkbox" name="consent" checked={v.consent} onChange={e => set('consent', e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#286CB4]" {...aria('consent')} />
                <span>{fld.consent} <Link to={path('privacy')} className="font-semibold text-brand underline" target="_blank">{fld.consentLink}</Link>.<span className="text-red-600" aria-hidden="true"> *</span></span>
              </label>
              <Err k="consent" />
            </div>

            <button type="submit" disabled={status === 'sending'} className="mt-7 inline-flex h-[52px] w-full items-center justify-center rounded-lg bg-brand px-6 text-[15.5px] font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-70">
              {status === 'sending' ? f.sending : t.submit}
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
