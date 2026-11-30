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
          DEFAULT: '#C0462B',
          dark: '#A33720',
          light: '#D3583C',
        },
        turmeric: {
          DEFAULT: '#F0A81C',
          dark: '#D48E0D',
          light: '#FFBC33',
        },
        teak: {
          DEFAULT: '#3B2416',
          dark: '#24140B',
          light: '#533522',
        },
        cream: {
          DEFAULT: '#FBF1DC',
          dark: '#F0E2C3',
          light: '#FFF9ED',
        },
        clay: {
          DEFAULT: '#E3B58A',
          dark: '#C89667',
          light: '#EFC7A2',
        },
      },
      fontFamily: {
        displayTa: ['"Tiro Tamil"', 'var(--font-display-ta)', 'serif'],
        displayEn: ['"Instrument Serif"', 'var(--font-display-en)', 'serif'],
        bodyTa: ['"Mukta Malar"', 'var(--font-body-ta)', 'sans-serif'],
        bodyEn: ['"DM Sans"', 'var(--font-body-en)', 'sans-serif'],
        dots: ['"Doto"', 'var(--font-dots)', 'monospace'],
        quote: ['"Kavivanar"', 'cursive'],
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
