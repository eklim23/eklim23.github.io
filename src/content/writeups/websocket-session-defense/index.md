---
title: "WebSocket 세션에서 Origin과 권한 확인하기"
description: "CSWSH 노트를 바탕으로 연결 시점과 메시지 시점의 검사를 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

브라우저 기반 서비스를 설계할 때 연결 요청의 인증 상태와 Origin을 확인한다. 브라우저가 보내는 값과 서버가 결정한 서비스 정책을 비교하고, 허용하는 출처 목록을 명확하게 정한다.

연결이 맺어진 뒤에도 메시지에 필요한 권한을 검사한다. 장시간 열린 연결에서 인증이 만료되거나 계정의 권한이 회수될 때 어떤 메시지와 연결을 종료할지 검증한다.

[OWASP WebSocket Security](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html)
