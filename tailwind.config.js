/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Same tokens as the website (packages/ui/src/styles.css).
      colors: {
        canvas: "#faf9f7",
        surface: "#ffffff",
        ink: "#1c1a17",
        muted: "#6f6a62",
        line: "#e5e1da",
        sand: "#f0ece5",
        accent: "#8a6d4b",
        danger: "#a8322d",
        success: "#2f6b46",
      },
      fontFamily: { serif: ["Cormorant_500Medium"] },
    },
  },
  plugins: [],
};
