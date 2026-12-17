---
title: "암호학 노트 · 인코딩, 해시, 암호화의 용도"
description: "TextBook-RSA와 MD5 학습에서 헷갈리기 쉬운 목적을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: crypto
topic: security
series: ctf
stage: evergreen
draft: false
---

인코딩은 데이터를 다른 표현으로 바꾸고, 해시는 입력을 비교하거나 무결성을 확인할 때 쓰인다. 암호화는 키를 가진 주체가 데이터를 복원할 수 있도록 구성한다. 다른 목적에는 다른 규격과 도구가 필요하다.

## 실서비스의 선택

RSA의 원리를 설명하는 수학 예시는 안전한 암호화 프로토콜을 설명하는 전체 명세가 아니다. 시스템에서 암호화를 사용할 때는 검증된 라이브러리 인터페이스와 현행 표준을 사용한다. 비밀번호 저장은 전용 비밀번호 해시와 사용자별 솔트를 고려한다. MD5를 새로운 보안 무결성 설계에 쓰기보다는 요구사항에 적합한 현대적 알고리즘을 선택한다.

[OWASP Password Storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
