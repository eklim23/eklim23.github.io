// 노션식 콜아웃과 토글을 인용(>) 문법으로 쓴다. 편집기(Crepe)를 오가도 깨지지 않는다.
//
//   > [!NOTE]            종류별 상자.  뒤에 글자를 쓰면 제목이 된다.  예) > [!WARNING] 주의할 점
//   > 내용
//
//   > [!🔥] 아무 이모지   이모지를 아이콘으로 쓰는 노션 콜아웃 (제목 없이 본문만)
//
//   > [!TOGGLE] 펼칠 제목  누르면 펼쳐지는 토글
//   > 숨길 내용
import { defineHastPlugin } from 'satteri';

const TYPES = {
  NOTE: ['참고', 'ℹ️'],
  TIP: ['팁', '💡'],
  IMPORTANT: ['중요', '❗'],
  WARNING: ['주의', '⚠️'],
  CAUTION: ['위험', '🛑'],
};

const MARKER = /^\s*\[!([^\]\s]+)\][ \t]*([^\n]*)\n?/;
const EMOJI = /^\p{Extended_Pictographic}/u;

const el = (tagName, className, children, properties = {}) => ({
  type: 'element',
  tagName,
  properties: { ...(className && { className }), ...properties },
  children,
});

export const callouts = defineHastPlugin({
  name: 'callouts',
  element: {
    filter: ['blockquote'],
    visit(node) {
      const children = [...node.children];
      const firstIndex = children.findIndex((c) => c.type === 'element');
      const first = children[firstIndex];
      const text = first?.tagName === 'p' ? first.children[0] : null;
      if (text?.type !== 'text') return;

      const m = text.value.match(MARKER);
      if (!m) return;
      const key = m[1].toUpperCase();
      const emoji = EMOJI.test(m[1]);
      if (!TYPES[key] && key !== 'TOGGLE' && !emoji) return;

      // 이모지 콜아웃은 제목이 없으니 뒤 글자를 본문으로 남긴다.
      const rest = emoji ? text.value.slice(text.value.indexOf(']') + 1).replace(/^[ \t]+/, '') : text.value.slice(m[0].length);
      let para = [...first.children];
      if (rest) para[0] = { ...text, value: rest };
      else {
        para.shift();
        if (para[0]?.type === 'element' && para[0].tagName === 'br') para.shift();
        if (para[0]?.type === 'text') para[0] = { ...para[0], value: para[0].value.replace(/^\n/, '') };
      }
      if (para.length) children[firstIndex] = { ...first, children: para };
      else children.splice(firstIndex, 1);

      const title = m[2].trim();
      if (key === 'TOGGLE') {
        return el('details', ['toggle'], [el('summary', null, [{ type: 'text', value: title || '펼치기' }]), ...children]);
      }

      const [label, icon] = emoji ? [null, m[1]] : TYPES[key];
      const head = label ? [el('p', ['callout-title'], [{ type: 'text', value: title || label }])] : [];
      return el('aside', ['callout', `callout-${emoji ? 'emoji' : key.toLowerCase()}`], [
        el('span', ['callout-icon'], [{ type: 'text', value: icon }], { ariaHidden: 'true' }),
        el('div', ['callout-body'], [...head, ...children]),
      ]);
    },
  },
});
