/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans Arabic', 'sans-serif'],
      },
      colors: {
        primary: { DEFAULT: '#0F172A', 50: '#f0f1f3', 100: '#d1d4db', 200: '#a3a9b8', 300: '#747e94', 400: '#455270', 500: '#0F172A', 600: '#0c1222', 700: '#090e1a', 800: '#060911', 900: '#030509' },
        accent: { DEFAULT: '#0369A1', 50: '#e6f2f9', 100: '#b3d9ee', 200: '#80c0e3', 300: '#4da7d8', 400: '#1a8ecd', 500: '#0369A1', 600: '#02547e', 700: '#023f5c', 800: '#012a3a', 900: '#001518' },
      },
    },
  },
  plugins: [],
}

