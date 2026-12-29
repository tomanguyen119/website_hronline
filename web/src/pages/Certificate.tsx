/** Certificate (/chung-nhan?ma=CODE) and verification (/xac-thuc-chung-nhan?ma=CODE) pages. Both noindex; the code is read on the client. */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Download, Linkedin, Printer, SearchX, ShieldCheck } from 'lucide-react';
import type { PageDef } from '../i18n/routes';
import { site } from '../config/site';
import { Button, Callout, LinkButton, Section } from '../components/ui';
import { KcHero, KcNav } from '../components/knowledge/kc';
import { useQ } from '../components/quiz/parts';
import { CERT_H, CERT_W, CertificateSvg, certDate } from '../components/quiz/CertificateSvg';
import { lookupCertificate, type CertificateInfo } from '../lib/certifyApi';
import { kcPages } from '../knowledge/ui';
import interUrl from '../assets/fonts/inter-vi-wght.woff2?url';

type State = { s: 'idle' } | { s: 'loading'; code: string } | { s: 'ok'; info: CertificateInfo } | { s: 'notFound'; code: string } | { s: 'error'; rate: boolean };

const verifyUrl = (code: string, l: 'vi' | 'en') => `${site.url}${l === 'vi' ? '/xac-thuc-chung-nhan' : '/en/verify-certificate'}?ma=${encodeURIComponent(code)}`;

/** Reads ?ma= after hydration (the prerendered HTML has no query) and looks the code up. */
function useLookup() {
  const [state, setState] = useState<State>({ s: 'idle' });
  const run = async (code: string) => {
    const c = code.trim();
    if (!c) { setState({ s: 'idle' }); return; }
    setState({ s: 'loading', code: c });
    const r = await lookupCertificate(c);
    if (r.ok) setState({ s: 'ok', info: r.data });
    else if (r.kind === 'notFound' || r.kind === 'validation') setState({ s: 'notFound', code: c });
    else setState({ s: 'error', rate: r.kind === 'rateLimited' });
  };
  const [initial, setInitial] = useState('');
  useEffect(() => { const m = new URLSearchParams(window.location.search).get('ma') ?? ''; setInitial(m); if (m) void run(m); }, []);
  return { state, run, initial };
}

function CodeForm({ initial, onSubmit, busy, id }: { initial: string; onSubmit: (c: string) => void; busy: boolean; id: string }) {
  const { q } = useQ();
  const [v, setV] = useState(initial);
  useEffect(() => setV(initial), [initial]);
  return (
    <form role="search" className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={e => { e.preventDefault(); onSubmit(v); }}>
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="text-[14.5px] font-semibold text-ink">{q.verify.label}</label>
        <input id={id} value={v} onChange={e => setV(e.target.value)} placeholder={q.verify.placeholder} autoComplete="off" spellCheck={false} maxLength={40}
          className="mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 font-mono text-[16px] uppercase tracking-wide text-ink placeholder:text-ink-soft focus:border-brand-600" />
      </div>
      <Button type="submit" disabled={busy}>{busy ? q.verify.checking : q.verify.submit}</Button>
    </form>
  );
}

const setQuery = (code: string) => { const u = new URL(window.location.href); if (code) u.searchParams.set('ma', code.trim()); else u.searchParams.delete('ma'); window.history.replaceState(window.history.state, '', u); };

/* ───────────── Certificate ───────────── */

async function svgToPng(svg: SVGSVGElement, scale = 3): Promise<Blob> {
  const font = await fetch(interUrl).then(r => r.blob()).then(b => new Promise<string>(res => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.readAsDataURL(b); }));
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', String(CERT_W * scale)); clone.setAttribute('height', String(CERT_H * scale));
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = `@font-face{font-family:'Inter Variable';font-weight:100 900;src:url(${font}) format('woff2')}`;
  clone.insertBefore(style, clone.firstChild);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    await new Promise(r => setTimeout(r, 60));
    const c = document.createElement('canvas'); c.width = CERT_W * scale; c.height = CERT_H * scale;
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return await new Promise<Blob>((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('png'))), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}

const PRINT_CSS = `@page{size:A4 landscape;margin:0}
@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}body>*:not(#cert-print){display:none!important}#cert-print{display:block!important;width:297mm;height:210mm;overflow:hidden;break-inside:avoid;page-break-after:avoid}#cert-print svg{width:297mm!important;height:210mm!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
#cert-print{display:none}`;

