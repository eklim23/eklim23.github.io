---
title: "scanner 사용법"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2022-12-22
tags: [자바, Scanner]
link:
series: java
stage: seedling
draft: false
---

1. import 문 추가

- import java.util.\*;

2. 객체 생성

- Scanner \[객체명\] = new Scanner(System.in); (system.in 은 화면 입력이다.)

3. Scanner 객체 이용

- int num = scanner.nextInt(); (정수면 Int, 실수면 Float 화면에서 입력받은 정수를  num에 저장)

-다른 방법으로 이용하는 방법-

- String input = scanner.nextLine(); //화면에서 입력받은 점수를 num에 저장
- int num = Integer.parseInt(intput); //문자열(input)을 숫자 (num)으로 변환
