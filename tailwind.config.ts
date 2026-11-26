import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "space-navy": "#071426",
        midnight: "#0B1930",
        "soft-gray": "#F3F5F8",
        gold: {
          DEFAULT: "#D6B36A",
          light: "#E5C98E",
          dark: "#B89547",
        },
        sky: {
          DEFAULT: "#7FB6E8",
          light: "#A3CEF1",
          dark: "#5A9FD6",
        },
        "near-navy": "#0E1B2E",
        "muted-navy": "#5B6678",
      },
      fontFamily: {
        nastaliq: ["var(--font-noto-nastaliq)", "serif"],
        naskh: ["var(--font-noto-sans-arabic)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      lineHeight: {
        nastaliq: "2.4",
        "nastaliq-heading": "1.9",
      },
    },
  },
  plugins: [],
};

export default config;
