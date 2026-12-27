import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Crumb } from '../seo/head';

export function Breadcrumbs({ trail, light = false, label }: { trail: Crumb[]; light?: boolean; label: string }) {
  return (
    <nav aria-label={label} className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1 text-[13.5px] ${light ? 'text-white/75' : 'text-ink-muted'}`}>
        {trail.map((b, i) => (
          <li key={b.path} className="inline-flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            {i === trail.length - 1
              ? <span aria-current="page" className={`font-semibold ${light ? 'text-white' : 'text-brand-700'}`}>{b.name}</span>
              : <Link to={b.path} className={`-my-1.5 inline-flex min-h-[44px] min-w-[44px] items-center underline-offset-4 hover:underline ${light ? 'hover:text-white' : 'hover:text-brand-700'}`}>{b.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
