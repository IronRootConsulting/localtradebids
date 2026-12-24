// GitHub Pages static export at the domain root (https://localtradebids.com/).
// Requires the custom domain to be saved in the repo's Pages settings.
// Do not push this branch until that domain is saved. No /localtradebids/ subpath.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { prerenderPages } from "./src/data/prerenderPages";

const BASE = "/";

export default defineConfig({
  vite: {
    base: BASE,
  },
  // github_pages/static nitro preset fights TanStack Start prerender
  // (it only crawls / and /404.html, then fails the nitro SSR step).
  // Default Lovable/Nitro build plus Start prerender writes HTML into
  // .output/public, which the Pages workflow uploads.
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    router: { basepath: "/" },
    prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true },
    pages: prerenderPages(),
  },
});
