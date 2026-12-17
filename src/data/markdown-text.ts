import { markdownToHast, type HastNode } from 'satteri';
import { callouts } from '../../plugins/callouts.mjs';
import { embeds } from '../../plugins/embeds.mjs';

function nodeText(node: HastNode): string {
  if (node.type === 'text') return node.value;
  if (node.type === 'element') {
    if (node.tagName === 'img') return String(node.properties.alt ?? '');
    const text = node.children.map(nodeText).join('');
    return ['p', 'br', 'td', 'th'].includes(node.tagName) ? `${text} ` : text;
  }
  return node.type === 'root' ? node.children.map(nodeText).join('') : '';
}

export function markdownText(body = '') {
  // 두 플러그인 모두 동기라 Promise가 아니다.
  return nodeText(markdownToHast(body, { hastPlugins: [callouts, embeds] }) as HastNode).replace(/\s+/g, ' ').trim();
}
