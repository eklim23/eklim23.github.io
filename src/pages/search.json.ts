import { getWriteups } from '../data/content';
import { markdownText } from '../data/markdown-text';
import type { SearchPost } from '../scripts/post-filters';

export async function GET() {
  const posts = await getWriteups();
  return Response.json(posts.map(({ id, data, body }): SearchPost => ({
    slug: id,
    title: data.title,
    description: data.description ?? '',
    topic: data.topic,
    tags: data.tags,
    date: data.date.toISOString().slice(0, 10),
    body: Array.from(markdownText(body)).slice(0, 2000).join(''),
  })));
}
