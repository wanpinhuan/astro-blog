import { defineConfig } from 'astro/config';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/astro-blog' : '/',
});
