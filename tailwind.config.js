/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080A10",
        panel: "#0D111C",
        panel2: "#111726",
        line: "#1D2436",
        signal: "#5EEAD4",
        spark: "#8B7CF6",
        amber: "#F5A623",
        mist: "#9AA4BD",
        paper: "#EEF1F8",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #1D2436 1px, transparent 1px), linear-gradient(to bottom, #1D2436 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
}

