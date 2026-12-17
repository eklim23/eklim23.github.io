// 글 모음 목록에 쓰는 순수 함수. astro:content 없이 테스트할 수 있게 따로 둔다.
/** 백준 문제 번호. 문제 주소나 slug(boj-1019-…) 에서 찾는다. */
export function bojNumber(slug: string, link?: string | null) {
  return link?.match(/acmicpc\.net\/problem\/(\d+)/)?.[1] ?? slug.match(/^(?:boj-)?(\d+)/)?.[1] ?? '';
}

/** 목록 표에 쓸 문제 이름: 제목에서 '백준', 문제 번호, 구분 기호를 뺀다. 남는 게 없으면 제목 그대로. */
export function bojName(title: string, num: string) {
  const name = title
    .replace(/백준/g, '')
    .replace(num ? new RegExp(`\\(?${num}\\)?\\s*번?\\.?`, 'g') : /$^/, '')
    .replace(/^[\s\-－.·]+|[\s\-－.·]+$/g, '')
    .replace(/\s*[\-－]\s*/g, ' ')
    .trim();
  return name || title;
}

/** 모음별로 묶는다. 모음 안은 오래된 글부터(학습 순서). 모음 없는 글은 마지막 null 묶음. */
export function groupBySeries<T extends { data: { series?: string | null; date: Date } }>(posts: T[], order: readonly string[]) {
  const by = Map.groupBy(posts, (p) => p.data.series ?? null);
  return [...order, null]
    .filter((k) => by.has(k))
    .map((key) => ({ key, posts: by.get(key)!.toSorted((a, b) => a.data.date.valueOf() - b.data.date.valueOf()) }));
}
