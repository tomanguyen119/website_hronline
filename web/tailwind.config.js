/** @type {import('tailwindcss').Config} */
// HROnline design tokens – Brand Identity v2 (docs/brand/brand-identity-v2.png, docs/DESIGN_SYSTEM.md):
//   Primary #2878C8 (brand-600) · Secondary #00A99D (accent-500) · Accent #14BBA6 (accent-300)
//   Background #E8F5FC (tint) · Surface #E3F8F3 (mint) · White. Navy #0B2545 for dark bands and the footer only.
//   Typography: Inter only (400/500/600/700). Motif: the wave swoosh (components/brand/Wave.tsx).
// Text on white: brand-600/700, accent-700 (accent 300/500 are for fills, icons and text on navy only – contrast).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2878C8', 50: '#F3F9FD', 100: '#E8F5FC', 200: '#C8E2F5', 300: '#97C6EC', 400: '#5AA2DD', 500: '#3A8AD2', 600: '#2878C8', 700: '#1E62A8', 800: '#1A4F87', 900: '#153F6B' },
        accent: { DEFAULT: '#00A99D', 50: '#E3F8F3', 100: '#C7EFE6', 200: '#93E0D2', 300: '#14BBA6', 400: '#08B0A0', 500: '#00A99D', 600: '#00968B', 700: '#007A70', 800: '#05625A' },
        navy: { DEFAULT: '#0B2545', 600: '#1F3B63', 700: '#163257', 800: '#0E2B4F', 900: '#081C36' },
        tint: '#E8F5FC',
        mint: '#E3F8F3',
        canvas: '#F4F9FD',
        line: '#DCE7F1',
        ink: { DEFAULT: '#0B1F3A', muted: '#45556C', soft: '#5A6A80' },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      // Type scale (size / line-height / tracking). Headings use font-bold (700) or font-semibold (600).
      fontSize: {
        'display-xl': ['clamp(2.125rem, 1.5rem + 3.4vw, 4rem)', { lineHeight: '1.06', letterSpacing: '-0.035em' }],
        display: ['clamp(2rem, 1.5rem + 2.2vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        h2: ['clamp(1.75rem, 1.35rem + 1.6vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        h3: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.015em' }],
        h4: ['1.0625rem', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        lead: ['1.1875rem', { lineHeight: '1.6', letterSpacing: '-0.005em' }],
        body: ['1rem', { lineHeight: '1.65' }],
        small: ['0.875rem', { lineHeight: '1.55' }],
        eyebrow: ['0.78125rem', { lineHeight: '1.2', letterSpacing: '0.12em' }],
      },
      backgroundImage: {
        // Kept for compatibility. Flat, restrained: no gradients behind or on text.
        'brand-gradient': 'linear-gradient(120deg, #2878C8 0%, #1E62A8 100%)',
        // Decorative fills only (thin rules, dots, progress bars).
        'brand-gradient-vivid': 'linear-gradient(120deg, #2878C8 0%, #00A99D 100%)',
        'brand-gradient-soft': 'linear-gradient(180deg, #F3F9FD 0%, #E8F5FC 100%)',
        'brand-gradient-dark': 'linear-gradient(160deg, #0B2545 0%, #0E2B4F 60%, #0B2545 100%)',
      },
      maxWidth: { site: '1240px', prose: '68ch' },
      borderRadius: { card: '1rem' },
      boxShadow: {
        card: '0 1px 2px rgba(11,37,69,.04), 0 2px 8px -2px rgba(11,37,69,.06)',
        lift: '0 1px 2px rgba(11,37,69,.04), 0 16px 32px -16px rgba(11,37,69,.18)',
        shot: '0 1px 3px rgba(11,37,69,.06), 0 40px 80px -32px rgba(11,37,69,.32)',
        float: '0 24px 48px -20px rgba(11,37,69,.28)',
        glow: '0 1px 2px rgba(11,37,69,.08), 0 6px 16px -8px rgba(40,120,200,.5)',
      },
    },
  },
  plugins: [],
};
