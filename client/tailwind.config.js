/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaf5",
          100: "#d6f1e4",
          200: "#afe3cb",
          300: "#7bcdac",
          400: "#44b08b",
          500: "#229473",
          600: "#167a60",
          700: "#126250",
          800: "#124e41",
          900: "#103f36",
          950: "#07241f",
        },
        paper: "#f8f5ef",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ["Lora", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
}
