import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dreamhackId, dreamhackTier, levelOf, solvedTier } from '../src/data/levels.ts';

test('solved.ac levels map to Korean tier names and edge levels are rejected', () => {
  assert.deepEqual(solvedTier(1), { label: '브론즈 5', tone: 'bronze' });
  assert.deepEqual(solvedTier(11), { label: '골드 5', tone: 'gold' });
  assert.deepEqual(solvedTier(15), { label: '골드 1', tone: 'gold' });
  assert.deepEqual(solvedTier(30), { label: '루비 1', tone: 'ruby' });
  assert.equal(solvedTier(0), null);
  assert.equal(solvedTier(31), null);
});

test('dreamhack tiers and challenge ids come from the API value and post link', () => {
  assert.deepEqual(dreamhackTier('Silver 3'), { label: 'Silver 3', tone: 'silver' });
  assert.deepEqual(dreamhackTier('Beginner'), { label: 'Beginner', tone: 'other' });
  assert.equal(dreamhackId('https://dreamhack.io/wargame/challenges/1234'), '1234');
  assert.equal(dreamhackId('https://dreamhack.io/lecture/1'), '');
});

test('fetched level wins, otherwise the written level is used', () => {
  const levels = new Map([['a', { label: '골드 5', tone: 'gold' }]]);
  assert.equal(levelOf({ id: 'a', data: { level: 'sliver 5' } }, levels).label, '골드 5');
  assert.deepEqual(levelOf({ id: 'b', data: { level: 3 } }, levels), { label: '3', tone: 'other' });
  assert.deepEqual(levelOf({ id: 'd', data: { level: '골드 4' } }, levels), { label: '골드 4', tone: 'gold' });
  assert.deepEqual(levelOf({ id: 'e', data: { level: 'Platinum 2' } }, levels), { label: 'Platinum 2', tone: 'platinum' });
  assert.equal(levelOf({ id: 'c', data: { level: null } }, levels), null);
});
