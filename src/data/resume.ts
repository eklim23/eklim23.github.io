// 이력서 내용. 항목을 추가하면 /resume 페이지에 그대로 나온다.
// 비어 있는 섹션은 화면에 나오지 않는다.

export interface ResumeItem {
  title: string;
  org?: string;
  period?: string;
  detail?: string[];
  link?: string;
}

export const resume = {
  summary: '', // 자기소개 몇 줄

  education: [
    { title: '디지털보안학과', org: '청주대학교', period: '2022.03 — 재학 중' },
  ] as ResumeItem[],

  experience: [
    { title: '엣지 컴퓨팅 시스템을 위한 대규모 혼합 디바이스 제어·관리 플랫폼 개발', period: '2026.10 —' },
    { title: '충북 RISE 사업 기업·기관-대학 연계 캡스톤 (망루)', period: '2026' },
    { title: '화이트햇 스쿨 4기 프로젝트 Codeguard', period: '2026.08 — 2026.10', detail: ['리눅스 기반 안전한 코드 실행 서비스 개발 및 우회 분석'] },
    { title: '충북지역 합동 사이버진단', period: '2026.07.27 — 07.29', detail: ['식품의약품안전처 취약점 점검 참여'] },
    { title: '화이트햇 스쿨 4기 수료', period: '2026.06 — 2026.12' },
    { title: '청주대 사이버공방전 제작', period: '2026.04 — 2026.06' },
    { title: 'ABC 프로젝트' },
    { title: '청주대학교 해킹캠프 문제 제작', period: '2023' },
    {
      title: '청주대학교 CUHA CTF 대회 운영 플랫폼 제작·운영 및 문제 출제',
      period: '2022',
      link: 'https://github.com/kilkat/cuha_ctf',
    },
  ] as ResumeItem[],

  awards: [
    { title: '제10회 소프트웨어 개발보안 경진대회 장관상', period: '2023', detail: ['제 23-1553호'] },
    { title: 'KHIDI 웹 취약점 발굴 경진대회 도지사상', period: '2022', detail: ['제 252호'] },
  ] as ResumeItem[],

  certifications: [
    { title: '프로그래밍기능사', period: '2023.04.26' },
    { title: '리눅스마스터 2급', detail: ['필기 합격'] },
    { title: '네트워크관리사 2급', detail: ['필기 합격'] },
  ] as ResumeItem[],

  publications: [
    {
      title: '체이닝과 디코이를 활용한 AI-저항형 CTF 문제 설계 접근법',
      org: 'CISC 2026 프로시딩 (공저)',
      period: '2026.05',
    },
  ] as ResumeItem[],

  // 예)
  // { group: '언어', items: ['Python', 'C'] },
  skills: [
    { group: '문제 풀이', items: ['백준 골드 5', '드림핵 실버 2'] },
  ] as { group: string; items: string[] }[],
};
