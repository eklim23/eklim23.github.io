---
title: "Spring Security 로그인 구현"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2025-09-24
tags: [스프링, Spring Security, 로그인]
link:
series: java
stage: seedling
draft: false
---

- UserDetailsService(인터페이스) : 데이터베이스에서 회원 정보를 가져오는 역할
- loadUserByUsername() 메소드가 존재
- 회원 정보를 조회하여 사용자의 정보와 권한을 갖는 UserDetails 인터페이스를 반환

[https://hello-u.tistory.com/entry/spring-boot-NotEmpty-import-안될-때](https://hello-u.tistory.com/entry/spring-boot-NotEmpty-import-%EC%95%88%EB%90%A0-%EB%95%8C)

- @NotBlank 가 안되는 이유
  - 스프링부트 2.3 버전 이상에서는 의존성을 추가해줘야한다. ex) implementaion

[https://velog.io/@yoho98/Spring-Security-로그인-후-사용자-정보얻기](https://velog.io/@yoho98/Spring-Security-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%ED%9B%84-%EC%82%AC%EC%9A%A9%EC%9E%90-%EC%A0%95%EB%B3%B4%EC%96%BB%EA%B8%B0)

### 로그인 정보 얻는 법

- @ AuthenticationPrinciapal을 활

### db
