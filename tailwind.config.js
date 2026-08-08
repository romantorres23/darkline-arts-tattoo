/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-bg': '#0F0F11',
        'secondary-bg': '#000000',
        'charcoal': '#1A1A1D',
        'charcoal-light': '#2C2C2E',
        'gold': '#D4AF37',
        'crimson': '#DC143C',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
