// tailwind.config.ts
import type { Config } from "tailwindcss";
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "../packages/ui/**/*.{js,ts,jsx,tsx,mdx}", // ← only if you have one
  ],
} satisfies Config;
