import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://annetta-zheng.github.io",
  trailingSlash: "ignore",
  // Pages that moved. Keeps links to the old address working.
  redirects: {
    "/fragments/optiver-trading-at-the-close": "/blogs/predictions-that-sum-to-zero/",
    "/blogs/i-ching-binary": "/fragments/i-ching-binary/",
  },
  // The "being prepared" pages are only for people coming from the post.
  integrations: [sitemap({ filter: (page) => !page.endsWith("/preparing/") })],
  markdown: {
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid"] },
    shikiConfig: { theme: "github-light" },
  },
});
