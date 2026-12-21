import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { AgentCode, ArticleKey, CategoryKey, IndustryKey, SolutionKey, StoryKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { shotSize, shotSrc, type ShotId } from '../content/shots';
import { agentCard } from '../content/agentCard';
import { SolutionIcon } from './icons';
import { agentIcons } from './agentIcons';

/** Cards used on several pages; kept here so a page does not pull another page's code. */
const card = 'group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-float motion-reduce:transition-none motion-reduce:hover:translate-y-0';
/** Thin gradient bar revealed along the top edge on hover. */
const topBar = <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 rounded-t-2xl bg-brand-gradient-vivid transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" aria-hidden="true" />;

function Thumb({ id, className = '' }: { id: ShotId; className?: string }) {
  const { width, height } = shotSize(id);
  return (
    <div className={`shot-ph overflow-hidden rounded-t-2xl border-b border-slate-200 ${className}`}>
      <img data-shot="" src={shotSrc(id, true)} width={width} height={height} alt="" loading="lazy" decoding="async"
        onError={e => { e.currentTarget.style.visibility = 'hidden'; }}
        className="aspect-[16/9] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]" />
    </div>
  );
}

export function SolutionCard({ k, compact = false }: { k: SolutionKey; compact?: boolean }) {
  const { c, path } = useLocale();
  const s = c.solutions[k];
  return (
    <Link to={path(`solution:${k}`)} className={`${card} p-5 sm:p-6`}>
      {topBar}
      <span className="flex items-center gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none"><SolutionIcon k={k} className="h-5 w-5" /></span>
        <span className="font-display text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{s.name}</span>
      </span>
      {!compact && <span className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>}
      <span className="mt-4 inline-flex items-center gap-1 font-display text-[13.5px] font-semibold text-brand-700">{c.ui.cta.details}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
    </Link>
  );
}

export function IndustryCard({ k }: { k: IndustryKey }) {
  const { c, path } = useLocale();
  const s = c.industries[k];
  return (
    <Link to={path(`industry:${k}`)} className={card}>
      {topBar}
      {s.shot && <Thumb id={s.shot} />}
      <span className="flex flex-1 flex-col p-5">
        <span className="font-display text-[17px] font-bold text-ink transition-colors group-hover:text-brand-700">{s.name}</span>
        <span className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>
        <span className="mt-4 inline-flex items-center gap-1 font-display text-[13.5px] font-semibold text-brand-700">{c.ui.cta.details}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
      </span>
    </Link>
  );
}

export function AgentCardLink({ code, dark = false }: { code: AgentCode; dark?: boolean }) {
  const { c, path } = useLocale();
  const a = agentCard(c, code);
  const I = agentIcons[a.icon];
  return (
    <Link to={path(`agent:${code}`)} className={dark ? 'group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent-300/50 hover:bg-white/[0.09] motion-reduce:transition-none motion-reduce:hover:translate-y-0' : `${card} p-5`}>
      {!dark && topBar}
      <span className="flex items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${dark ? 'bg-gradient-to-br from-brand-500/40 to-accent-500/40 text-white ring-1 ring-white/15' : 'bg-navy text-accent-300 ring-1 ring-navy-700 transition group-hover:bg-brand-gradient-vivid group-hover:text-white'}`}><I className="h-5 w-5" aria-hidden="true" /></span>
        <span className={`font-display text-[16px] font-bold leading-snug ${dark ? 'text-white' : 'text-ink transition-colors group-hover:text-brand-700'}`}>{a.name}</span>
      </span>
      <span className={`mt-3 flex-1 text-[14px] leading-relaxed ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{a.short}</span>
      <span className={`mt-4 self-start rounded-md px-1.5 py-0.5 font-mono text-[11.5px] ${dark ? 'bg-white/10 text-white/75' : 'bg-brand-50 text-brand-700'}`}>{a.code}</span>
    </Link>
  );
}

export function StoryCard({ k }: { k: StoryKey }) {
  const { c, locale, path } = useLocale();
  const s = c.stories?.[k];
  if (!s) return null;
  return (
    <Link to={path(`story:${k}`)} className={card}>
      {topBar}
      {s.cover ? <Thumb id={s.cover} /> : null}
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex items-center gap-3">
          {s.logo && <img src={`/images/customers/${s.logo}`} width={40} height={40} alt="" loading="lazy" className="h-10 w-10 rounded-md object-contain ring-1 ring-slate-200" />}
          <span className="min-w-0">
            <span className="block font-display text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-700">{s.kind === 'news' ? c.ui.story.news : s.industry}</span>
            <span className="block truncate text-[14px] font-semibold text-ink">{s.customer}</span>
          </span>
        </span>
        <span className="mt-3 font-display text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{s.title}</span>
        <span className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.summary}</span>
        <span className="mt-4 text-[13px] text-ink-soft">{formatDate(s.date, locale)}</span>
      </span>
    </Link>
  );
}

export function ArticleCard({ k }: { k: ArticleKey }) {
  const { c, locale, path } = useLocale();
  const a = c.articles[k];
  if (!a) return null;
  const cat = c.pages.insights.categories[a.category as CategoryKey]?.name ?? a.category;
  return (
    <Link to={path(`article:${k}`)} className={card}>
      {topBar}
      <Thumb id={a.cover} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="inline-flex self-start rounded-full bg-accent-50 px-2.5 py-0.5 font-display text-[11.5px] font-bold uppercase tracking-[0.1em] text-accent-700 ring-1 ring-inset ring-accent-100">{cat}</span>
        <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{a.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{a.description}</p>
        <p className="mt-4 text-[13px] text-ink-soft">{formatDate(a.published, locale)} · {a.readingMinutes} {c.ui.article.minutes}</p>
      </div>
    </Link>
  );
}
