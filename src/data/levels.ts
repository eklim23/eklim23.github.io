// 문제 난이도를 빌드할 때 solved.ac(백준)와 드림핵에서 가져온다.
// shortcut: solved.ac 는 Cloudflare 로 자동 요청을 막아(2026-12, 로컬·GitHub Actions 모두 403) 지금은 글의 level 로 대신한다. 공식 API 키가 생기면 붙인다.
// 가져오지 못하면 글의 frontmatter `level` 을 그대로 쓴다. 빌드는 실패시키지 않는다.
import { bojNumber } from './series.ts';

export interface Level {
  label: string; // 예) 골드 5, Silver 3
  tone: string; // 티어 색 이름: bronze | silver | gold | platinum | diamond | ruby | other
}

const NAMES = ['브론즈', '실버', '골드', '플래티넘', '다이아몬드', '루비'];
const TONES = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'ruby'];

/** solved.ac level(1~30) → '골드 5'. 0 은 Unrated. */
export function solvedTier(level: number): Level | null {
  if (!Number.isInteger(level) || level < 1 || level > 30) return null;
  const group = Math.floor((level - 1) / 5);
  return { label: `${NAMES[group]} ${5 - ((level - 1) % 5)}`, tone: TONES[group] };
}

/** '골드 5', 'Gold 5', 'Silver 3' 같은 글자에서 티어 색을 고른다. 모르면 other. */
export function tierTone(label: string) {
  const text = label.trim().toLowerCase();
  const i = TONES.findIndex((t, n) => text.startsWith(t) || text.startsWith(NAMES[n]));
  return i < 0 ? 'other' : TONES[i];
}

/** 드림핵 tier_display('Silver 3', 'Beginner' …) → Level */
export function dreamhackTier(display: string): Level | null {
  return display ? { label: display, tone: tierTone(display) } : null;
}

export const dreamhackId = (link?: string | null) => link?.match(/dreamhack\.io\/wargame\/challenges\/(\d+)/)?.[1] ?? '';

type Post = { id: string; data: { platform?: string | null; link?: string | null } };
const isBoj = (p: Post) => /acmicpc\.net/.test(p.data.link ?? '') || /^(Baekjoon|Solved\.ac)$/i.test(p.data.platform ?? '');

async function getJson(url: string) {
  const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function fetchSolved(nums: string[]) {
  const out = new Map<string, Level>();
  for (let i = 0; i < nums.length; i += 100) {
    const rows = (await getJson(`https://solved.ac/api/v3/problem/lookup?problemIds=${nums.slice(i, i + 100).join(',')}`)) as { problemId: number; level: number }[];
    for (const r of rows) {
      const tier = solvedTier(r.level);
      if (tier) out.set(String(r.problemId), tier);
    }
  }
  return out;
}

async function fetchDreamhack(ids: string[]) {
  const out = new Map<string, Level>();
  await Promise.all(ids.map(async (id) => {
    const tier = dreamhackTier(((await getJson(`https://dreamhack.io/api/v1/wargame/challenges/${id}/`)) as { tier_display?: string }).tier_display ?? '');
    if (tier) out.set(id, tier);
  }));
  return out;
}

async function settle<T>(name: string, job: Promise<Map<string, T>>) {
  try {
    return await job;
  } catch (error) {
    console.warn(`[levels] ${name} 난이도를 가져오지 못해 글에 적힌 level 을 쓴다: ${(error as Error).message}`);
    return new Map<string, T>();
  }
}

// 한 번의 빌드에서 페이지마다 다시 부르지 않도록 결과를 기억한다.
let cache: Promise<Map<string, Level>> | undefined;

/** 글 id → 가져온 난이도. 어느 페이지에서 불러도 전체 글 기준으로 한 번만 가져온다. */
export function getLevels() {
  return (cache ??= (async () => {
    // astro:content 는 테스트(node)에서 못 읽으니 여기서만 불러온다.
    const { getWriteups } = await import('./content');
    const posts: Post[] = await getWriteups();
    const boj = posts.filter(isBoj).map((p) => [p.id, bojNumber(p.id, p.data.link)] as const).filter(([, n]) => n);
    const dh = posts.map((p) => [p.id, dreamhackId(p.data.link)] as const).filter(([, n]) => n);
    const [solved, dream] = await Promise.all([
      boj.length ? settle('solved.ac', fetchSolved([...new Set(boj.map(([, n]) => n))])) : new Map<string, Level>(),
      dh.length ? settle('dreamhack', fetchDreamhack([...new Set(dh.map(([, n]) => n))])) : new Map<string, Level>(),
    ]);
    const levels = new Map<string, Level>();
    for (const [id, n] of boj) if (solved.has(n)) levels.set(id, solved.get(n)!);
    for (const [id, n] of dh) if (dream.has(n)) levels.set(id, dream.get(n)!);
    return levels;
  })());
}

/** 가져온 난이도가 있으면 그것, 없으면 글에 적힌 level. 둘 다 없으면 null. */
export function levelOf(post: { id: string; data: { level?: string | number | null } }, levels: Map<string, Level>): Level | null {
  const own = post.data.level;
  return levels.get(post.id) ?? (own != null && own !== '' ? { label: String(own), tone: tierTone(String(own)) } : null);
}
