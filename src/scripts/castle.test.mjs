// 성 설계도 점검: 같은 층에서 블록이 겹치지 않고, 1층 위 블록은 아래층 블록 위에 얹혀 있어야 한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { castleSlots } from './castle-plan.ts';

const cells = (s) => {
  const out = [];
  for (let i = 0; i < s.w; i++) for (let j = 0; j < s.d; j++) out.push(`${s.x + i},${s.y},${s.z + j}`);
  return out;
};

test('castle slots do not overlap and are supported', () => {
  const slots = castleSlots(1000);
  const taken = new Set();
  for (const s of slots) for (const c of cells(s)) {
    assert.ok(!taken.has(c), `겹침 ${c}`);
    taken.add(c);
  }
  for (const s of slots) {
    if (s.y === 0) continue;
    const below = cells(s).some((c) => {
      const [x, y, z] = c.split(',').map(Number);
      return taken.has(`${x},${y - 1},${z}`);
    });
    assert.ok(below, `떠 있음 ${JSON.stringify(s)}`);
  }
  assert.ok(slots.length > 150, `칸 ${slots.length}`);
  assert.ok(castleSlots(1000).length >= 1000);
  // 첫 성은 바깥 성벽이 생겨도 그대로다
  assert.deepEqual(castleSlots(1000).slice(0, castleSlots().length), castleSlots());
});
