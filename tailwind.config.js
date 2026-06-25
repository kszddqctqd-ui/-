/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c9a05c',
        paper: '#f5f0e8',
        'paper-dark': '#3a322a',
        'xuan': '#1a1410',
        'xuan-card': '#2a2218',
        'xuan-surface': '#352c20',
      },
      fontFamily: {
        display: ['"ZhiMangXing"', 'cursive'],
        number: ['"KaiTi"', '"STKaiti"', 'serif'],
      },
      spacing: {
        'card': '1rem',
        'section': '1.5rem',
        'card-pad': '1.25rem',
      },
      animation: {
        'glow-rise': 'glow-rise 5s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.5s ease-out forwards',
      },
      keyframes: {
        'glow-rise': {
          '0%, 100%': { opacity: '0.2', transform: 'translateY(0)' },
          '50%': { opacity: '0.6', transform: 'translateY(-8px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionDuration: {
        'slow': '1000ms',
        'base': '300ms',
      },
      boxShadow: {
        'paper': '0 2px 8px rgba(0,0,0,0.3)',
        'card': '0 4px 16px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
};
