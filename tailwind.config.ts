import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#6C63FF",
        teal: "#00D9B0",
        coral: "#FF6B6B",
        amber: "#FFBB33",
        surface: {
          dark: "#13161D",
          light: "#FFFFFF",
        },
        card: {
          dark: "#181C25",
          light: "#FFFFFF",
        },
        border: {
          dark: "#252A36",
          light: "#E2E5EE",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
