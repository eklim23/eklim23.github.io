// 사이트 기본 정보. TODO 표시된 값을 본인 정보로 바꾸면 된다.
export const site = {
  name: '이름', // TODO
  handle: 'eklim23',
  url: 'https://eklim23.github.io',
  role: '', // TODO: 예) 정보보호학과 3학년. 비워두면 표시하지 않는다.
  description: '라이트업, 프로젝트, 이력서',
  email: '', // TODO: 비워두면 표시하지 않는다.
  links: [
    { label: 'GitHub', href: 'https://github.com/eklim23' },
    // { label: 'Dreamhack', href: 'https://dreamhack.io/users/...' },
  ],
};

export const categories = {
  web: 'Web',
  pwn: 'Pwnable',
  rev: 'Reversing',
  crypto: 'Crypto',
  forensics: 'Forensics',
  misc: 'Misc',
} as const;

// 글 주제. color 는 홈 레고 블록 색, soft 는 목록·글 페이지의 알약 배경색
export const topics = {
  ctf: { label: '워게임·CTF', color: '#d64541', soft: '#fdebec' },
  security: { label: '보안', color: '#e67e22', soft: '#fbecdd' },
  system: { label: '리눅스·시스템', color: '#2f6fd6', soft: '#e7f3f8' },
  network: { label: '네트워크', color: '#1f9d6b', soft: '#edf3ec' },
  algorithm: { label: '자료구조·알고리즘', color: '#f2c230', soft: '#fbf3db' },
  dev: { label: '개발', color: '#8e5cc9', soft: '#f6f3f9' },
  etc: { label: '기타', color: '#9b9a97', soft: '#f1f1ef' },
} as const;
export type Topic = keyof typeof topics;
