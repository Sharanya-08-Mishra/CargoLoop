/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#09111F',
          900: '#0F172A',
          800: '#1E293B',
        },
        emerald: {
          600: '#059669',
          500: '#10B981',
        },
      },
    },
  },
  plugins: [],
};
