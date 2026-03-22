import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6df',
          300: '#5ceaca',
          400: '#2dd4b0',
          500: '#14b89a',
          600: '#0d9480',
          700: '#0f7668',
          800: '#115e54',
          900: '#134e46',
          950: '#042f2b',
        },
        warm: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
        },
        text: {
          primary: '#1a1a2e',
          secondary: '#4a4a68',
          muted: '#8888a0',
        },
        bg: {
          primary: '#ffffff',
          secondary: '#f8fffe',
          accent: '#f0fdf9',
        },
      },
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'sans-serif'],
      },
      borderRadius: {
        card: '1rem',
        button: '0.625rem',
      },
      boxShadow: {
        card: '0 2px 16px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.1)',
        header: '0 2px 8px rgba(0, 0, 0, 0.04)',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
};

export default config;
