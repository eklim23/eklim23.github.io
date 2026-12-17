---
title: "SQL 권한에서 GRANT와 REVOKE"
description: "역할에 필요한 권한을 부여하고 적용 범위를 확인하는 기본 흐름이다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: security
series: websec
stage: evergreen
draft: false
---

## 업무별 역할

읽기 전용 분석, 서비스 쓰기, 스키마 운영의 권한 요구는 서로 다르다. 역할 단위로 필요한 테이블과 동작을 정리하고 연결 계정에 해당 역할을 할당한다. 운영자가 수동으로 쓰는 권한과 애플리케이션 연결 계정의 권한도 별도로 관리할 수 있다.

## 권한 변경 확인

`GRANT`로 권한을 부여하고 `REVOKE`로 해당 부여를 회수할 수 있다. 다른 역할에서도 같은 권한을 얻는 경우가 있으므로 의도한 제한이 실제로 적용됐는지 대상 역할로 확인한다. 소유자 권한과 스키마 사용 권한의 세부 동작은 사용하는 DBMS의 규칙을 따른다.
