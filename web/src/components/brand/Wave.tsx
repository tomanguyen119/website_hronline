/**
 * HROnline brand motif (Brand Identity System): soft blue→teal waves + the teal "person" dot.
 * Purely decorative (aria-hidden). Position with className (usually `absolute inset-x-0 bottom-0`).
 */
import { useId } from 'react';

type Tone = 'light' | 'dark';

/** Layered flowing waves, full width. `tone="dark"` for navy / gradient backgrounds. */
export function BrandWaves({ className = '', tone = 'light', flip = false }: { className?: string; tone?: Tone; flip?: boolean }) {
  const id = useId().replace(/:/g, '');
  const o = tone === 'dark' ? [0.22, 0.14, 0.1] : [0.18, 0.12, 0.08];
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none block w-full ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <defs>
        <linearGradient id={`w${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#00B3A4" />
        </linearGradient>
      </defs>
      <path fill={`url(#w${id})`} opacity={o[2]} d="M0 120C180 60 360 40 560 80s400 110 600 80 240-70 280-80v220H0Z" />
      <path fill={`url(#w${id})`} opacity={o[1]} d="M0 150c200-50 420-70 640-30s380 90 560 70c100-10 180-40 240-60v90H0Z" />
      <path fill={`url(#w${id})`} opacity={o[0]} d="M0 180c240-40 480-50 720-20s420 50 720 0v60H0Z" />
    </svg>
  );
}

/** Single swoosh stroke with the teal dot, echoing the logo's "person" gesture. */
export function BrandSwoosh({ className = '', tone = 'light' }: { className?: string; tone?: Tone }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 400 140" aria-hidden="true" focusable="false" className={`pointer-events-none block ${className}`}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={tone === 'dark' ? '#93B8FD' : '#2563EB'} />
          <stop offset="1" stopColor={tone === 'dark' ? '#4FD3C6' : '#00B3A4'} />
        </linearGradient>
      </defs>
      <path d="M12 96C110 132 250 120 388 54" fill="none" stroke={`url(#s${id})`} strokeWidth="14" strokeLinecap="round" />
      <circle cx="78" cy="40" r="18" fill={tone === 'dark' ? '#4FD3C6' : '#00B3A4'} />
    </svg>
  );
}

/** Blurred blue/teal glow blobs for hero backgrounds. */
export function BrandGlow({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-500/25 blur-3xl" />
      <div className="absolute -right-20 top-10 h-[24rem] w-[24rem] rounded-full bg-accent-400/25 blur-3xl" />
    </div>
  );
}
