---
title: "콘텐츠 공유 서비스의 입력 경계"
description: "PromptShare 시나리오에서 미리보기, ZIP, Markdown의 방어 기준을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

사용자가 작성한 Markdown을 표시하는 기능은 허용할 출력 요소와 링크 정책을 정한다. 압축 파일을 받을 때는 각 항목의 저장 위치를 정규화해 작업 디렉터리 안에 있는지 확인하고, 파일 수와 크기를 제한한다.

미리보기처럼 네트워크에 연결하는 컴포넌트와 공개 파일을 표시하는 컴포넌트는 필요한 권한이 다르다. 각 단계에서 허용 동작이 무엇인지 명시하고, 잘못된 입력이 정상 데이터의 결과에 섞이지 않는지 검증한다.
