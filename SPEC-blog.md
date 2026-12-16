# 작업 지시서 2: 블로그 기능 (글 목록, 주제, 태그, 검색, RSS, 글쓰기 주제 선택)

대상 저장소: 이 폴더(Astro, https://eklim23.github.io). AGENTS.md의 Ponytail 규칙을 따른다.
글 페이지의 노션식 읽기 화면은 이미 들어가 있다(`src/layouts/Article.astro`). 그 구성을 유지하면서 아래를 더한다.

## 건드리지 말 것

- 홈: `src/pages/index.astro`, `src/scripts/castle.ts`, `src/scripts/bricks.ts`, `src/scripts/hero.ts`. 홈은 다른 사람이 동시에 작업 중이다.
- 글 파일 위치(`src/content/writeups/<slug>/index.md`)와 컬렉션 이름 `writeups`는 그대로 둔다. `getWriteups()` 같은 기존 함수 이름도 바꾸지 않는다.

## 이미 되어 있는 것

- 모든 글에 `topic` 필드가 있다. 값은 `ctf | security | system | network | algorithm | dev | etc`이다.
- 표시 이름과 색은 `src/data/site.ts`의 `topics`에 있다(`label`, `color`, `soft`). 알약 배경색은 `soft`를 쓴다.
- `category`(Web, Pwn 같은 CTF 분야)는 `topic`이 `ctf`인 글에서만 의미가 있다.

## 1. 주소와 메뉴

- 글 목록 `/writeups/`는 `/posts/`로, 글 `/writeups/<slug>/`는 `/posts/<slug>/`로 바꾼다.
- 예전 주소로 들어오면 새 주소로 넘어가게 한다(Astro `redirects` 등). 사이트 안의 모든 링크도 새 주소로 바꾼다(Nav, Footer, 글 페이지, 프로젝트 등). 단, 홈 파일은 건드리지 않는다.
- 메뉴 이름: `Writeups`는 `글`, `Projects`는 `프로젝트`, `Resume`은 `이력서`로 바꾼다. 개수 표시는 유지한다.

## 2. 글 목록 `/posts/` (노션 데이터베이스의 목록 보기)

- 제목은 "글"이고, 바로 아래에 주제 탭을 둔다: `전체 N`, 이어서 주제별 `라벨 N`(글이 있는 주제만).
- 탭 아래 한 줄에 태그 필터(누른 태그는 알약으로 표시되고 ×로 해제)와 검색창을 둔다.
- 행: 날짜(MM.DD), 제목, 그 아래 회색 한 줄 요약(`description`), 오른쪽에 태그 알약. 연도별로 묶는다(연도 소제목).
- 필터는 브라우저에서 바로 적용하고 주소에 남긴다: `?topic=system&tag=Python&q=메모리`. 주소를 그대로 열면 같은 상태가 보여야 한다.
- 자바스크립트 없이 열어도 전체 목록은 보여야 한다.
- 글꼴과 색은 글 페이지(노션식)와 같은 계열로 맞춘다. 큰 디스플레이 제목과 등장 애니메이션은 쓰지 않는다.

## 3. 검색

- 빌드할 때 `/search.json`을 만든다. 글마다 slug, 제목, 요약, 주제, 태그, 날짜, 본문 평문(마크다운 기호 제거, 글당 앞쪽 2000자 정도)을 넣는다.
- `/posts/`의 검색창은 이 파일을 처음 입력할 때 한 번만 받아 제목, 요약, 태그, 본문에서 찾는다. 대소문자는 구분하지 않는다. 검색 라이브러리는 추가하지 않는다.
- Nav에 `검색` 링크를 두고, 누르면 `/posts/`로 가서 검색창에 포커스한다.

## 4. 태그 페이지

- `/tags/`: 태그 전체와 글 수를 많은 순으로 보여 준다.
- `/tags/<tag>/`: 그 태그가 달린 글 목록. 행 모양은 `/posts/`와 같게 한다.
- 한글 태그와 공백이 들어간 태그도 주소가 깨지지 않아야 한다.

## 5. 글 페이지 보강 (`Article.astro`, `/posts/[...slug].astro`)

- 속성 행에 `주제`(색 알약)를 넣는다. `Category`는 주제가 `ctf`일 때만 보인다. 태그 알약은 `/tags/<tag>/`로 연결한다.
- 날짜 옆에 예상 읽는 시간을 적는다(한국어 기준 분당 약 500자, 최소 1분).
- 본문 아래에 "같은 주제 글"을 최대 4개까지 넣는다(최신순, 지금 글은 제외). 그 아래에 기존 이전·다음 글 링크를 둔다.

## 6. RSS

- `/rss.xml`: 최근 글 20개(제목, 링크, 요약, 날짜). 의존성을 추가하지 말고 엔드포인트 하나로 만든다. `site.ts`에 있는 사이트 주소를 쓴다.
- `Base.astro`의 head에 `<link rel="alternate" type="application/rss+xml">`를 넣는다.

## 7. 글쓰기(/write) 주제 선택

- 속성 영역에 `주제` 칩 행을 추가한다. 칩은 `topics`의 7개이고 각 주제 색을 쓴다. 저장 값은 `topic`이다. `src/scripts/write/post.ts`는 이미 `topic`을 읽고 저장하므로 UI만 붙이면 된다.
- `분야`(category) 칩 행은 주제가 `워게임·CTF`일 때만 보인다.
- 새 글의 기본 주제는 `ctf`로 둔다(이미 `emptyMeta`에 있음). 사이드바 글 목록의 머리 글자 표시는 category 대신 topic 색 점으로 바꾼다.

## 확인

- `npm run build`가 통과하고 기존 테스트(`node --test plugins/*.test.mjs`)도 통과해야 한다. 필터 상태를 주소에서 읽고 쓰는 부분과 검색 매칭에는 작은 테스트를 하나 남긴다.
- **헤드리스 브라우저로만** 확인한다. 사용자의 실제 Chrome, 화면, 마우스, 키보드는 쓰지 않는다. 데스크톱 1440px과 모바일 390px에서 다음 화면을 스크린샷으로 남긴다:
  - `/posts/`
  - `/posts/?topic=system`
  - `/posts/?q=메모리`
  - `/tags/`
  - 글 하나
  - `/write`(토큰 없이 보이는 화면)
  - 예전 주소 `/writeups/linux-memory-layout/`이 넘어가는지
  
  스크린샷은 저장소 밖 임시 폴더에 둔다.
- 실제 GitHub 토큰으로 저장하거나 커밋하는 시험은 하지 않는다.

## 끝나면

- 작업 브랜치에 커밋한다. main에 머지하거나 push하지 않는다.
- 바꾼 파일, 스크린샷 경로, 확인하지 못한 것을 짧게 보고한다.
