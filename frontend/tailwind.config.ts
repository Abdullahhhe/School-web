import type { Config } from 'tailwindcss';

// نظام تصميم محدّث: ألوان حيوية متدرجة، بطاقات زجاجية، وحركة أكثر حيوية
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blueprint: {
          paper: '#F4F7FF', // خلفية فاتحة دافئة
          line: '#D9E2FB',
          deep: '#241B52',
          deeper: '#150F33',
        },
        brick: {
          DEFAULT: '#FF6B6B',
          dark: '#E04F4F',
        },
        leaf: {
          DEFAULT: '#34D399',
          dark: '#1FAE7F',
        },
        sun: {
          DEFAULT: '#FFC93C',
          dark: '#F0AC0E',
        },
        grape: {
          DEFAULT: '#8B5CF6',
          dark: '#6D33E0',
        },
        sky: {
          DEFAULT: '#38BDF8',
          dark: '#0EA5E9',
        },
        ink: '#1E1B3A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(var(--bp-line) 1px, transparent 1px), linear-gradient(90deg, var(--bp-line) 1px, transparent 1px)',
        'hero-glow':
          'radial-gradient(60% 60% at 20% 20%, rgba(139,92,246,0.18) 0%, transparent 60%), radial-gradient(50% 50% at 85% 15%, rgba(56,189,248,0.18) 0%, transparent 60%), radial-gradient(55% 55% at 75% 85%, rgba(255,107,107,0.15) 0%, transparent 60%)',
        'cta-gradient': 'linear-gradient(135deg, #FF6B6B 0%, #8B5CF6 60%, #38BDF8 100%)',
      },
      boxShadow: {
        brick: '0 6px 0 0 rgba(0,0,0,0.12)',
        'brick-lg': '0 8px 0 0 rgba(0,0,0,0.14)',
        glow: '0 10px 40px -10px rgba(139,92,246,0.45)',
        card: '0 4px 24px -6px rgba(30,27,58,0.12)',
      },
      borderRadius: {
        block: '1.25rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        pop: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -25px) scale(1.08)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.95)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        pop: 'pop 0.25s ease-out',
        blob: 'blob 9s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        'fade-up': 'fade-up 0.5s ease-out both',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
};

export default config;
