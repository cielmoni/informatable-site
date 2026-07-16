/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1A3A5C",
        blue: "#2E6DA4",
        skyfield: "#EBF3FB",
        ink: "#1C2B3A",
        muted: "#5A6A7A",
        signal: "#E8A33D",
      },
      fontFamily: {
        display: ["var(--font-grotesk)"],
        body: ["var(--font-plex)"],
        mono: ["var(--font-plex-mono)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(26,58,92,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,58,92,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
    },
  },
  plugins: [],
};
