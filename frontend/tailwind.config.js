const withTailwindcss = require("tailwindcss/cjs");

/** @type {import('tailwindcss').Config} */
module.exports = withTailwindcss({
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E50914",
        dark: "#141414",
        darkSecondary: "#221f1f",
      },
    },
  },
  plugins: [],
});
