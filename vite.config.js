import { defineConfig } from "vite"

export default defineConfig({
  // Relative asset paths so the site works on a root domain AND a subfolder (e.g. GitHub Pages)
  base: "./",
})
