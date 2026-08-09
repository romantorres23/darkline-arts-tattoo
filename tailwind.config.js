/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-bg': '#0A0A0A',
        'secondary-bg': '#111111',
        'charcoal': '#1A1A1A',
        'charcoal-light': '#2C2C2E',
        'gold': '#C8A96B',
        'gold-light': '#D4B87A',
        'crimson': '#DC143C',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        'display-light': ['Oswald', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        script: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'widest-xl': '0.2em',
      },
    },
  },
  plugins: [],
};
