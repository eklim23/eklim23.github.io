---
title: "Spring"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2026-04-09
tags: [스프링, MVC]
link:
series: java
stage: seedling
draft: false
---

Spring: 자바 웹 제작 프레임워크

### spring 특징

- MVC 패턴으로 이루어져 있음

### MVC 패턴

- Model
- View
- Controler

- html을 templetes에 추가해서 html 파일 경로에 접근하게 만들기 위해서는 webmvcconfigurator 기능을 사용해준다

https://jhhan009.tistory.com/107

https://code-lab1.tistory.com/201

### 스프링 패키지 구조

### 계층형 구조

> [!TOGGLE] config : 로그인 구조

> [!TOGGLE] Controller : 클라이언트로부터 정보를 가져오고 그 정보를 토대로 서버에서 실행한 뒤, view로 결과를 보여줌

> [!TOGGLE] DAO(Repository) : Java의 ORM 기능인 JPA를 이용하여 DB에 들어값들을 생성해서 DB에 보냄.

> [!TOGGLE] DTO(domain) : 서버에서 실행되는 데이터들을 각 패키지로 전달하는 기능

> [!TOGGLE] Service : Controleer에서 받아온 결과값을 미리 내정되어있던 로직에 따라 처리함

### 도메인 구조

### Dependency

> [!TOGGLE] 롬복 : 코드를 간소화 시켜주는 라이브러리

### 데이터를 db에서 가져올 때

- 먼저 @Pathvariable로 id를 받아온다
- 그리고 db의 데이터를 Entity로 변환한다. ex) Ariticle articlerepository.findbyId(아이).orElse(Null);
- findbyId로 받아온다.
- 가져온 데이터를 모델에 등록하고 보여준다.

https://www.i-boss.co.kr/ab-74668-1280
