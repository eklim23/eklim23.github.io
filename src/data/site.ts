// 사이트 기본 정보. TODO 표시된 값을 본인 정보로 바꾸면 된다.
export const site = {
  name: 'eklim23',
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

// 글 모음. 글 목록(/posts)은 이 순서대로 모음을 보여 준다. 글의 frontmatter `series` 에 키를 적는다.
// topic 은 모음 제목 앞 색 점.
export const series = {
  boj: { label: '백준 풀이 노트', description: '백준 문제를 풀며 남긴 노트. 문제 번호로 찾는다.', topic: 'algorithm' },
  algo: { label: '알고리즘 개념과 연습', description: '자료구조, 그래프, 정렬, 정수론 개념과 프로그래머스 연습 문제.', topic: 'algorithm' },
  java: { label: 'Java·Spring', description: '이클립스 설정부터 컬렉션, Spring Security 로그인까지.', topic: 'dev' },
  'c-os': { label: 'C와 운영체제', description: 'C 메모리와 포인터, 프로세스·스레드, 메모리 구조, 시스템 호출.', topic: 'system' },
  linux: { label: '리눅스 서버와 컨테이너', description: '디렉터리와 파일, 패키지, 서버 관리, Docker.', topic: 'system' },
  network: { label: '네트워크', description: '신호와 링크 계층부터 IP·ARP, 소켓, HTTP까지.', topic: 'network' },
  ctf: { label: 'CTF·워게임 학습 노트', description: '포너블, 리버싱, 암호, 명령 주입 문제에서 배운 것.', topic: 'ctf' },
  websec: { label: '웹 서비스 방어 설계', description: '인증, 업로드, 권한, 세션을 서비스 설계 관점에서 본다.', topic: 'security' },
  secbasic: { label: '보안 기초와 점검', description: 'CIA, 포렌식, 침해 분석, 방화벽, 점검 문서.', topic: 'security' },
  misc: { label: '그 밖의 기록', description: '게임 코드 분석, 오픽, 동아리, 요리.', topic: 'etc' },
} as const;
export type Series = keyof typeof series;

// 글 완성도. seedling 은 노션 원문 그대로의 메모, evergreen 은 다듬은 정리 글.
export const stages = {
  seedling: { label: '메모', icon: '🌱' },
  evergreen: { label: '정리', icon: '🌲' },
} as const;
export type Stage = keyof typeof stages;
