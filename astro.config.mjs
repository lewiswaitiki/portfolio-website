// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Where the site lives on GitHub Pages
  site: "https://lewiswaitiki.github.io",
  base: "/portfolio-website",

  vite: {
    plugins: [tailwindcss()],
  },
});
