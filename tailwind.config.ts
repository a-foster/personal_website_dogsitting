import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f1410',
          surface: '#1a1f1b',
          elevated: '#252b26',
          border: '#354037',
          text: {
            primary: '#e8ede9',
            secondary: '#b4c4b8',
            muted: '#7a8a7e',
          },
        },
        accent: {
          primary: '#4ade80',
          secondary: '#86efac',
          hover: '#22c55e',
        },
        earth: {
          brown: '#8b6f47',
          tan: '#c9a86a',
          sage: '#9ca986',
        },
        gradient: {
          from: '#4ade80',
          via: '#22c55e',
          to: '#16a34a',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': 'linear-gradient(rgba(74, 222, 128, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(74, 222, 128, 0.05) 1px, transparent 1px)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
