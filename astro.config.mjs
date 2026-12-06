import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.clementou.com",
  build: { assets: "recipes/_astro" },
});
