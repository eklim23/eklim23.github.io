// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { callouts } from './plugins/callouts.mjs';
import { embeds } from './plugins/embeds.mjs';
import { scrollTables } from './plugins/scroll-tables.mjs';
import { site } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  // 저장소 이름을 <아이디>.github.io 로 만들면 이 주소가 그대로 사이트 주소가 된다.
  site: site.url,
  redirects: {
    '/writeups/': '/posts/',
    '/writeups/[...slug]': '/posts/[...slug]',
    '/posts/counting-book-page-digits': '/posts/boj-1019-book-page/',
  },
  prefetch: { prefetchAll: true },
  markdown: {
    processor: satteri({ hastPlugins: [callouts, embeds, scrollTables], features: { smartPunctuation: false } }),
    shikiConfig: { theme: 'github-light', wrap: false },
  },
});
