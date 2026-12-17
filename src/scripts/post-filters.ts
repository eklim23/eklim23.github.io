export interface PostFilters {
  topic: string;
  tag: string;
  q: string;
}

const keys = ['topic', 'tag', 'q'] as const;

export function readFilters(url: URL): PostFilters {
  return {
    topic: url.searchParams.get('topic') ?? '',
    tag: url.searchParams.get('tag') ?? '',
    q: url.searchParams.get('q') ?? '',
  };
}

export function writeFilters(url: URL, filters: PostFilters) {
  for (const key of keys) {
    if (filters[key]) url.searchParams.set(key, filters[key]);
    else url.searchParams.delete(key);
  }
  return url;
}

export interface SearchPost {
  slug: string;
  title: string;
  description: string;
  topic: string;
  tags: string[];
  date: string;
  body: string;
}

export function matchesSearch(post: SearchPost, query: string) {
  const needle = query.trim().toLowerCase();
  return [post.title, post.description, ...post.tags, post.body]
    .some((field) => field.toLowerCase().includes(needle));
}

let searchIndex: Promise<SearchPost[]> | undefined;

function loadSearchIndex() {
  return searchIndex ??= fetch('/search.json').then((response) => {
    if (!response.ok) throw new Error('검색 색인을 불러올 수 없습니다.');
    return response.json() as Promise<SearchPost[]>;
  }).catch((error) => {
    searchIndex = undefined;
    throw error;
  });
}

export function initPostFilters(root: HTMLElement) {
  const controls = root.querySelector<HTMLElement>('[data-post-controls]')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-topic]')];
  const select = root.querySelector<HTMLSelectElement>('[data-filter-tag]')!;
  const clear = root.querySelector<HTMLButtonElement>('[data-clear-tag]')!;
  const selectedTag = clear.querySelector<HTMLElement>('[data-selected-tag]')!;
  const search = root.querySelector<HTMLInputElement>('#post-search')!;
  const status = root.querySelector<HTMLElement>('[data-post-status]')!;
  const groups = [...root.querySelectorAll<HTMLElement>('[data-post-group]')].map((section) => ({
    section,
    count: section.querySelector<HTMLElement>('[data-group-count]'),
    rows: [...section.querySelectorAll<HTMLElement>('[data-post]')].map((row) => ({
      row,
      slug: row.dataset.post!,
      topic: row.dataset.topic!,
      tags: JSON.parse(row.dataset.tags!) as string[],
    })),
  }));
  const controller = new AbortController();
  const { signal } = controller;
  let filters = readFilters(new URL(location.href));
  let update = 0;

  function showResults(matches?: Set<string>) {
    let total = 0;
    for (const { section, count, rows } of groups) {
      let visible = 0;
      for (const { row, slug, topic, tags } of rows) {
        row.hidden = Boolean(
          (filters.topic && topic !== filters.topic) ||
          (filters.tag && !tags.includes(filters.tag)) ||
          (matches && !matches.has(slug)),
        );
        if (!row.hidden) visible++;
      }
      section.hidden = visible === 0;
      if (count) count.textContent = String(visible);
      total += visible;
    }
    status.textContent = total === 0 && groups.length ? '조건에 맞는 글이 없습니다.' : '';
  }

  async function apply() {
    const current = ++update;
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.filterTopic === filters.topic));
    select.value = filters.tag;
    clear.hidden = !filters.tag;
    clear.setAttribute('aria-label', `${filters.tag} 태그 해제`);
    selectedTag.textContent = filters.tag;
    if (!filters.q.trim()) {
      showResults();
      return;
    }

    try {
      const index = await loadSearchIndex();
      if (signal.aborted || current !== update) return;
      showResults(new Set(index.filter((post) => matchesSearch(post, filters.q)).map((post) => post.slug)));
    } catch {
      if (signal.aborted || current !== update) return;
      showResults(new Set());
      status.textContent = '검색 색인을 불러올 수 없습니다.';
    }
  }

  function change(next: Partial<PostFilters>) {
    filters = { ...filters, ...next };
    history.replaceState(history.state, '', writeFilters(new URL(location.href), filters));
    void apply();
  }

  function restore() {
    filters = readFilters(new URL(location.href));
    search.value = filters.q;
    void apply();
  }

  controls.hidden = false;
  restore();
  if (location.hash === '#post-search') search.focus();

  tabs.forEach((tab) => tab.addEventListener('click', () => change({ topic: tab.dataset.filterTopic! }), { signal }));
  select.addEventListener('change', () => change({ tag: select.value }), { signal });
  clear.addEventListener('click', () => {
    change({ tag: '' });
    select.focus();
  }, { signal });
  search.addEventListener('input', () => change({ q: search.value }), { signal });
  window.addEventListener('popstate', restore, { signal });
  root.addEventListener('click', (event) => {
    const tag = (event.target as Element).closest<HTMLElement>('[data-post-tag]')?.dataset.postTag;
    if (!tag || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    change({ tag });
    if (document.activeElement === event.target && (event.target as Element).closest('[hidden]')) clear.focus();
  }, { signal });

  return () => controller.abort();
}
