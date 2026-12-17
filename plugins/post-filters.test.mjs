import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matchesSearch, readFilters, writeFilters } from '../src/scripts/post-filters.ts';
import { markdownText } from '../src/data/markdown-text.ts';

test('post filters round-trip through a URL and cleared filters leave unrelated parameters alone', () => {
  const url = new URL('https://example.test/posts/?other=1#post-search');
  const filters = { topic: 'system', stage: 'seedling', tag: '프로그래밍 기초', q: '메모리 & Python' };

  assert.deepEqual(readFilters(writeFilters(url, filters)), filters);
  assert.deepEqual(readFilters(writeFilters(url, { topic: '', stage: '', tag: '', q: '' })), {
    topic: '', stage: '', tag: '', q: '',
  });
  assert.equal(url.search, '?other=1');
  assert.equal(url.hash, '#post-search');
});

test('search matches any indexed text field without regard to case', () => {
  const body = markdownText('# 프로세스 **메모리**\n\n[원문](https://example.test)과 `RSS`');
  const post = {
    slug: 'linux', title: 'Linux', description: 'System notes', tags: ['Python'],
    body, topic: 'system', date: '2026-12-17',
  };

  assert.equal(body, '프로세스 메모리 원문과 RSS');
  for (const query of ['linux', 'SYSTEM NOTES', 'pYtHoN', '  메모리  ', 'rss']) {
    assert.equal(matchesSearch(post, query), true, query);
  }
  assert.equal(matchesSearch(post, 'example.test'), false);
});
