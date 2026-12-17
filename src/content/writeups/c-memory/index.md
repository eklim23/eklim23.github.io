---
title: "메모리"
description:
platform: Study Notes
category: misc
topic: system
level:
date: 2025-12-21
tags: ["C", "메모리", "포인터"]
link:
series: c-os
stage: seedling
draft: false
---

- 메모리 안에 section으로 나뉜다.

### 메모리 종류

> [!TOGGLE] Stack

> [!TOGGLE] Heap

> [!TOGGLE] 실행코드
>
> > [!TOGGLE] text section(실행 코드 기계어)
>
> > [!TOGGLE] data section
> >
> > - Read only(문자열 상수)
> > - Read/Write(정적 메모리)

- 우리가 c언어로 작성하는 영역은 ‘Process’이다.
- 실행의 단위로는 Thread가 있다.

### 포인터 변수

- 메모리의 주소를 저장하기 위한 전용 변수
- 64bit 시스템에서 주소 상수, 포인터 변수는 모두 64bit(8 bytes)
- 1byte char형 변수의 메모리 주소는 64bit
  - char \*pszData - \&ch;//char ch=’a’; → 차르는 1바이트(8비트)

### 직접 지정과 간접 지정

- 특정 메모리 공간을 int로 지정할 때 상수로 지정하면 직접 지정
- ex) char ch = ‘A’;       char \*ch = ‘A’; → 별이 들어가면 포인터 변수가 된다.
- 포인터 변수로 지정하면 간접 지정
  - 만약 스프레드시트를 데이터 위치라 놓고 가정했을때, C6-4byte(int)로 지정하고 이를 data라는 변수로 저장해서 이를 만약 연결했다면, 직접지정
  - D3을 연결했는데 D3에 C6이 있다면 연결되는 것은 C6의 data이므로, 이는 간접지정이다.
- 간접지정은 변경될 수 있는 임의의 기준주소로 상대적인 위치를 식별하는 방식

### ASLR(Address Space Layout Randomization)

- 실행 시마다 프로그램의 스택, 힙, 라이브러리 등의 메모리 주소를 무작위화하여 공격자가 취약점을 악용하기 어렵게 만드는 보안 기술
- 공격자가 공격 코드를 삽입할 위치를 예측하기 어렵게 만들어, 버퍼 오버플로우와 같은 공격의 성공률을 크게 낮추는 효과가 있음
- C언어 프로그램이 실행되는 운영체제(리눅스, Windows 등)의 메모리 보호 기능 중 하나

### 포인터와 1차원 배열

- 배열을 이루는 요소 형식에 대한 포인터 변수를 선언하는 것이 일반적
- char \[\]은 char \*로 관리
- int \[\]은 int \*로 관리
- 간접 지정 연산 (\*)의 결과는 형식이 있는 변수로 생각할 수 있음
- \*pszData
  - 간접지정 → 1 -  value
  - *\* (*\**char*) 하면 \*이 사라질 수 있다??

### 역참조(Dereferenxcing) 연산
