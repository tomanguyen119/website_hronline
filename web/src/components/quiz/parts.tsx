/** Shared pieces of the quiz pages: answer options, result bars, share box. */
import { useEffect, useState, type ReactNode } from 'react';
import { site } from '../../config/site';
import { Check, Copy, Download, Facebook, Linkedin, MessageCircle, X } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { quizStrings } from '../../knowledge/quizStrings';
import { downloadBlob, renderShareImage, type ShareCard } from './shareImage';

export const useQ = () => { const l = useLocale(); return { ...l, q: quizStrings[l.locale] }; };

/** One radio option. `state` marks the option after checking (with an icon and text, not colour alone). */
export function Choice({ name, value, checked, onChange, disabled, state, children, label }: {
  name: string; value: number; checked: boolean; onChange: (v: number) => void; disabled?: boolean; state?: 'correct' | 'wrong'; children: ReactNode; label?: string;
}) {
  const tone = state === 'correct' ? 'border-accent-600 bg-mint' : state === 'wrong' ? 'border-red-600 bg-red-50' : checked ? 'border-brand-600 bg-brand-50' : 'border-line bg-white hover:border-brand-300';
  return (
    <label className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[15.5px] leading-snug text-ink transition-colors focus-within:ring-2 focus-within:ring-brand-600 focus-within:ring-offset-2 ${tone} ${disabled ? 'cursor-default' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange(value)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
      <span className="min-w-0 flex-1 break-words">{children}</span>
      {state === 'correct' && <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-accent-700"><Check className="h-4 w-4" aria-hidden="true" />{label}</span>}
      {state === 'wrong' && <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-red-700"><X className="h-4 w-4" aria-hidden="true" />{label}</span>}
    </label>
  );
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-brand-100" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
      <div className="h-full rounded-full bg-brand-600 transition-[width]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

/** Horizontal bar chart in HTML (labels never clipped; values readable by screen readers). */
export function ResultBars({ title, bars, highlight }: { title: string; bars: { key: string; label: string; value: number; note?: string }[]; highlight?: string }) {
  return (
    <figure className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <figcaption className="mb-4 text-[15px] font-semibold text-ink">{title}</figcaption>
      <ul className="space-y-4">
        {bars.map(b => (
          <li key={b.key}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[15px]">
              <span className={`min-w-0 break-words font-semibold ${b.key === highlight ? 'text-brand-700' : 'text-ink'}`}>{b.label}{b.note && <span className="ml-2 text-[13px] font-medium text-ink-muted">{b.note}</span>}</span>
              <span className="font-semibold tabular-nums text-ink">{Math.round(b.value)}%</span>
            </div>
            <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-brand-100" aria-hidden="true">
              <div className={`h-full rounded-full ${b.key === highlight ? 'bg-brand-600' : 'bg-accent-500'}`} style={{ width: `${Math.max(2, Math.min(100, b.value))}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Share links (Facebook, LinkedIn, Zalo, copy) for `url`, plus optional downloadable images. */
export function ShareBox({ url, card, fileBase }: { url: string; title: string; card?: ShareCard; fileBase?: string }) {
  const { q } = useQ();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const u = encodeURIComponent(url);
  const copy = async (m: string) => {
    try { await navigator.clipboard.writeText(url); setMsg(m); } catch { setMsg(url); }
  };
  useEffect(() => {
    // Official Zalo share SDK (sp.zalo.me), loaded once and only on pages with a share box.
    if (typeof document === 'undefined' || document.getElementById('zalo-sdk')) { (window as unknown as { ZaloSocialSDK?: { reload?: () => void } }).ZaloSocialSDK?.reload?.(); return; }
    const sc = document.createElement('script'); sc.id = 'zalo-sdk'; sc.async = true; sc.src = 'https://sp.zalo.me/plugins/sdk.js';
    document.body.appendChild(sc);
  }, [url]);
  const image = async (format: 'square' | 'story') => {
    if (!card) return;
    setBusy(true);
    try { downloadBlob(await renderShareImage(card, format), `${fileBase ?? 'hronline-ket-qua'}-${format}.png`); } finally { setBusy(false); }
  };
  const btn = 'inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-white px-4 text-[14.5px] font-semibold text-ink hover:border-brand-300 hover:text-brand-700';
  return (
    <section aria-labelledby="share-title" className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h2 id="share-title" className="text-h4 font-semibold text-ink">{q.share.title}</h2>
      <p className="mt-1 text-[14.5px] text-ink-muted">{q.share.text}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer"><Facebook className="h-4 w-4" aria-hidden="true" />{q.share.facebook}<span className="sr-only"> {q.share.newTab}</span></a>
        <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4" aria-hidden="true" />{q.share.linkedin}<span className="sr-only"> {q.share.newTab}</span></a>
        <div className={`zalo-share-button ${btn} cursor-pointer`} role="button" tabIndex={0} data-href={url} data-oaid={site.contact.zaloOaId} data-layout="1" data-color="blue" data-customize="true"><MessageCircle className="h-4 w-4" aria-hidden="true" />{q.share.zalo}</div>
        <button type="button" className={btn} onClick={() => copy(q.share.copied)}><Copy className="h-4 w-4" aria-hidden="true" />{q.share.copy}</button>
      </div>
      {card && (
        <>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btn} disabled={busy} onClick={() => image('square')}><Download className="h-4 w-4" aria-hidden="true" />{q.share.square}</button>
            <button type="button" className={btn} disabled={busy} onClick={() => image('story')}><Download className="h-4 w-4" aria-hidden="true" />{q.share.story}</button>
          </div>
          <p className="mt-2 text-[13px] text-ink-muted">{q.share.imageNote}</p>
        </>
      )}
      <p className="mt-2 min-h-[1.25rem] break-all text-[13.5px] font-medium text-accent-700" role="status">{msg}</p>
    </section>
  );
}
