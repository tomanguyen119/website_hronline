/**
 * Brand headline pattern: "A Smarter HR Platform for <accent>Modern Teams</accent>".
 * Renders the last `words` words (or an explicit `accent` substring) of a heading in the brand gradient.
 * Text content stays identical (SEO / a11y unaffected).
 */
export function AccentTail({ text, words = 2, accent, light = false }: { text: string; words?: number; accent?: string; light?: boolean }) {
  const cls = light ? 'text-gradient-light' : 'text-gradient';
  if (accent && text.includes(accent)) {
    const i = text.lastIndexOf(accent);
    return (
      <>
        {text.slice(0, i)}
        <span className={cls}>{accent}</span>
        {text.slice(i + accent.length)}
      </>
    );
  }
  const parts = text.trim().split(/\s+/);
  if (parts.length <= words) return <span className={cls}>{text}</span>;
  const head = parts.slice(0, parts.length - words).join(' ');
  const tail = parts.slice(parts.length - words).join(' ');
  return (
    <>
      {head} <span className={cls}>{tail}</span>
    </>
  );
}
