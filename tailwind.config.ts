import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#800000',
          dark: '#5A0000',
          light: '#A00000',
        },
        turmeric: {
          DEFAULT: '#FFD700',
          dark: '#E6C200',
          light: '#FFE44D',
        },
        teak: {
          DEFAULT: '#2B0000',
          dark: '#180000',
          light: '#420808',
        },
        cream: {
          DEFAULT: '#FDFBF7',
          dark: '#2A0404',
          light: '#FFFFFF',
        },
        clay: {
          DEFAULT: '#D4AF37',
          dark: '#B89628',
          light: '#E6C86E',
        },
        tvk: {
          maroon: {
            DEFAULT: '#800000',
            dark: '#5A0000',
            deep: '#3D0000',
            light: '#9E0000',
          },
          gold: {
            DEFAULT: '#FFD700',
            dark: '#E6C200',
            light: '#FFE44D',
            bright: '#FFEA00',
          },
        },
      },
      fontFamily: {
        sans: ['"TAU-Neythal"', 'var(--font-body-en)', 'system-ui', 'sans-serif'],
        serif: ['"TAU-Neythal"', 'var(--font-display-en)', 'serif'],
        mono: ['"TAU-Neythal"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        displayTa: ['"TAU-Neythal"', 'var(--font-display-ta)', 'serif'],
        displayEn: ['"TAU-Neythal"', '"Instrument Serif"', 'var(--font-display-en)', 'serif'],
        bodyTa: ['"TAU-Neythal"', 'var(--font-body-ta)', 'sans-serif'],
        bodyEn: ['"TAU-Neythal"', '"DM Sans"', 'var(--font-body-en)', 'sans-serif'],
        dots: ['"TAU-Neythal"', '"Doto"', 'var(--font-dots)', 'monospace'],
        quote: ['"TAU-Neythal"', '"Kavivanar"', 'var(--font-display-ta)', 'cursive'],
      },
      boxShadow: {
        'route-glow': '0 0 25px rgba(240, 168, 28, 0.4)',
        'bus-card': '0 10px 30px -10px rgba(59, 36, 22, 0.15)',
        'bus-card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
export default config
