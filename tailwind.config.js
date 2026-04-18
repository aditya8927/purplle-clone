/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purplle: {
          50: '#fdf5ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          DEFAULT: '#e91e63', // Purplle's hot pink brand color
          dark: '#c2185b', // Darker shade for hovers
        },
        primary: '#e91e63',
        secondary: '#000000',
        textMain: '#333333',
        textLight: '#808080',
        background: '#f4f4f4',
        borderLight: '#e0e0e0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or any other modern font
      },
    },
  },
  plugins: [],
}
