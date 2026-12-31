import { defineConfig } from 'astro/config';
import { posts } from './src/data/posts.ts';

export default defineConfig({
  site: 'https://zhaoxshuai.github.io',
  redirects: Object.fromEntries(posts.map(p => [p.oldPath, `/articles/${p.slug}`])),
});
