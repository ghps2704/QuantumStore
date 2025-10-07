// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-bg": "#111827",
        "brand-primary": "#8B5CF6",
        "brand-accent": "#22d3ee",
        "brand-text": "#E5E7EB",
        "brand-text-muted": "#9CA3AF",
      },
      fontFamily: {
        sans: ['"Inter"', "sans-serif"], // Uma fonte limpa e moderna
        display: ['"Lexend"', "sans-serif"], // Uma fonte estilosa para títulos e logos
      },
    },
  },
  plugins: [],
};
