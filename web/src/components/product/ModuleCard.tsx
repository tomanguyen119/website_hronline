import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { SolutionIcon } from '../icons';
import { statusCounts } from './blocks';
import { useCopy } from './copy';

/**
 * Module card. `withStatus` adds an honest status footer computed from the module's feature list – only on pages that
 * load the full "solutions" content section (module pages); elsewhere only core fields exist (content/split.ts).
 */
export function ModuleCard({ k, compact = false, withStatus = false, dense = false }: { k: SolutionKey; compact?: boolean; withStatus?: boolean; dense?: boolean }) {
  const { c, path } = useLocale();
  const t = useCopy();
  const s = c.solutions[k];
  const n = withStatus && s.groups ? statusCounts(s.groups) : null;
  return (
    <Link to={path(`solution:${k}`)} className="group relative flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-card hover:ring-brand/40 motion-reduce:transform-none sm:p-6">
      <span className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand ring-1 ring-brand-100 transition-colors group-hover:bg-brand group-hover:text-white"><SolutionIcon k={k} className="h-[22px] w-[22px]" /></span>
        <ArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-brand" aria-hidden="true" />
      </span>
      <span className={`font-display font-bold leading-snug text-ink ${dense ? 'mt-3 text-[15px] sm:mt-4 sm:text-[17px]' : 'mt-4 text-[17px]'}`}>{s.name}</span>
      {!compact && <span className={`mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-muted ${dense ? 'hidden sm:block' : ''}`}>{s.short}</span>}
      {!compact && n && (
        <span className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-4 text-[12.5px] text-ink-soft">
          <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-accent-600" aria-hidden="true" />{n.live + n.partial} {t.features}</span>
          {n.roadmap > 0 && <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full ring-1 ring-slate-400" aria-hidden="true" />{n.roadmap} {t.roadmapItems}</span>}
        </span>
      )}
    </Link>
  );
}
