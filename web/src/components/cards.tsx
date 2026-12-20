import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { AgentCode, ArticleKey, CategoryKey, IndustryKey, SolutionKey, StoryKey } from '../i18n/routes';
import { formatDate, useLocale } from '../i18n/context';
import { shotSize, shotSrc, type ShotId } from '../content/shots';
import { agentCard } from '../content/agentCard';
import { SolutionIcon } from './icons';
import { agentIcons } from './agentIcons';

/** Cards used on several pages; kept here so a page does not pull another page's code. */
const card = 'group flex h-full flex-col rounded-xl bg-white ring-1 ring-slate-200 transition hover:ring-brand/50 hover:shadow-card';

function Thumb({ id, className = '' }: { id: ShotId; className?: string }) {
  const { width, height } = shotSize(id);
  return (
    <div className={`shot-ph overflow-hidden border-b border-slate-200 ${className}`}>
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
      <span className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand ring-1 ring-brand-100 transition group-hover:bg-brand group-hover:text-white"><SolutionIcon k={k} className="h-5 w-5" /></span>
        <span className="font-display text-[17px] font-bold leading-snug text-ink">{s.name}</span>
      </span>
      {!compact && <span className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>}
      <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand">{c.ui.cta.details}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
    </Link>
  );
}

export function IndustryCard({ k }: { k: IndustryKey }) {
  const { c, path } = useLocale();
  const s = c.industries[k];
  return (
    <Link to={path(`industry:${k}`)} className={`${card} overflow-hidden`}>
      {s.shot && <Thumb id={s.shot} />}
      <span className="flex flex-1 flex-col p-5">
        <span className="font-display text-[17px] font-bold text-ink group-hover:text-brand">{s.name}</span>
        <span className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{s.short}</span>
        <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-semibold text-brand">{c.ui.cta.details}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
      </span>
    </Link>
  );
}

export function AgentCardLink({ code, dark = false }: { code: AgentCode; dark?: boolean }) {
  const { c, path } = useLocale();
  const a = agentCard(c, code);
  const I = agentIcons[a.icon];
  return (
    <Link to={path(`agent:${code}`)} className={`group flex h-full flex-col rounded-xl p-5 ring-1 transition ${dark ? 'bg-white/[0.04] ring-white/10 hover:bg-white/[0.07] hover:ring-accent/50' : 'bg-white ring-slate-200 hover:ring-brand/50 hover:shadow-card'}`}>
      <span className="flex items-center gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${dark ? 'bg-accent/15 text-accent-300' : 'bg-navy text-accent-300'}`}><I className="h-5 w-5" aria-hidden="true" /></span>
        <span className={`font-display text-[16px] font-bold leading-snug ${dark ? 'text-white' : 'text-ink'}`}>{a.name}</span>
      </span>
      <span className={`mt-3 flex-1 text-[14px] leading-relaxed ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{a.short}</span>
      <span className={`mt-4 font-mono text-[11.5px] ${dark ? 'text-white/40' : 'text-ink-soft'}`}>{a.code}</span>
    </Link>
  );
}

export function StoryCard({ k }: { k: StoryKey }) {
  const { c, locale, path } = useLocale();
  const s = c.stories?.[k];
  if (!s) return null;
  return (
    <Link to={path(`story:${k}`)} className={`${card} overflow-hidden`}>
      {s.cover ? <Thumb id={s.cover} /> : null}
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex items-center gap-3">
          {s.logo && <img src={`/images/customers/${s.logo}`} width={40} height={40} alt="" loading="lazy" className="h-10 w-10 rounded-md object-contain ring-1 ring-slate-200" />}
          <span className="min-w-0">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-accent-700">{s.kind === 'news' ? c.ui.story.news : s.industry}</span>
            <span className="block truncate text-[14px] font-semibold text-ink">{s.customer}</span>
          </span>
        </span>
        <span className="mt-3 font-display text-[17px] font-bold leading-snug text-ink group-hover:text-brand">{s.title}</span>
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
    <Link to={path(`article:${k}`)} className={`${card} overflow-hidden`}>
      <Thumb id={a.cover} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[12px] font-bold uppercase tracking-wider text-accent-700">{cat}</span>
        <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-ink group-hover:text-brand">{a.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[14.5px] leading-relaxed text-ink-muted">{a.description}</p>
        <p className="mt-4 text-[13px] text-ink-soft">{formatDate(a.published, locale)} · {a.readingMinutes} {c.ui.article.minutes}</p>
      </div>
    </Link>
  );
}
