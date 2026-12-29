import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PhoneCall } from 'lucide-react';
import { useLocale } from '../i18n/context';
import { site } from '../config/site';
import { submitLead } from '../lib/api';
import { readAttribution } from '../lib/attribution';
import { track } from '../lib/analytics';

/**
 * Short "call me back" form (name + phone + consent). Stores a CALLBACK lead; no e-mail is sent to the visitor.
 * `title` replaces the default heading (null = no visible heading; then `label` names the form for assistive tech);
 * `bare` drops the card frame when the form sits inside a card of its own.
 * `layout`: 'row' (default) puts name, phone and button on one line from `sm`; 'row-xl' stacks them again at `lg`
 * (for a narrow side column) and returns to one line at `xl`.
 */
export function CallbackForm({ placement, tone = 'dark', title, label, bare = false, layout = 'row' }: {
  placement: string; tone?: 'dark' | 'light'; title?: string | null; label?: string; bare?: boolean; layout?: 'row' | 'row-xl';
}) {
  const { c, locale, path } = useLocale();
  const t = c.ui.callback;
  const e = c.pages.form.errors;
  const uid = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState('');
  const [err, setErr] = useState<{ name?: string; phone?: string; consent?: string; form?: string }>({});
  const [sending, setSending] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const x: typeof err = {};
    if (!name.trim()) x.name = e.required;
    const digits = phone.replace(/[\s().+-]/g, '');
    if (!phone.trim()) x.phone = e.required; else if (!/^\d{9,15}$/.test(digits)) x.phone = e.phone;
    if (!consent) x.consent = e.consent;
    setErr(x);
    if (Object.keys(x).length) return;
    setSending(true);
    const r = await submitLead({
      type: 'CALLBACK', fullName: name.trim().slice(0, 120), phone: phone.trim(), consent, consentVersion: site.consentVersion, locale,
      sourcePage: window.location.pathname, website: hp, elapsedMs: Date.now() - started.current, leadSource: 'WEBSITE', ...readAttribution(),
    });
    setSending(false);
    if (r.ok) { setCode(r.code); track('submit_lead', { form_type: 'CALLBACK', placement, locale }); return; }
    setErr({ form: r.kind === 'rateLimited' ? e.rateLimited : r.kind === 'network' ? e.network : r.kind === 'validation' ? e.summary : e.server });
  }

  const dark = tone === 'dark';
  const box = bare ? '!p-0' : dark ? 'bg-navy-900/40 ring-1 ring-white/20 shadow-float backdrop-blur-sm' : 'bg-white ring-1 ring-brand-100 shadow-card';
  const heading = title === undefined ? t.title : title;
  const txt = dark ? 'text-white' : 'text-ink';
  const sub = dark ? 'text-white/85' : 'text-ink-muted';
  const input = (bad?: string) => `h-11 w-full rounded-xl border bg-white px-3.5 text-[15px] text-ink outline-none transition placeholder:text-slate-500 focus:border-brand focus:ring-4 focus:ring-brand/20 ${bad ? 'border-red-500' : 'border-slate-300'}`;
  const errCls = dark ? 'mt-1 text-[13px] font-semibold text-amber-200' : 'mt-1 text-[13px] font-medium text-red-700';

  if (code) {
    return (
      <div className={`rounded-2xl p-5 ${box}`} role="status" data-testid={`callback-done-${placement}`}>
        <p className={`flex items-center gap-2 text-[15.5px] font-semibold ${txt}`}><CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />{t.done} <span className="font-mono">{code}</span></p>
        <p className={`mt-1 text-[14px] ${sub}`}>{t.doneNote}</p>
      </div>
    );
  }
  return (
    <form noValidate onSubmit={onSubmit} className={`relative rounded-2xl p-5 ${box}`} {...(heading ? { 'aria-labelledby': `${uid}-t` } : { 'aria-label': label ?? t.title })} data-testid={`callback-${placement}`}>
      {heading && <p id={`${uid}-t`} className={`flex items-center gap-2.5 font-display text-[15.5px] font-semibold ${txt}`}><span className={`flex h-8 w-8 items-center justify-center rounded-lg ${dark ? 'bg-white/15 text-accent-200' : 'bg-brand-gradient-vivid text-white'}`}><PhoneCall className="h-4 w-4" aria-hidden="true" /></span>{heading}</p>}
      <div className={`${heading ? 'mt-4' : ''} grid gap-3 sm:grid-cols-[1fr_1fr_auto] ${layout === 'row-xl' ? 'lg:grid-cols-1 xl:grid-cols-[1fr_1fr_auto]' : ''}`}>
        <div>
          <label htmlFor={`${uid}-n`} className="sr-only">{t.name}</label>
          <input id={`${uid}-n`} name="fullName" autoComplete="name" maxLength={120} placeholder={t.name} value={name} onChange={ev => setName(ev.target.value)}
            className={input(err.name)} aria-invalid={err.name ? true : undefined} aria-describedby={err.name ? `${uid}-en` : undefined} />
          {err.name && <p id={`${uid}-en`} className={errCls}>{err.name}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-p`} className="sr-only">{t.phone}</label>
          <input id={`${uid}-p`} name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder={t.phone} value={phone} onChange={ev => setPhone(ev.target.value)}
            className={input(err.phone)} aria-invalid={err.phone ? true : undefined} aria-describedby={err.phone ? `${uid}-ep` : undefined} />
          {err.phone && <p id={`${uid}-ep`} className={errCls}>{err.phone}</p>}
        </div>
        <button type="submit" disabled={sending} className={`h-11 whitespace-nowrap rounded-xl px-5 font-display text-[15px] font-semibold transition disabled:opacity-70 ${dark ? 'bg-white text-brand-700 shadow-float hover:bg-brand-50' : 'btn-gradient text-white shadow-glow'}`}>
          {sending ? c.pages.form.sending : t.submit}
        </button>
      </div>
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" name="website" value={hp} onChange={ev => setHp(ev.target.value)} />
      </div>
      <label className={`mt-3 flex cursor-pointer gap-2.5 text-[13.5px] leading-relaxed ${sub}`}>
        <input type="checkbox" checked={consent} onChange={ev => setConsent(ev.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#2563EB]"
          aria-invalid={err.consent ? true : undefined} />
        <span>{t.consent} <Link to={path('privacy')} target="_blank" className={`font-semibold underline ${dark ? 'text-white' : 'text-brand'}`}>{c.pages.form.fields.consentLink}</Link>.</span>
      </label>
      {err.consent && <p className={errCls}>{err.consent}</p>}
      {err.form && <p role="alert" className={errCls}>{err.form}</p>}
    </form>
  );
}
