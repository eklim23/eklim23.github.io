---
title: "Rocky Linux에서 패키지와 압축 파일 다루기"
description: "배포판 패키지와 소스 빌드가 각각 관리하는 작업을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: system
series: linux
stage: evergreen
draft: false
---

## 패키지 관리

Rocky Linux에서는 RPM 패키지를 사용하며 DNF가 배포판 저장소의 패키지와 의존성을 관리한다. Debian 계열에서는 패키지 형식과 관리 도구가 다르다. 설치 문서를 읽을 때 먼저 대상으로 삼은 배포판과 버전을 확인한다.

## 압축 파일에서 소스 빌드까지

압축을 해제하기 전 아카이브에 어떤 경로가 들어 있는지 보고 별도 디렉터리에서 작업한다. 소스 프로젝트는 구성, 빌드, 설치 단계가 나뉠 수 있다. `configure`가 있는 프로젝트와 CMake를 사용하는 프로젝트는 명령이 다르므로 해당 소스의 빌드 문서를 따른다.
