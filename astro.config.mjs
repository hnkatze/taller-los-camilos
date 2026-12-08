// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.tallerloscamilos.com',
  // Astro 7 defaults to 'jsx' whitespace stripping, which glues text to
  // adjacent inline elements across line breaks (e.g. "años en<span>Bonito").
  // Keep the Astro 6 behavior so inline spacing renders as authored.
  compressHTML: true,
  // Inline the (single, ~40 kB) Tailwind bundle so the first paint never waits
  // on a render-blocking CSS request.
  build: { inlineStylesheets: 'always' },
  integrations: [icon(), sitemap()],
  image: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.flujoo.dev' }]
  },
  vite: {
    plugins: [tailwindcss()]
  }
});