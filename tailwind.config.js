/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        'brown': {
          800: '#4a2e2e',
        },
        'pink': {
          50: '#fff7f9',
          100: '#ffe6f0',
          400: '#ff4da6',
          500: '#ff1a8c',
          600: '#d63384',
          700: '#c2185b',
          800: '#9c1449',
        }
      },
      fontFamily: {
        'sans': ['Poppins', 'sans-serif'],
      }
    },
  },
  variants: {
    extend: {
      opacity: ['disabled'],
      cursor: ['disabled'],
      backgroundColor: ['active'],
      transform: ['hover'],
    },
  },
  plugins: [],
}