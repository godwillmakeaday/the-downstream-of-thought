/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f0ede5",
        cream: "#f7f4ec",
        ink: "#171a1c",
        navy: "#101c24",
        gold: "#aa8a54",
        smoke: "#72716c",
        line: "#cbc5b7"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Source Serif 4", "Georgia", "serif"],
        sans: ["Inter", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
