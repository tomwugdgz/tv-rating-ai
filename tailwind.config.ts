import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          cosmic: '#050505',
          elevated: '#0F0F11',
          surface: '#17171A',
        },
        border: {
          subtle: '#27272A',
        },
        brand: {
          'china-red': '#DC2626',
          'tech-green': '#10B981',
        },
        text: {
          primary: '#FAFAFA',
          secondary: '#A1A1AA',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      letterSpacing: {
        tightish: '-0.015em',
      },
    },
  },
  plugins: [],
};

export default config;