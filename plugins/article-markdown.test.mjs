import assert from 'node:assert/strict';
import { test } from 'node:test';
import { markdownToHtml } from 'satteri';
import { callouts } from './callouts.mjs';
import { scrollTables } from './scroll-tables.mjs';

test('article markdown keeps callout titles and wraps semantic tables', () => {
  const { html } = markdownToHtml(`> [!WARNING] 제목
> 본문

| A | B |
| - | - |
| 1 | 2 |`, { hastPlugins: [callouts, scrollTables] });

  assert.match(html, /<span class="callout-icon" aria-hidden="true">⚠️<\/span><div class="callout-body"><p class="callout-title">제목<\/p>\s*<p>본문<\/p>/);
  assert.match(html, /<div class="table-scroll" tabindex="0" role="region" aria-label="표"><table>[\s\S]*<\/table><\/div>/);
});

test('notion blocks: emoji callout, toggle, embeds, bookmark, highlight', async () => {
  const { embeds, embedSrc } = await import('./embeds.mjs');
  const { html } = markdownToHtml(`> [!🔥] 본문
> 둘째

> [!TOGGLE] 열기
> 숨김

https://youtu.be/abc

https://example.com/a

> [!EMBED] https://example.com/x

글 ==형광== 끝 \`a==b==\``, { hastPlugins: [callouts, embeds] });

  assert.match(html, /<aside class="callout callout-emoji"><span class="callout-icon" aria-hidden="true">🔥<\/span><div class="callout-body">\s*<p>본문\s*둘째<\/p>/);
  assert.match(html, /<details class="toggle"><summary>열기<\/summary>\s*<p>숨김<\/p>\s*<\/details>/);
  assert.match(html, /<iframe src="https:\/\/www.youtube-nocookie.com\/embed\/abc"/);
  assert.match(html, /<a class="bookmark" href="https:\/\/example.com\/a">/);
  assert.match(html, /<div class="embed embed-site"><iframe src="https:\/\/example.com\/x"/);
  assert.match(html, /글 <mark>형광<\/mark> 끝 <code>a==b==<\/code>/);
  assert.equal(embedSrc('https://www.youtube.com/watch?v=XYZ'), 'https://www.youtube-nocookie.com/embed/XYZ');
  assert.equal(embedSrc('https://example.com/watch?v=XYZ'), null);
});
