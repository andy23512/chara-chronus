// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    // `/og` only exists to be screenshotted into the social preview image.
    sitemap({
      filter: (page) => !page.endsWith("/og/"),
      // Lists each page with its translations (hreflang) in sitemap.xml.
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", "zh-TW": "zh-TW", ja: "ja" },
      },
    }),
  ],

  // English at the root, the other languages in a folder each (see src/pages/[lang]).
  i18n: {
    defaultLocale: "en",
    locales: ["en", "zh-TW", "ja"],
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  site: "https://andy23512.github.io",

  base: "/chara-chronus",
});
