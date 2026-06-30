/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1F3D2B",
        moss: "#4A7856",
        mossLight: "#6F9778",
        sand: "#E8E1D3",
        paper: "#FAF8F3",
        clay: "#C76C4D",
        charcoal: "#2B2B28",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
