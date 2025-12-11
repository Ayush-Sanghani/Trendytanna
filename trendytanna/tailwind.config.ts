import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // theme: {
    // extend: {
      // colors: {
        // background: "var(--background)",
        // foreground: "var(--foreground)",
      // },
    // },
  // },
  // plugins: [],
  // Note: In Tailwind v4, theme customizations should be done in CSS using @theme
  // This config file is kept for content path specification and future compatibility
  // Theme extensions are already defined in src/app/globals.css
}
export default config

