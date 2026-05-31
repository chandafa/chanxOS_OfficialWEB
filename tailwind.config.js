/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        hero: "2.25rem",
      },
      boxShadow: {
        glow: "0 0 80px rgba(125, 177, 255, 0.18)",
      },
    },
  },
  plugins: [],
};
