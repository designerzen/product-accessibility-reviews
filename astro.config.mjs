import { defineConfig } from 'astro/config';

// Astro uses Vite for development and production builds.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://product-accessibility-reviews.pages.dev',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
