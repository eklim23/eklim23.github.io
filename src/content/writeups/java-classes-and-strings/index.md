---
title: "Java 기초에서 클래스와 문자열 비교까지"
description: "문자열의 내용 비교와 타입의 역할을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: dev
series: java
stage: evergreen
draft: false
---

## 타입과 객체

기본형 변수에는 값이 들어간다. 참조형 변수는 객체를 가리킬 수 있으며 `null`은 객체를 가리키지 않는 상태다. 클래스로 상태와 사용할 연산을 정의하고, 인스턴스마다 별도의 상태를 저장할 수 있다.

## 문자열 비교

문자열 내용은 `equals`로 비교한다. 참조에 `==`를 쓰면 두 참조가 같은 객체를 가리키는지 확인한다. 참조가 비어 있을 가능성이 있는 입력은 `Objects.equals(a, b)`처럼 `null`을 다루는 방법을 사용한다.
