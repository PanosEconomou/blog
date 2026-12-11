// Symmetry Break-in. Posts live in posts/; outback does the Markdown, maths and the rest.
import { defineConfig } from 'astro/config';
import outback from '#outback';
import { site } from './src/site.mjs';

export default defineConfig({
  site: site.url,
  integrations: [outback({ content: 'posts', ignore: [], assets: '_media', math: site.math, smartypants: true })],
});
