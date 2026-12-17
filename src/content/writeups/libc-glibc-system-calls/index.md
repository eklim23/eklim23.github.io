---
title: "libc·glibc와 리눅스 시스템 호출"
description: "printf의 버퍼링을 예로 들어 라이브러리 함수와 커널의 경계를 살펴본다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: system
tags: ["Linux","C","운영체제"]
series: c-os
stage: evergreen
draft: false
---

C 프로그램에서 `printf`나 `malloc`을 쓰면 대개 C 라이브러리에서 해당 함수를 제공한다. 리눅스의 여러 배포판은 GNU C Library인 `glibc`를 사용한다. `musl`은 또 다른 C 라이브러리 구현이다.

## 프로그램에서 커널까지

시스템 호출은 사용자 공간의 프로그램이 파일 쓰기, 프로세스 생성처럼 커널이 제공하는 기능을 요청하는 인터페이스다. C 코드에서는 보통 라이브러리의 래퍼 함수를 거쳐 사용한다. 예를 들어 리눅스에서 `write` 래퍼를 호출하면 커널에 파일 디스크립터로 바이트를 쓰도록 요청할 수 있다.

```text
C 프로그램 → C 라이브러리의 write 래퍼 → 커널
```

라이브러리 함수는 사용자 공간에서 처리하는 작업도 맡는다. 예를 들어 `strlen`은 문자열의 끝을 찾는 데 시스템 호출이 필요 없다.

## printf와 버퍼

`printf`는 형식 문자열을 해석하고 출력 스트림에 데이터를 쓴다. 스트림이 버퍼링되어 있으면 여러 번에 걸쳐 만든 출력이 한 번에 커널로 전달될 수 있다. 반대로 `fflush(stdout)`을 호출하면 C 라이브러리에 출력 버퍼를 비워 달라고 요청한다.

같은 프로그램도 터미널에 직접 출력할 때와 파일로 리다이렉션할 때 중간 결과가 보이는 시점이 달라질 수 있다. 출력이 보이는 시점을 확인하려면 먼저 출력 대상과 버퍼링 방식을 살펴보면 된다.

## 참고

- [Linux syscall 매뉴얼](https://man7.org/linux/man-pages/man2/syscall.2.html)
- [Linux stdio 매뉴얼](https://man7.org/linux/man-pages/man3/stdio.3.html)
