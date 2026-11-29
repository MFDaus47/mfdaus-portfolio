import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://mfdaus.dev",
  output: "static",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: "127.0.0.1",
    port: 4521,
  },
});
