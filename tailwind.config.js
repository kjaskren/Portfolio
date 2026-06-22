/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0a',
          900: '#0a0a0a',
          800: '#141414',
          700: '#1f1f1f',
          600: '#2c2c2c',
          500: '#3d3d3d',
        },
        bone: {
          DEFAULT: '#f7f5f1',
          100: '#fbfaf8',
          200: '#f7f5f1',
          300: '#ece8e0',
          // Muted but accessible on dark backgrounds: ~7.4:1 contrast against ink-800/900 (WCAG AA/AAA for normal text).
          400: '#aaa59d',
        },
        gold: {
          DEFAULT: '#c9a24b',
          light: '#dcc07a',
          dark: '#9c7a32',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
