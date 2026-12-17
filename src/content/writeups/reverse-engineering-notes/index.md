---
title: "리버싱 워게임에서 프로그램 동작 기록하기"
description: "rev-basic, CrackMe, PE·DLL 분석 노트를 학습 흐름으로 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: rev
topic: ctf
series: ctf
stage: evergreen
draft: false
---

## 형식 확인부터 시작한다

바이너리의 파일 형식과 아키텍처를 확인한 뒤 알려진 진입점, 공개 문자열, 가져오는 라이브러리를 살핀다. Windows PE에는 DLL에서 가져오는 함수나 외부로 내보내는 함수에 관한 정보가 들어갈 수 있다. 디컴파일 출력은 원본 소스와 같은 변수 이름이나 구조를 보장하지 않으므로 어셈블리와 관찰 결과를 대조한다.

## 비교 로직을 읽는 기록

rev-basic, Simple Crack Me, CrabME처럼 검증 흐름을 공부하는 자료에서는 입력이 어디서 들어오며 어떤 변환과 비교를 거쳐 결과가 결정되는지 기록한다. 정적 분석으로 생각한 분기와 로컬에서 관측한 결과를 분리해서 적으면 추정과 확인을 연결하기 쉽다. 검증에 쓰이는 샘플이나 내부 데이터보다 동작을 해석한 근거를 중심에 둔다.
