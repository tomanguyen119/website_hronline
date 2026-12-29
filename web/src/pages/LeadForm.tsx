import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Clock4, Lock, Mail, MapPin, Phone, PhoneCall, ShieldCheck } from 'lucide-react';
import { solutionKeys, type PageDef, type SolutionKey } from '../i18n/routes';
import { moduleGroups } from '../content/moduleGroups';
import { cloudPlanKeys, deploymentOfPackage, normalisePackage, onpremPlanKeys, packageValue } from '../content/pricing-keys';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { campaignByKey, site, telHref } from '../config/site';
import { submitLead, type LeadPayload } from '../lib/api';
import { readAttribution } from '../lib/attribution';
import { track } from '../lib/analytics';
import { Container } from '../components/ui';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandGlow, BrandWaves } from '../components/brand/Wave';
import { AccentTail } from '../components/brand/Highlight';
import { customerLogos } from '../content/customerLogos';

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

/** Page-local labels (both languages) for the compact layout; shared form copy stays in content/{vi,en}/pages.ts. */
const LL = {
  vi: {
    more: 'Thêm chi tiết để buổi trao đổi sát nhu cầu hơn', optional: 'không bắt buộc', less: 'Ẩn phần chi tiết',
    all: (n: number) => `Xem tất cả ${n} phân hệ`, fewer: 'Chỉ hiện phân hệ phổ biến', pickHint: 'Chọn một hoặc nhiều phân hệ.',
    reassure: ['Mất khoảng 1 phút', 'Không ràng buộc', 'Thông tin được bảo mật'],
  },
  en: {
    more: 'Add details so the conversation fits your needs', optional: 'optional', less: 'Hide details',
    all: (n: number) => `Show all ${n} modules`, fewer: 'Show popular modules only', pickHint: 'Pick one or more modules.',
    reassure: ['Takes about a minute', 'No commitment', 'Your details stay private'],
  },
};
/** Modules most leads ask about, shown first; the full grouped list opens on request. */
const popular: SolutionKey[] = ['core-hr', 'attendance', 'shifts', 'payroll', 'insurance-tax', 'recruitment'];
const optionalKeys = ['jobTitle', 'branches', 'contactTime', 'preferredDate', 'requirements'] as const;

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
  const ll = LL[locale === 'en' ? 'en' : 'vi'];
  const [allModules, setAllModules] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  /** Campaign from ?campaign=… (site.campaigns), sent with the lead so sales and the CRM can tell campaign leads apart. */
  const [campaign, setCampaign] = useState<string | undefined>(undefined);
  const moduleOptions: [string, string][] = solutionKeys.map(k => [moduleValue(k), c.solutions[k].name]);
  const pr = c.pricing;
  // Grouped by deployment option (On Cloud / On Premise); option labels repeat the option for screen readers that skip <optgroup>.
  const packageGroups: { label: string; options: [string, string][] }[] = [
    { label: pr.modes.cloud.name, options: cloudPlanKeys.map(k => [packageValue('cloud', k), `${pr.modes.cloud.name} · ${pr.cloud[k].name}`]) },
    { label: pr.modes.onprem.name, options: onpremPlanKeys.map(k => [packageValue('onprem', k), `${pr.modes.onprem.name} · ${pr.onprem[k].name}`]) },
  ];
  const packageOptions: [string, string][] = [...packageGroups.flatMap(g => g.options), ['UNSURE', pr.quote.unsure]];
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
    // Pricing-card CTAs pass ?package=CLOUD_STANDARD / ONPREM_ENTERPRISE (legacy STARTER… map to the Cloud plans):
    // preselect the package and its deployment option on the quote form.
    const pk = normalisePackage(q.get('package'));
    if (quote && pk) {
      setV(x => ({ ...x, package: pk, deployment: deploymentOfPackage(pk) ?? x.deployment }));
      setFromPricing(true);
    }
    if (q.get('source') === 'pricing') setFromPricing(true);
    const camp = campaignByKey(q.get('campaign'));
    if (camp && kind === 'consultation') {
      setCampaign(camp.key);
      // Data migration starts from employee records: preselect Core HR unless a module came with the link.
      if (camp.key === site.campaigns.dataMigration.key) setV(x => (x.modules.length ? x : { ...x, modules: ['CORE_HR'] }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const set = <K extends keyof Values>(k: K, val: Values[K]) => { setV(x => ({ ...x, [k]: val })); if (errors[k]) setErrors(e => ({ ...e, [k]: undefined })); };
  const toggleModule = (m: string) => set('modules', v.modules.includes(m) ? v.modules.filter(x => x !== m) : [...v.modules, m]);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setFormError(null);
    const err = validate(v, f.errors, quote);
    setErrors(err);
    if (optionalKeys.some(k => err[k]) || (!quote && err.deployment)) setMoreOpen(true);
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
      package: quote ? v.package : undefined, campaign, leadSource: fromPricing ? 'PRICING_PAGE' : 'WEBSITE', elapsedMs: Date.now() - started.current, ...readAttribution(),
    };
    const r = await submitLead(payload);
    setStatus('idle');
    if (r.ok) {
      try { sessionStorage.setItem(LEAD_CODE_KEY, r.code); sessionStorage.setItem(LEAD_TYPE_KEY, payload.type); } catch { /* ignore */ }
      track('submit_lead', { form_type: payload.type, modules: (payload.modules ?? []).join(','), package: payload.package, lead_source: payload.leadSource, campaign: payload.campaign, locale });
      navigate(path('thanks'));
      return;
    }
    if (r.kind === 'validation' && r.fields) {
      const mapped: Partial<Record<keyof Values, string>> = {};
      for (const k of Object.keys(r.fields)) if (k in empty) mapped[k as keyof Values] = k === 'email' ? f.errors.email : k === 'phone' ? f.errors.phone : f.errors.required;
      setErrors(mapped);
      if (optionalKeys.some(k => mapped[k]) || (!quote && mapped.deployment)) setMoreOpen(true);
      setFormError(f.errors.summary);
    } else setFormError(r.kind === 'rateLimited' ? f.errors.rateLimited : r.kind === 'network' ? f.errors.network : f.errors.server);
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  const fld = f.fields;
  const input = (k: keyof Values) => `mt-1.5 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-sm outline-none transition hover:border-brand-300 focus:border-brand-600 focus:ring-4 focus:ring-brand-500/20 ${errors[k] ? 'border-red-500' : 'border-slate-300'}`;
  const aria = (k: keyof Values) => ({ 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `err-${k}` : undefined });
  const Err = ({ k }: { k: keyof Values }) => (errors[k] ? <p id={`err-${k}`} className="mt-1 text-[13px] font-medium text-red-700">{errors[k]}</p> : null);
  const Label = ({ k, text, req }: { k: string; text: string; req?: boolean }) => (
    <label htmlFor={`f-${k}`} className="text-[14px] font-semibold text-ink">{text}{req && <span className="text-red-600" aria-hidden="true"> *</span>}</label>
  );
  const options = (k: 'industry' | 'companySize' | 'branches' | 'deployment' | 'contactTime' | 'package') => (k === 'package' ? packageOptions : f.options[k]);
  const select = (k: 'industry' | 'companySize' | 'branches' | 'deployment' | 'contactTime' | 'package', req = false, label: string = k === 'package' ? pr.quote.package : fld[k]) => (
    <div>
      <Label k={k} text={label} req={req} />
      <select id={`f-${k}`} name={k} value={v[k]} required={req} onChange={e => { set(k, e.target.value); const d = k === 'package' ? deploymentOfPackage(e.target.value) : undefined; if (d) set('deployment', d); }} className={input(k)} {...aria(k)}>
        <option value="">{fld.select}</option>
        {k === 'package'
          ? <>{packageGroups.map(g => <optgroup key={g.label} label={g.label}>{g.options.map(([val, label]) => <option key={val} value={val}>{label}</option>)}</optgroup>)}<option value="UNSURE">{pr.quote.unsure}</option></>
          : options(k).map(([val, label]) => <option key={val} value={val}>{label}</option>)}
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

  const moduleBox = (k: SolutionKey) => {
    const val = moduleValue(k); const label = c.solutions[k].name; const on = v.modules.includes(val);
    return (
      <label key={val} className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-[14px] leading-snug transition max-sm:text-[13.5px] max-sm:px-2.5 focus-within:ring-4 focus-within:ring-brand-500/20 ${on ? 'border-brand-600 bg-brand-50 font-semibold text-brand-800 shadow-sm' : 'border-slate-300 text-ink hover:border-brand-300 hover:bg-brand-50/50'}`}>
        <input type="checkbox" name="modules" value={val} checked={on} onChange={() => toggleModule(val)} className="h-4 w-4 shrink-0 accent-brand-600" />{label}
      </label>
    );
  };
  // Collapsed: popular modules plus any other module already selected (e.g. preselected from a feature page), never twice.
  const visibleKeys = [...popular, ...solutionKeys.filter(k => !popular.includes(k) && v.modules.includes(moduleValue(k)))];
  const darkCard = 'relative overflow-hidden bg-brand-gradient-dark text-white';

  return (
    <section className="relative overflow-hidden bg-brand-gradient-soft pb-20 pt-8 sm:pt-10">
      <BrandGlow className="opacity-60" />
      <Container className="relative">
        <Breadcrumbs trail={trailFor(page, locale)} label={c.ui.breadcrumbHome} />
        <div className="grid items-start gap-y-6 lg:grid-cols-[1fr_1.55fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-0">
          {/* Intro: above the form on phones, top of the left column on desktop. */}
          <div className={`${darkCard} rounded-3xl p-7 shadow-float sm:p-9 lg:col-start-1 lg:row-start-1 lg:rounded-b-none lg:pb-2`}>
            <p className="mb-3 flex items-center gap-2.5 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-200"><span aria-hidden="true" className="h-1 w-6 rounded-full bg-accent-300" />{t.eyebrow}</p>
            <h1 className="font-display text-[30px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-[40px]"><AccentTail text={t.title} words={2} light /></h1>
            <p className="mt-5 text-[17px] leading-relaxed text-white/85">{t.lead}</p>
          </div>

          <form noValidate onSubmit={onSubmit} className="relative overflow-hidden rounded-2xl bg-white p-6 pt-8 shadow-float ring-1 ring-brand-100 sm:p-9 sm:pt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-labelledby="form-title" data-testid="lead-form">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient-vivid" />
            <h2 id="form-title" className="sr-only">{t.title}</h2>
            <div ref={summaryRef} tabIndex={-1} role="alert" aria-live="assertive" className="outline-none">
              {formError && <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-[14.5px] font-medium text-red-800 ring-1 ring-red-200">{formError}</p>}
            </div>
            {campaign === site.campaigns.dataMigration.key && (
              <div className="mb-5 rounded-xl border border-brand-100 bg-tint p-4" data-testid="lead-campaign">
                <p className="text-[14px] font-semibold text-brand-800">{c.pages.home.migration.formTag}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted">{c.pages.home.migration.formNote}</p>
              </div>
            )}
            <p className="mb-5 text-[13px] text-ink-soft"><span className="text-red-600">*</span> {fld.requiredHint}</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {text('fullName', true, 'text', 'name')}
              {text('phone', true, 'tel', 'tel')}
              {text('email', true, 'email', 'email')}
              {text('companyName', true, 'text', 'organization')}
              {select('industry', true)}
              {select('companySize', true)}
              {quote && select('deployment', true)}
              {quote && select('package', true)}
            </div>

            <fieldset className="mt-7" aria-describedby={errors.modules ? 'err-modules' : undefined}>
              <legend className="text-[14px] font-semibold text-ink">{fld.modules}<span className="text-red-600" aria-hidden="true"> *</span></legend>
              <p className="mt-1 text-[13px] text-ink-soft">{allModules ? f.groupedHint : ll.pickHint}</p>
              {allModules ? (
                <div id="lead-modules" className="mt-3 space-y-4">
                  {moduleGroups.map(g => (
                    <div key={g.id} role="group" aria-labelledby={`mg-${g.id}`}>
                      <p id={`mg-${g.id}`} className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-800">{c.ui.groups[g.id].title}</p>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{g.keys.map(moduleBox)}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div id="lead-modules" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{visibleKeys.map(moduleBox)}</div>
              )}
              <button type="button" aria-expanded={allModules} aria-controls="lead-modules" onClick={() => setAllModules(o => !o)}
                className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-1 text-[14px] font-semibold text-brand-700 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
                {allModules ? ll.fewer : ll.all(solutionKeys.length)}<ChevronDown className={`h-4 w-4 transition-transform ${allModules ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <Err k="modules" />
            </fieldset>

            <div className="mt-6 rounded-2xl border border-line bg-canvas/60">
              <button type="button" aria-expanded={moreOpen} aria-controls="lead-more" onClick={() => setMoreOpen(o => !o)}
                className="flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:px-5">
                <span className="text-[14.5px] font-semibold text-ink">{moreOpen ? ll.less : ll.more} <span className="font-normal text-ink-soft">({ll.optional})</span></span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-brand-700 transition-transform ${moreOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {moreOpen && (
                <div id="lead-more" className="grid gap-5 border-t border-line px-4 pb-5 pt-4 sm:grid-cols-2 sm:px-5">
                  {text('jobTitle', false, 'text', 'organization-title')}
                  {select('branches')}
                  {!quote && select('deployment')}
                  {select('contactTime')}
                  {kind === 'demo' && (
                    <div>
                      <Label k="preferredDate" text={fld.preferredDate} />
                      <input id="f-preferredDate" name="preferredDate" type="date" value={v.preferredDate} min={new Date(Date.now() + 864e5).toISOString().slice(0, 10)} onChange={e => set('preferredDate', e.target.value)} className={input('preferredDate')} />
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <Label k="requirements" text={quote ? fld.quoteRequirements : fld.requirements} />
                    <textarea id="f-requirements" name="requirements" rows={3} maxLength={2000} value={v.requirements} placeholder={fld.requirementsPlaceholder} onChange={e => set('requirements', e.target.value)} className={input('requirements')} {...aria('requirements')} />
                    <Err k="requirements" />
                  </div>
                </div>
              )}
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots that fill it are rejected server-side. */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="f-website">{fld.honeypot}</label>
              <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={e => set('website', e.target.value)} />
            </div>

            <div className="mt-6">
              <label className="flex cursor-pointer gap-3 text-[14px] leading-relaxed text-ink">
                <input id="f-consent" type="checkbox" name="consent" checked={v.consent} onChange={e => set('consent', e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-brand-600" {...aria('consent')} />
                <span>{fld.consent} <Link to={path('privacy')} className="font-semibold text-brand-700 underline hover:text-brand-800" target="_blank">{fld.consentLink}</Link>.<span className="text-red-600" aria-hidden="true"> *</span></span>
              </label>
              <Err k="consent" />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-gradient mt-7 inline-flex h-[54px] w-full items-center justify-center rounded-xl px-6 font-display text-[15.5px] font-bold text-white shadow-glow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:opacity-70">
              {status === 'sending' ? f.sending : t.submit}
            </button>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-ink-muted">
              {ll.reassure.map((r, i) => { const I = [Clock4, CheckCircle2, ShieldCheck][i] ?? CheckCircle2; return <li key={r} className="flex items-center gap-1.5"><I className="h-4 w-4 text-accent-600" aria-hidden="true" />{r}</li>; })}
            </ul>
          </form>

          {/* Details: below the form on phones, under the intro on desktop. */}
          <div className={`${darkCard} rounded-3xl p-7 pb-24 shadow-float sm:p-9 sm:pb-28 lg:col-start-1 lg:row-start-2 lg:rounded-t-none lg:pt-4`}>
            <BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-20 sm:h-24" />
            <div className="relative">
            <h2 className="font-display text-lg font-bold text-white">{f.asideTitle}</h2>
            <ul className="mt-4 space-y-3">{aside.map(a => <li key={a} className="flex gap-2.5 text-[15px] text-white/90"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{a}</li>)}</ul>
            <h2 className="mt-9 font-display text-lg font-bold text-white">{f.nextTitle}</h2>
            <ol className="mt-4 space-y-3">{f.next.map((a, i) => <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-white/90"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-[12.5px] font-bold text-accent-200 ring-1 ring-white/25" aria-hidden="true">{i + 1}</span>{a}</li>)}</ol>
            {kind !== 'consultation' && site.contact.phone && (
              <a href={telHref(site.contact.phone)} onClick={() => track('click_phone', { placement: `form_${kind}` })} className="mt-7 flex items-center gap-3 rounded-xl bg-white/10 p-4 ring-1 ring-white/20 transition-colors hover:bg-white/15">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700"><PhoneCall className="h-5 w-5" aria-hidden="true" /></span>
                <span><span className="block text-[13.5px] text-white/75">{f.callNow}</span><span className="block text-[17px] font-bold tracking-tight">{site.contact.phone}</span></span>
              </a>
            )}
            <p className="mt-6 flex gap-2.5 rounded-xl bg-white/10 p-4 text-[14px] leading-relaxed text-white/85 ring-1 ring-white/20 backdrop-blur-sm"><Lock className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{f.privacyNote}</p>
            {kind === 'consultation' && (
              <div className="mt-6 rounded-xl bg-navy-900/40 p-6 text-white ring-1 ring-white/15" data-testid="contact-info">
                <h2 className="font-display text-lg font-bold">{f.contactTitle}</h2>
                <p className="mt-1 text-[14px] text-white/75">{f.contactLead}</p>
                <ul className="mt-4 space-y-0 text-[15px] lg:mt-5">
                  <li><a href={telHref(site.contact.phone)} onClick={() => track('click_phone', { placement: 'contact' })} className="flex min-h-[44px] items-center gap-2.5 font-semibold hover:text-accent-300"><PhoneCall className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.hotline}: {site.contact.phone}</a></li>
                  {site.contact.tel && <li><a href={telHref(site.contact.tel)} className="flex min-h-[44px] items-center gap-2.5 text-white/85 hover:text-white"><Phone className="h-4 w-4 text-accent-300" aria-hidden="true" />{c.ui.footer.tel}: {site.contact.tel}</a></li>}
                  <li><a href={`mailto:${site.contact.email}`} onClick={() => track('click_email', { placement: 'contact' })} className="flex min-h-[44px] items-center gap-2.5 text-white/85 hover:text-white"><Mail className="h-4 w-4 text-accent-300" aria-hidden="true" />{site.contact.email}</a></li>
                </ul>
                <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5">
                  {site.offices.map(o => <li key={o.vi} className="flex gap-2 text-[13.5px] leading-relaxed text-white/75"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{o[locale]}</li>)}
                </ul>
              </div>
            )}
            </div>
          </div>
        </div>

        {/* Trust strip: the customer claim and logos already published on the home page (no new claims). */}
        <section aria-labelledby="h-form-trust" className="mt-14 sm:mt-16">
          <h2 id="h-form-trust" className="text-center text-[15px] font-semibold text-ink-muted">{site.customersClaim[locale]}</h2>
          <ul className="mx-auto mt-5 grid max-w-5xl grid-cols-2 gap-3 min-[480px]:grid-cols-4 lg:grid-cols-8">
            {customerLogos.slice(0, 8).map(l => (
              <li key={l.file} className="flex h-16 items-center justify-center rounded-xl border border-line bg-white px-2 py-1.5">
                <img src={`/images/customers/${l.file}`} width={480} height={240} alt={l.name} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </section>
  );
}
