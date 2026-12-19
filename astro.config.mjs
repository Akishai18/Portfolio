// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Canonical base URL: drives <link rel="canonical">, og:url and the sitemap.
  site: 'https://akishai.com',
  output: 'static',
  // The toolbar injects UI into the page; it would show up in reference screenshots.
  devToolbar: { enabled: false },
  build: {
    // One CSS file, cached: the sheet is far past the inline threshold anyway.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Keep the SVG cursors and noise masks as data URIs in CSS (they are tiny);
      // never inline binary assets into the bundle.
      assetsInlineLimit: 0,
    },
  },
});
