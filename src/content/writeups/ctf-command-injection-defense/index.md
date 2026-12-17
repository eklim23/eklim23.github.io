---
title: "CTF 학습 노트 · 명령 주입 방어"
description: "EZ-command-injection 등에서 본 입력과 프로세스 실행의 경계를 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: ctf
series: ctf
stage: evergreen
draft: false
---

## 개발자가 확인할 경계

프로그램이 외부 입력을 받아 명령을 실행하는 기능이 있으면, 입력이 실행할 동작을 바꿀 수 있는지 검토한다. 파일 읽기나 변환을 위한 언어 라이브러리를 먼저 검토하고, 외부 프로그램이 필요하면 실행 파일과 인자 위치를 고정한다.

## 회귀 검증

허용된 입력의 정상 작업, 형식이 잘못된 입력의 거부, 제한 시간 초과 후 정리, 불필요한 파일 권한이 없는 실행 환경을 각각 검증한다. 기록에는 사용자에게 표시되는 오류와 운영 로그에 필요한 내용을 구분한다.

[OWASP OS Command Injection Defense](https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html)
