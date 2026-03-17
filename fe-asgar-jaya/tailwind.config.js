/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'asgar-primary': '#037561',
        'asgar-accent': '#A7DDCE',
        'asgar-carbon': '#3C3C3D',
        'asgar-light': '#C6C8CA',
      },
      fontFamily: {
        sans: ['Montserrat', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
