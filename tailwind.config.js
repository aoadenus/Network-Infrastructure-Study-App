/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9ebff",
          200: "#b6d6ff",
          300: "#88baff",
          400: "#5895ff",
          500: "#3572f5",
          600: "#2355d8",
          700: "#1b43ac",
          800: "#183a87",
          900: "#162f68",
        },
        accent: {
          pink: "#ff5d8f",
          yellow: "#ffd166",
          green: "#06d6a0",
          purple: "#9b5de5",
          orange: "#ff8c42",
        },
      },
      boxShadow: {
        card: "0 8px 24px rgba(30, 41, 99, 0.08)",
        pop: "0 10px 30px rgba(53, 114, 245, 0.25)",
      },
    },
  },
  plugins: [],
};
