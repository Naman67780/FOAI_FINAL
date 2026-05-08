/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50:  '#fffdf7',
          100: '#fffaf0',   // page background
          200: '#fdf3e3',   // card background
          300: '#f5e6c8',
          400: '#e6d7bd',   // border color
          500: '#d4c4a0',
        },
        navy: {
          900: '#1a1a2e',
          800: '#16213e',
        },
        coral: {
          400: '#f07070',
          500: '#e05252',
          600: '#c43d3d',
        },
      },
      boxShadow: {
        card:    '0 1px 4px rgba(0,0,0,0.05)',
        'card-md':'0 4px 16px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        xl:  '0.875rem',
        '2xl':'1.25rem',
      },
      animation: {
        'spin-slow':  'spin 2s linear infinite',
        'fade-in':    'fadeIn 0.2s ease-out',
        'slide-up':   'slideUp 0.28s ease-out',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
