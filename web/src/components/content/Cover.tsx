/**
 * Illustrated article cover (scripts/render-covers.mjs → /images/covers/<key>.webp, 1600×900, plus an 800w copy).
 * Decorative (alt=""): the title and category are always in the HTML next to it. A soft brand panel sits underneath,
 * so a missing file leaves a calm surface, not a hole.
 */
export const coverSrc = (key: string, small = false) => `/images/covers/${key}${small ? '-800' : ''}.webp`;
export const coverOg = (key: string, locale: string) => `/images/covers/og/${key}-${locale}.jpg`;

export function ArticleCover({ k, priority = false, sizes = '(min-width: 1024px) 400px, 100vw', className = '', zoom = true, chip }: {
  k: string; priority?: boolean; sizes?: string; className?: string; zoom?: boolean; chip?: string;
}) {
  return (
    <div className={`relative aspect-[16/9] overflow-hidden bg-[#EEF7FC] ${className}`}>
      <img src={coverSrc(k, !priority)} srcSet={`${coverSrc(k, true)} 800w, ${coverSrc(k)} 1600w`} sizes={sizes} width={1600} height={900} alt=""
        loading={priority ? 'eager' : 'lazy'} decoding="async" {...(priority ? { fetchpriority: 'high' } : {})}
        className={`absolute inset-0 h-full w-full object-cover ${zoom ? 'transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none' : ''}`} />
      {chip && (
        <span className="absolute left-3 top-3 inline-flex max-w-[85%] items-center gap-1.5 truncate rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-accent-700 shadow-sm ring-1 ring-accent-100 sm:left-4 sm:top-4">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden="true" />{chip}
        </span>
      )}
    </div>
  );
}
