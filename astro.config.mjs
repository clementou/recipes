import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://clementou.com",
  build: { assets: "recipes/_astro" },
});
