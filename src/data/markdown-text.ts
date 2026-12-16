import { markdownToHast, type HastNode } from 'satteri';
import { callouts } from '../../plugins/callouts.mjs';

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
  return nodeText(markdownToHast(body, { hastPlugins: [callouts] })).replace(/\s+/g, ' ').trim();
}
