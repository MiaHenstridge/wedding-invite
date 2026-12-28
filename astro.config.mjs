import { defineConfig } from 'astro/config';

// The deploy workflow fills these in from the repository's Pages settings,
// so renaming the repo or adding a custom domain needs no change here.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'http://localhost:4321',
  base: process.env.SITE_BASE || '/',
});
