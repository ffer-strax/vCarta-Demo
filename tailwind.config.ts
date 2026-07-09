import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: {
          50: '#fdfbf7',
          100: '#f7f1e3',
          200: '#eee0be',
          300: '#dfc68d',
          400: '#cca55b',
          500: '#b8863b',
          600: '#9b6c2d',
          700: '#7e5424',
          800: '#623f1c',
          900: '#4c3017',
          950: '#2a1a0b',
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