/** How certificates work (practice → exam → print and share), shown under the code forms so the pages are not a lone input. */
function CertSteps() {
  const { locale: l, path, q } = useQ();
  return (
    <section aria-labelledby="cert-how" className="mx-auto mt-14 max-w-site">
      <h2 id="cert-how" className="text-[22px] font-bold leading-tight text-ink sm:text-[26px]">{q.index.how}</h2>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {q.index.steps.map(([title, text], i) => (
          <li key={title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[14px] font-bold text-white" aria-hidden="true">{i + 1}</span>
            <h3 className="mt-3 text-h4 font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6"><LinkButton to={path('quizzes')} variant="outline" arrow>{kcPages[l]['kc-quizzes'].name}</LinkButton></p>
    </section>
  );
}

export function CertificatePage({ page }: { page: PageDef }) {
  const { locale: l, path, q } = useQ();
  const { state, run, initial } = useLookup();
  const [busy, setBusy] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setMounted(true), []);
  const info = state.s === 'ok' ? state.info : null;
  const png = async () => {
    const svg = ref.current?.querySelector('svg'); if (!svg || !info) return;
    setBusy(true);
    try {
      const b = await svgToPng(svg);
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `hronline-chung-nhan-${info.code}.png`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } finally { setBusy(false); }
  };
  const linkedIn = info ? `https://www.linkedin.com/profile/add?${new URLSearchParams({
    startTask: 'CERTIFICATION_NAME', name: `${info.exam.title[l]} – ${l === 'vi' ? 'Bài đánh giá kiến thức nhân sự' : 'HR knowledge assessment'}`, organizationName: 'HROnline',
    issueYear: String(new Date(info.issuedAt).getUTCFullYear()), issueMonth: String(new Date(info.issuedAt).getUTCMonth() + 1), certUrl: verifyUrl(info.code, l), certId: info.code,
  })}` : '';
  const btn = 'inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-white px-4 text-[14.5px] font-semibold text-ink hover:border-brand-300 hover:text-brand-700 disabled:opacity-60';
  return (
    <>
      <style>{PRINT_CSS}</style>
      <KcHero page={page} title={kcPages[l]['kc-certificate'].name} lead={info ? info.fullName : q.cert.enterCode} />
      <KcNav current="quizzes" />
      <Section size="sm">
        {state.s === 'idle' && <><div className="mx-auto max-w-xl"><CodeForm id="cert-code" initial={initial} busy={false} onSubmit={c => { setQuery(c); void run(c); }} /></div><CertSteps /></>}
        {state.s === 'loading' && <p role="status" className="text-center text-ink-muted">{q.cert.loading}</p>}
        {state.s === 'notFound' && (
          <div className="mx-auto max-w-xl space-y-5">
            <div role="alert"><Callout tone="warn">{q.cert.notFound}</Callout></div>
            <CodeForm id="cert-code" initial={state.code} busy={false} onSubmit={c => { setQuery(c); void run(c); }} />
          </div>
        )}
        {state.s === 'error' && <div role="alert" className="mx-auto max-w-xl"><Callout tone="warn">{state.rate ? q.verify.rateLimited : q.verify.error}</Callout></div>}
        {info && (
          <div className="space-y-6">
            {info.status === 'revoked' && <div role="alert"><Callout tone="warn">{q.cert.revoked}</Callout></div>}
            <div ref={ref} className={`mx-auto max-w-[1123px] overflow-hidden rounded-xl border border-line bg-white ${info.status === 'revoked' ? 'opacity-50 grayscale' : ''}`}>
              <CertificateSvg info={info} locale={l} verifyUrl={verifyUrl(info.code, l)} />
            </div>
            {info.status === 'valid' && (
              <section aria-labelledby="cert-actions" className="mx-auto max-w-[1123px]">
                <h2 id="cert-actions" className="sr-only">{q.cert.actions}</h2>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={btn} onClick={() => window.print()}><Printer className="h-4 w-4" aria-hidden="true" />{q.cert.print}</button>
                  <button type="button" className={btn} onClick={png} disabled={busy}><Download className="h-4 w-4" aria-hidden="true" />{q.cert.png}</button>
                  <a className={btn} href={linkedIn} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" aria-hidden="true" />{q.cert.linkedin}<span className="sr-only"> {q.share.newTab}</span></a>
                  <Link className={btn} to={`${path('verify-certificate')}?ma=${encodeURIComponent(info.code)}`}><ShieldCheck className="h-4 w-4" aria-hidden="true" />{q.cert.verifyLink}</Link>
                </div>
                <p className="mt-3 text-[13.5px] text-ink-muted">{q.cert.tip}</p>
                <p className="mt-1 text-[13.5px] text-ink-muted">{q.cert.small}</p>
              </section>
            )}
          </div>
        )}
      </Section>
      {mounted && info && info.status === 'valid' && createPortal(<div id="cert-print" aria-hidden="true"><CertificateSvg info={info} locale={l} verifyUrl={verifyUrl(info.code, l)} id="certp" /></div>, document.body)}
    </>
  );
}

/* ───────────── Verification ───────────── */

export function VerifyPage({ page }: { page: PageDef }) {
  const { locale: l, path, q } = useQ();
  const { state, run, initial } = useLookup();
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.s === 'ok' || state.s === 'notFound') status.current?.focus(); }, [state.s]);
  const v = q.verify;
  const info = state.s === 'ok' ? state.info : null;
  const rows: [string, string][] = info ? [
    [v.fields.name, info.fullName], [v.fields.exam, info.exam.title[l]], [v.fields.score, `${info.score}/${info.total} (${info.percent}%)`],
    [v.fields.band, q.examBands[info.band] ?? info.band], [v.fields.date, certDate(info.issuedAt, l)],
    [v.fields.status, info.status === 'valid' ? v.valid : v.revoked], [v.fields.issuer, info.issuer[l]], [v.fields.code, info.code],
  ] : [];
  return (
    <>
      <KcHero page={page} title={kcPages[l]['kc-verify'].name} lead={v.lead} />
      <KcNav current="quizzes" />
      <Section size="sm">
        <div className="mx-auto max-w-2xl space-y-6">
          <CodeForm id="verify-code" initial={state.s === 'notFound' ? state.code : info ? info.code : initial} busy={state.s === 'loading'} onSubmit={c => { setQuery(c); void run(c); }} />
          <div ref={status} tabIndex={-1} aria-live="polite" className="outline-none">
            {state.s === 'loading' && <p className="text-ink-muted">{v.checking}</p>}
            {state.s === 'error' && <Callout tone="warn">{state.rate ? v.rateLimited : v.error}</Callout>}
            {state.s === 'notFound' && (
              <div className="rounded-2xl border border-red-300 bg-red-50 p-6">
                <p className="flex items-center gap-2 text-h4 font-semibold text-red-800"><SearchX className="h-5 w-5" aria-hidden="true" />{v.notFound}</p>
                <p className="mt-2 text-[15px] text-ink">{v.notFoundText}</p>
              </div>
            )}
            {info && (
              <div className={`rounded-2xl border p-6 ${info.status === 'valid' ? 'border-accent-300 bg-mint' : 'border-amber-300 bg-amber-50'}`}>
                <p className={`flex items-center gap-2 text-h4 font-semibold ${info.status === 'valid' ? 'text-accent-800' : 'text-amber-900'}`}>
                  {info.status === 'valid' ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : <AlertTriangle className="h-5 w-5" aria-hidden="true" />}{info.status === 'valid' ? v.valid : v.revoked}
                </p>
                <p className="mt-2 text-[15px] text-ink">{info.status === 'valid' ? v.validText : v.revokedText}</p>
                <dl className="mt-5 grid gap-x-6 gap-y-3 rounded-xl border border-line bg-white p-5 sm:grid-cols-[auto_1fr]">
                  {rows.map(([k, val]) => <div key={k} className="contents"><dt className="text-[14px] font-semibold text-ink-muted">{k}</dt><dd className="min-w-0 break-words text-[15px] text-ink">{val}</dd></div>)}
                </dl>
                {info.status === 'valid' && <LinkButton to={`${path('certificate')}?ma=${encodeURIComponent(info.code)}`} variant="outline" className="mt-5">{v.viewCert}</LinkButton>}
              </div>
            )}
          </div>
          <p className="text-[13.5px] text-ink-muted">{v.note}</p>
          <p className="text-[13.5px] text-ink-muted">{q.cert.small}</p>
        </div>
        <CertSteps />
      </Section>
    </>
  );
}
