// 노션식 블록: 주소만 있는 줄은 임베드/북마크가 되고, ==글자== 는 형광펜이 된다.
//
//   https://youtu.be/xxxx      유튜브, 비메오, 코드펜, 피그마 주소는 플레이어로
//   https://example.com/a      그 밖의 주소는 북마크 카드로
//
//   > [!EMBED] https://site    아무 사이트나 그대로 띄우기 (사이트가 막아 두면 안 보인다)
import { defineHastPlugin } from 'satteri';

/** 알려진 서비스의 주소를 플레이어 주소로 바꾼다. 모르면 null. */
export function embedSrc(href) {
  let u;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m)\./, '');
  const path = u.pathname.split('/').filter(Boolean);
  const yt =
    host === 'youtu.be' ? path[0] : host === 'youtube.com' ? (path[0] === 'watch' ? u.searchParams.get('v') : ['shorts', 'embed', 'live'].includes(path[0]) && path[1]) : null;
  if (yt) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}`;
  if (host === 'vimeo.com' && /^\d+$/.test(path[0])) return `https://player.vimeo.com/video/${path[0]}`;
  if (host === 'codepen.io' && path[1] === 'pen' && path[2]) return `https://codepen.io/${path[0]}/embed/${path[2]}?default-tab=result`;
  if (host === 'figma.com' && ['file', 'design', 'proto', 'board'].includes(path[0])) return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(href)}`;
  return null;
}

const frame = (src, kind) => ({
  type: 'element',
  tagName: 'div',
  properties: { className: ['embed', `embed-${kind}`] },
  children: [
    {
      type: 'element',
      tagName: 'iframe',
      properties: { src, title: new URL(src).hostname, loading: 'lazy', allowFullScreen: true, referrerPolicy: 'strict-origin-when-cross-origin' },
      children: [],
    },
  ],
});

const safeDecode = (s) => {
  try {
    return decodeURI(s);
  } catch {
    return s;
  }
};

const bookmark = (href) => {
  const u = new URL(href);
  const span = (className, value) => ({ type: 'element', tagName: 'span', properties: { className: [className] }, children: [{ type: 'text', value }] });
  return {
    type: 'element',
    tagName: 'a',
    properties: { className: ['bookmark'], href },
    children: [span('bookmark-title', u.hostname.replace(/^www\./, '') + safeDecode(u.pathname).replace(/\/$/, '')), span('bookmark-url', href)],
  };
};

const HTTP = /^https?:\/\//;
const MARK = /==([^=\n]+?)==/g;

export const embeds = defineHastPlugin({
  name: 'embeds',
  element: {
    filter: ['p', 'blockquote'],
    visit(node, ctx) {
      if (node.tagName === 'blockquote') {
        const m = ctx.textContent(node).trim().match(/^\[!EMBED\]\s+(https:\/\/\S+)$/i);
        return m ? frame(m[1], 'site') : undefined;
      }
      // 맨 바깥 문단에서 주소 하나만 있을 때만 (목록, 인용, 표 안은 그대로)
      if (ctx.parent(node)?.type !== 'root') return;
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      const a = kids[0];
      if (kids.length !== 1 || a.type !== 'element' || a.tagName !== 'a') return;
      const href = String(a.properties.href ?? '');
      if (!HTTP.test(href) || ctx.textContent(a) !== href) return;
      const src = embedSrc(href);
      return src ? frame(src, 'video') : bookmark(href);
    },
  },
  text: (node, ctx) => {
    if (!node.value.includes('==')) return;
    if (['code', 'pre', 'script', 'style'].includes(ctx.parent(node)?.tagName)) return;
    const parts = node.value.split(MARK);
    if (parts.length === 1) return;
    // split 결과는 [글, 형광펜, 글, 형광펜, …] 순서
    const nodes = parts.map((value, i) =>
      i % 2 ? { type: 'element', tagName: 'mark', properties: {}, children: [{ type: 'text', value }] } : { type: 'text', value },
    );
    ctx.replaceNode(node, nodes.filter((n) => n.type !== 'text' || n.value));
  },
});
