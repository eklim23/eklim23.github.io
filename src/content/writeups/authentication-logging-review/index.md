---
title: "로그인 기능에서 인증과 로그 검토하기"
description: "playing-with-login과 log in 학습 노트의 방어 관점을 다룬다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

## 인증 판단과 로그 역할

인증 로직은 서버가 확인한 사용자 상태에 근거한다. 로그는 인증의 결정 근거를 기록하는 데 쓰이고, 요청에 들어 있는 사용자 문자열은 구조화된 필드에 데이터로 저장한다. 인증 비밀과 세션 식별자는 운영 로그에 넣지 않는다.

## 실패 응답

실패 응답과 조사 로그에는 필요한 정보가 다르다. 외부 응답은 처리 결과를 일관되게 알려주고, 내부 기록은 요청 식별자와 실패 분류를 남길 수 있다. 입력에 줄바꿈 등 제어 문자가 있어도 기록이 한 이벤트로 해석되는지 확인한다.

[OWASP Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
