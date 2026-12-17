import { getCollection, type CollectionEntry } from 'astro:content';

export async function getWriteups() {
  const items = await getCollection('writeups', ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const items = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postHref = (slug: string) => `/posts/${slug}/`;
export const tagHref = (tag: string) => `/tags/${encodeURIComponent(tag.normalize())}/`;

export function groupByTag(posts: CollectionEntry<'writeups'>[]) {
  const groups = new Map<string, CollectionEntry<'writeups'>[]>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      const group = groups.get(tag);
      if (group) group.push(post);
      else groups.set(tag, [post]);
    }
  }
  return groups;
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10).replaceAll('-', '.');
}

export function pad(n: number) {
  return String(n).padStart(2, '0');
}

