import { LOGO_VIEWBOX, MARK_VIEWBOX, hPath, logoColors, onlinePath, rPath, swooshPath } from './logoPaths';

/**
 * Official HROnline logo as inline SVG, traced 1:1 from public/images/branding/hronline-logo-source.jpg (shape, proportions
 * and colours unchanged). Static files with the same paths: public/images/branding/hronline-logo(-white).svg / .png.
 *  - default:  HR blue + ONLINE / swoosh teal, for light backgrounds
 *  - inverted: HR white + teal, for navy backgrounds
 */
const RATIO = 1055 / 146;

export function Logo({ inverted = false, height = 36, title = 'HROnline' }: { inverted?: boolean; height?: number; title?: string }) {
  const blue = inverted ? '#FFFFFF' : logoColors.blue;
  const teal = inverted ? '#4FD3C6' : logoColors.teal;
  return (
    <svg viewBox={LOGO_VIEWBOX} width={Math.round(height * RATIO)} height={height} role="img" aria-label={title} className="block max-w-none" focusable="false">
      <path fill={blue} d={hPath + rPath} />
      <path fill={teal} d={swooshPath + onlinePath} />
    </svg>
  );
}

/** Symbol only (H + person swoosh): compact headers, admin, avatars. */
export function LogoMark({ className = 'h-8 w-8', inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path fill={inverted ? '#FFFFFF' : logoColors.blue} d={hPath} />
      <path fill={inverted ? '#4FD3C6' : logoColors.teal} d={swooshPath} />
    </svg>
  );
}
