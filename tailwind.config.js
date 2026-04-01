/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#03061a",
          900: "#070d2a",
          800: "#0d1840",
          700: "#152252",
        },
        gold: {
          DEFAULT: "#c9a84c",
          light: "#e2c97e",
          dark: "#a07830",
        },
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};