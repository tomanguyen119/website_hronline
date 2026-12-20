/** @type {import('tailwindcss').Config} */
// HROnline design tokens. Blue and teal are sampled from the official logo (public/images/branding/hronline-logo-source.jpg):
// brand-600 #286CB4 = the "HR" blue, accent-500 #00A498 = the "ONLINE" teal. Navy is reserved for AI / technology sections.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#286CB4', 50: '#EFF5FC', 100: '#DCE8F7', 200: '#B9D1EF', 300: '#8DB3E3', 400: '#5A8FD3', 500: '#3A7AC6', 600: '#286CB4', 700: '#1F5794', 800: '#1A4576', 900: '#13325A' },
        accent: { DEFAULT: '#00A498', 50: '#E7F7F5', 100: '#C6EEE9', 200: '#93DED5', 300: '#5ACDC0', 400: '#2CC4B4', 500: '#00A498', 600: '#008C82', 700: '#00706A', 800: '#05564F' },
        navy: { DEFAULT: '#0B1B33', 700: '#132A4A', 800: '#0E2140', 900: '#071226' },
        canvas: '#F5F7FA',
        ink: { DEFAULT: '#0F172A', muted: '#475569', soft: '#64748B' },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', 'Manrope', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1280px' },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.05), 0 6px 20px -10px rgba(15,23,42,.16)',
        shot: '0 30px 70px -30px rgba(19,50,90,.45), 0 10px 24px -12px rgba(19,50,90,.18)',
        float: '0 18px 40px -16px rgba(19,50,90,.38)',
      },
    },
  },
  plugins: [],
};
