import { defineConfig } from "astro/config";

// Demo hosting: https://www.kushbatra.com/website/indo-canadian-cargo-man (see framework/demo/README.md)
export default defineConfig({
  site: "https://www.kushbatra.com",
  base: "/website/indo-canadian-cargo-man",
  trailingSlash: "never",
  build: { format: "directory", inlineStylesheets: "auto" },
  output: "static",
  compressHTML: true,
});
