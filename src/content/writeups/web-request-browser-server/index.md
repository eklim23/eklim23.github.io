---
title: "브라우저에서 서버까지 HTTP 요청 따라가기"
description: "주소를 입력한 뒤 요청과 응답으로 페이지가 표시되는 흐름이다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: network
series: network
stage: evergreen
draft: false
---

브라우저는 URL의 호스트와 경로를 읽고 서버에 연결한다. HTTPS 연결이라면 통신 보호를 위한 연결 설정을 거친 뒤 요청을 보낸다. 서버가 응답하면 브라우저는 상태 코드와 헤더를 읽고 본문을 처리한다.

## HTML 다음에 일어나는 일

HTML에는 스타일시트, 이미지, 스크립트 주소가 포함될 수 있다. 브라우저는 필요한 파일을 추가 요청하고, 이를 바탕으로 문서를 표시한다. 한 페이지에 대한 작업을 볼 때 개발자 도구에서 첫 문서 요청과 그 뒤의 하위 요청을 함께 확인하면 된다.
