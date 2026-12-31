import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

const redirects = {};
for (const f of readdirSync('./src/content/posts')) {
  if (!f.endsWith('.md')) continue;
  const head = readFileSync(`./src/content/posts/${f}`, 'utf8').slice(0, 600);
  const slug = head.match(/slug:\s*"?([^"\n]+)"?/)?.[1] ?? f.replace(/\.md$/, '');
  const oldPath = head.match(/oldPath:\s*"?([^"\n]+)"?/)?.[1];
  if (oldPath) redirects[oldPath] = `/articles/${slug}`;
}

export default defineConfig({
  site: 'https://zhaoxshuai.github.io',
  redirects,
});
