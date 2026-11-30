import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.pennstatealphas.com",
  output: "static",
  build: { format: "directory" },
});
