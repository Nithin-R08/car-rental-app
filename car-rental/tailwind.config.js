/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#C8A84B",
        dark: {
          900: "#07080D",
          800: "#0D0F18",
          700: "#12151F",
          600: "#181C29",
          500: "#1E2334",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
