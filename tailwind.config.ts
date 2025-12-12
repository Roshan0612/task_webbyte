import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0052CC",
        secondary: "#0052CC",
        "primary-dark": "#003D99",
        "header-bg": "#0052CC",
        "filter-bg": "#0052CC",
        "button-primary": "#0052CC",
        "button-hover": "#003D99",
      },
    },
  },
  plugins: [],
}
export default config
