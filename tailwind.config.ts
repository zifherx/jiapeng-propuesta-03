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
        navy:    "#0D2C6E",
        navydk:  "#071A47",
        navymd:  "#1B3F8B",
        navylt:  "#2A52A8",
        yellow:  "#F5C518",
        dark:    "#0A1628",
        card:    "#0F2050",
      },
      fontFamily: {
        bebas: ["'Bebas Neue'", "sans-serif"],
        barlow: ["'Barlow'", "sans-serif"],
        cond: ["'Barlow Condensed'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
