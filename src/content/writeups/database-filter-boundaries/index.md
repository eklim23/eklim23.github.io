---
title: "검색 필터와 데이터베이스 권한 경계"
description: "검색 조건을 서비스가 해석할 필드로 제한한다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

검색 입력에서는 서비스가 허용하는 필드, 연산, 값 형식을 선언한다. 쿼리를 만들 때 권한과 공개 범위는 인증된 사용자 상태로부터 서버에서 결정한다. 자유 형식으로 받은 필터 객체를 데이터베이스 조건으로 직접 넘기면 검색 문법과 권한 규칙이 섞일 수 있다.

권한 검증은 검색 결과가 비어야 하는 경우, 페이지 이동, 정렬이나 조건을 바꾼 경우에도 적용되는지 확인한다. 예상하지 않은 속성과 연산자는 입력 검증에서 처리한다.

[OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
