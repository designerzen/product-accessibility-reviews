import { defineConfig } from 'astro/config';

// Astro uses Vite for development and production builds.
export default defineConfig({
  output: 'static',
  site: 'https://designerzen.github.io',
  base: '/product-accessibility-reviews',
  trailingSlash: 'always',
});
