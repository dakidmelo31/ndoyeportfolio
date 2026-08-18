import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#c9a84c',
        'gold-bright': '#e8c46a',
        'gold-dim': '#a07830',
        ember: '#e05c2a',
        'bg-primary': '#0a0a0a',
        'bg-secondary': '#111111',
        'bg-card': '#141414',
        'bg-elevated': '#1a1a1a',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['5rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        '8xl': ['6.5rem', { lineHeight: '1', letterSpacing: '-0.04em' }],
        '9xl': ['8rem', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-gold': 'pulse-gold 2s ease infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c9a84c, #e05c2a)',
        'card-gradient': 'linear-gradient(145deg, #141414, #0f0f0f)',
      },
    },
  },
  plugins: [],
}

export default config