/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
        display: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eff7f3',
          100: '#dceee6',
          200: '#bfded0',
          300: '#94c8b2',
          400: '#65ab90',
          500: '#458f75',
          600: '#33785f',
          700: '#2c634f',
          800: '#285041',
          900: '#224337',
          950: '#142c23',
        },
        surface: {
          0: '#ffffff',
          50: '#f6f8f6',
          100: '#edf1ee',
          200: '#dfe6e1',
          300: '#cbd5ce',
          400: '#96a49b',
          500: '#6d7d73',
          600: '#536258',
          700: '#435148',
          800: '#37463f',
          900: '#1d2924',
          950: '#121a16',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in': 'slideIn 0.25s ease-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-10px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
