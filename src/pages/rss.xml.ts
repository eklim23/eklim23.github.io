import { getWriteups, postHref } from '../data/content';
import { site } from '../data/site';

const escape = (text: string) => text.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[char]!);

export async function GET() {
  const posts = (await getWriteups()).slice(0, 20);
  const items = posts.map(({ id, data }) => {
    const url = escape(new URL(postHref(id), site.url).href);
    return `<item>
  <title>${escape(data.title)}</title>
  <link>${url}</link>
  <guid>${url}</guid>
  <description>${escape(data.description ?? '')}</description>
  <pubDate>${data.date.toUTCString()}</pubDate>
</item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.handle)}</title>
    <link>${escape(site.url)}</link>
    <description>${escape(site.description)}</description>
    ${items.join('\n')}
  </channel>
</rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
