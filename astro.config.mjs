import { defineConfig } from "astro/config";

// SITE_URL and BASE_PATH let the same code deploy to the chapter's domain (the defaults)
// or to GitHub Pages under a subpath (set in .github/workflows/deploy.yml).
export default defineConfig({
  site: process.env.SITE_URL ?? "https://www.pennstatealphas.com",
  base: process.env.BASE_PATH ?? "/",
  output: "static",
  build: { format: "directory" },
});
