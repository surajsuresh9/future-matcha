import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        matcha: "#a8c66c",
        forest: "#172b20",
        lime: "#d5ff65",
        cream: "#f5f3e9",
        beige: "#e9e5d8",
        ink: "#171a16"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        mono: ["DM Mono", "monospace"]
      }
    }
  },
  plugins: []
} satisfies Config;
