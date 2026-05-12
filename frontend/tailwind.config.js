/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefcff',
          100: '#d5f7ff',
          200: '#aeeeff',
          300: '#74e1ff',
          400: '#38ccff',
          500: '#12b2ff',
          600: '#028fe6',
          700: '#056fbb',
          800: '#0a5a96',
          900: '#104c7b',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56, 204, 255, 0.2), 0 20px 60px rgba(2, 143, 230, 0.18)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
