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

  assert.match(html, /<p class="callout-title"><span aria-hidden="true">⚠️<\/span> 제목<\/p>\s*<p>본문<\/p>/);
  assert.match(html, /<div class="table-scroll" tabindex="0" role="region" aria-label="표"><table>[\s\S]*<\/table><\/div>/);
});
