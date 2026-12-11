// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sveltia from "astro-loader-sveltia-cms";
import { collections, singletons } from "./src/content";

// Keep `locales` in sync with LOCALES in src/i18n/config.ts.
export default defineConfig({
  i18n: {
    defaultLocale: "es",
    locales: ["es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  fonts: [
    {
      name: "Open Sans",
      cssVariable: "--font-open-sans",
      provider: fontProviders.google(),
      subsets: ["latin"],
      weights: ["400", "600", "700"],
      fallbacks: ["sans-serif"],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // Sveltia CMS at /admin. Definitions live in src/content/.
    sveltia({
      title: "Rotaract CMS",
      config: {
        backend: {
          name: "github",
          repo: "Axolodev/rotaract",
          branch: "main",
          // TODO: GitHub OAuth proxy (e.g. a sveltia-cms-auth Cloudflare Worker), as in Scoren.
          // base_url: "https://<worker>.workers.dev",
        },
        media_folder: "public/content",
        collections,
        singletons,
      },
    }),
  ],
});
