/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        circuit: "#176b87",
        copper: "#b45f3c",
        graphite: "#2f3a45",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 16px 48px rgba(15, 23, 42, 0.10)",
      },
    },
  },
  plugins: [],
};
