import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}", // <-- Crucial: This scans all Vue components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config