---
title: "파일 업로드와 URL 미리보기 방어"
description: "Image Uploader와 갤러리 학습 노트에서 뽑은 검증 기준이다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: security
series: websec
stage: evergreen
draft: false
---

업로드 파일은 허용한 형식과 크기, 서비스 목적에 맞게 처리한다. 사용자 파일 이름과 요청에 적힌 콘텐츠 유형만 보고 신뢰하기 어렵다. 서버에서 형식을 검증하고 파일 저장 이름을 생성하며, 업로드 파일이 애플리케이션으로 실행되지 않는 위치에 둔다.

URL 미리보기처럼 서버가 네트워크 요청을 보내는 기능은 허용할 프로토콜과 목적지를 결정해야 한다. 리다이렉트 이후에도 같은 정책을 적용하고, 운영 환경에서 네트워크 연결 범위를 제한한다.

- [OWASP File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [OWASP SSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
