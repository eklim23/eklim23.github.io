---
title: "가상 금융 서비스의 권한과 상태 설계"
description: "Bitwam과 TOTO_Sport 기획에서 인증 범위, 민감 데이터, 승인 흐름을 살핀다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

가상 금융 서비스에서도 API 키의 권한, 사용자의 세션, 운영자의 승인 범위는 각각 정의해야 한다. 요청에서 받은 거래 식별자가 사용자의 거래에 해당하는지 서버에서 확인하고, 목록이나 내보내기 경로에도 같은 권한 규칙을 적용한다.

승인 상태는 정해진 순서로만 바뀌도록 모델링한다. 요청을 재시도해도 같은 조치가 두 번 실행되지 않는지, 역할을 변경하면 기존 접근이 정리되는지, 표준 오류 응답에 내부 데이터가 담기지 않는지 검증한다.
