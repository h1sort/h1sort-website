import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://h1sort.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    // Decks mounted verbatim under public/ are not Astro pages, so list them here.
    sitemap({
      // AI Tank, the /navidad/, /premios-2026/ and /monos/ voting rooms and /audiobook/ are private tools (pages are noindex too).
      filter: (page) => !page.includes('/ai-tank/') && !page.includes('/navidad/') && !page.includes('/audiobook/') && !page.includes('/premios-2026/') && !page.includes('/monos/'),
      customPages: ['https://h1sort.com/gbm-ai/', 'https://h1sort.com/claude4aieng/', 'https://h1sort.com/datapub/', 'https://h1sort.com/cide/', 'https://h1sort.com/ai4data/', 'https://h1sort.com/ai4data/01/', 'https://h1sort.com/ai4data/02/', 'https://h1sort.com/udlap/', 'https://h1sort.com/break-the-gate/', 'https://h1sort.com/imagine/'],
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
