/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        solar: {
          primary: "#176B45",    // Primary forest green
          secondary: "#45A66B",  // Secondary green
          bg: "#F5F8F5",         // Background
          charcoal: "#17251D",   // Dark charcoal
          light: "#EAF4EC",      // Light green
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};