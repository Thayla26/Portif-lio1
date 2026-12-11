/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class', // o tema escuro é ativado pela classe "dark" no <html>
  theme: {
    extend: {
      colors: {
        brand: { 400: '#C084FC', 500: '#A855F7', 600: '#9333EA', 700: '#7E22CE' },
        night: { 900: '#0A0610', 800: '#150E22', 700: '#2D2048' },
      },
    },
  },
  plugins: [],
}
