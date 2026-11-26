import { defineConfig } from 'astro/config';

// On GitHub Pages the workflow sets SITE and BASE_PATH for you.
// Locally the site runs at "/".
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
