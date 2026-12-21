/** @type {import('tailwindcss').Config} */
// HROnline design tokens – HrOnline Brand Identity System (2026-12):
//   Blue #2563EB (brand-600), Teal #00B3A4 (accent-500), Gradient #2563EB → #00B3A4, Dark Neutral #0F172A, Light Neutral #F3F6F9.
//   Typography: Montserrat (display/headings), Inter (body). Motif: the teal "person" dot + wave swoosh (components/brand/Wave.tsx).
// Text on white: use brand-600/700 and accent-700 (teal 500 is for fills, icons and large display text only – contrast).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2563EB', 50: '#EFF5FF', 100: '#DBE8FE', 200: '#BFD5FE', 300: '#93B8FD', 400: '#6094FA', 500: '#3B76F6', 600: '#2563EB', 700: '#1D4FD8', 800: '#1E40AF', 900: '#1E3A8A' },
        accent: { DEFAULT: '#00B3A4', 50: '#E6F8F6', 100: '#C3EFEA', 200: '#8FE2D9', 300: '#4FD3C6', 400: '#1CC4B5', 500: '#00B3A4', 600: '#00988B', 700: '#007A70', 800: '#05625A' },
        navy: { DEFAULT: '#0F172A', 700: '#1E2A47', 800: '#131D36', 900: '#0A1022' },
        canvas: '#F3F6F9',
        ink: { DEFAULT: '#0F172A', muted: '#475569', soft: '#5B6678' },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Montserrat Variable"', 'Montserrat', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // Use behind text (white text ≥ 4.5:1 on every stop).
        'brand-gradient': 'linear-gradient(120deg, #2563EB 0%, #00857A 100%)',
        // Pure brand gradient for decorative fills only (icons, bars, rules, dots) – not behind body text.
        'brand-gradient-vivid': 'linear-gradient(120deg, #2563EB 0%, #00B3A4 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, #EFF5FF 0%, #E6F8F6 100%)',
        'brand-gradient-dark': 'linear-gradient(135deg, #1E3A8A 0%, #1D4FD8 45%, #00857A 100%)',
      },
      maxWidth: { site: '1280px' },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.05), 0 8px 24px -12px rgba(37,99,235,.18)',
        shot: '0 30px 70px -30px rgba(30,58,138,.45), 0 10px 24px -12px rgba(30,58,138,.18)',
        float: '0 18px 40px -16px rgba(30,58,138,.38)',
        glow: '0 10px 30px -10px rgba(37,99,235,.55)',
      },
    },
  },
  plugins: [],
};
