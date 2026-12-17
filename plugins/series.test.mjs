import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bojName, bojNumber, groupBySeries } from '../src/data/series.ts';

test('baekjoon number and name come out of messy Notion titles', () => {
  const cases = [
    ['boj-1019-book-page', 'https://www.acmicpc.net/problem/1019', '백준－책페이지', '1019', '책페이지'],
    ['boj-1193-find-fraction', '', '백준 - 분수찾기(1193)', '1193', '분수찾기'],
    ['boj-1041-dice', null, '백준 1041번', '1041', '백준 1041번'],
    ['boj-28456-array-rotation', '', '백준-Array Rotation-28456', '28456', 'Array Rotation'],
    ['boj-1756-pizza-baking', '', '백준 -1756 피자굽기', '1756', '피자굽기'],
    ['1620', 'https://acmicpc.net/problem/1620', '1620. 나는야 포켓몬 마스터 이다솜', '1620', '나는야 포켓몬 마스터 이다솜'],
    ['boj-1034-lamp', '', '백준 -램프', '1034', '램프'],
  ];
  for (const [slug, link, title, num, name] of cases) {
    assert.equal(bojNumber(slug, link), num, slug);
    assert.equal(bojName(title, num), name, slug);
  }
});

test('series groups keep the given order, put unassigned posts last, and sort oldest first', () => {
  const p = (series, d) => ({ data: { series, date: new Date(d) } });
  const groups = groupBySeries([p('b', '2026-02-01'), p(null, '2026-01-01'), p('a', '2026-03-01'), p('b', '2026-01-01')], ['a', 'b']);
  assert.deepEqual(groups.map((g) => g.key), ['a', 'b', null]);
  assert.deepEqual(groups[1].posts.map((x) => x.data.date.getUTCMonth()), [0, 1]);
});
