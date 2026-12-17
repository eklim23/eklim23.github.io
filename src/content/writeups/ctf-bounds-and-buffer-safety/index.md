---
title: "포너블 학습 노트 · 버퍼와 배열 경계"
description: "bof, Base64 Encoder, out_of_bound 등에서 배운 검증 기준이다."
date: 2026-12-11
platform: "Study Notes"
category: pwn
topic: ctf
series: ctf
stage: evergreen
draft: false
---

## 길이와 인덱스

버퍼에 쓰기 전 길이를 확인하고 여유 공간 계산에 문자열 종료 문자도 포함한다. 배열 인덱스는 접근하는 위치에서 유효 범위를 확인한다. 값의 부호나 정수형 변환은 유효성 판단에 영향을 주므로 형과 조건을 같이 검토한다.

## 개발 중 검증

짧은 입력, 최대 길이, 초과 길이, 빈 입력이 각각 정의된 결과를 내는지 확인한다. 테스트 빌드에서는 AddressSanitizer 같은 도구로 경계 밖 접근을 찾을 수 있다. 문제가 발견되면 입력 처리의 원인 수정과 경계 조건 테스트를 함께 남긴다.

[MITRE CWE-787](https://cwe.mitre.org/data/definitions/787.html)
