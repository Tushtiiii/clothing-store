// tailwind.config.cjs – custom design system for Ladies Clothing Store
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#fffefc",      // off‑white background
        primary: "#d6435a", // burgundy accent
        accent: "#f3c6d0",  // soft pink
        muted: "#f5f5f5",   // light gray for cards
        text: "#2d2d2d"    // dark charcoal for readability
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
