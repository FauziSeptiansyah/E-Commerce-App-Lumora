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
        canvas: "#f4f2ee",
        surface: "#ffffff",
        ink: "#141414",
        muted: "#6f6a62",
        line: "#dedbd5",
        sand: "#e9e7e2",
        accent: "#8a6d4b",
        danger: "#a8322d",
        success: "#2f6b46",
      },
      // "serif" keeps the website's class name; the display face is Jost.
      fontFamily: {
        serif: ["Jost_300Light"],
        display: ["Jost_200ExtraLight"],
        "display-italic": ["Jost_200ExtraLight_Italic"],
        brand: ["Jost_400Regular"],
      },
    },
  },
  plugins: [],
};
