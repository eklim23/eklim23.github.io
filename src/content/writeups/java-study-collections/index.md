---
title: "Java 공부"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2025-08-23
tags: [자바, 컬렉션]
link:
series: java
stage: seedling
draft: false
---

- 공부 순서
  - java.util
  - ArrayList
  - 인터페이스
  - 컬렉션
  - 맵
  - 제네릭
  - 와일드카드
  - 스트림
  - 쓰레드

---

### 클래스

- 객체를 정의하는 기본적인 요소
- 클래스 안에는 생성자, 객체의 필드(변수)와 객체가 각각 어떤 행동을 할건지를 보여줌
- 클래스는 객제지향 프로그래밍의 추상화라는 개념을 구현한 것

- 접근 제어자 : 외부의 클래스가 해당클래스의 접근을 어디까지 허용시키는지 알려줌
  - 객체가 가진 고유의 멤버 변수값들이 외부에서 잘못 변경되는 것을 막기 위해서 사용
  - 종류 : public, protected, default, private 등이 있음
  - public : 접근 제한 x
  - protected : 동일한 패키지 내에 존재하거나 파생 클래스에서만 접근 가능
  - default : 아무런 접근 제한자를 명시하지 않으면 default 값이 되며, 동일한 패키지 내에서만 접근 가능
  - private : 자기 자신의 클래스 내에서만 접근이 가능

---

### 인터페이스

---

## 컬렉션

> [!TOGGLE] 출처
>
> https://gangnam-americano.tistory.com/41

- 컬렉션 : 데이터의 집합, 그룹의 의미
- JCF(Java Collections Framework) : 이러한 데이터, 자료구조인 컬렌션과 이를 구현하는 클래스를 정의하는 인터페이스를 제공

---

### Java 컬렉션 프레임워크의 상속구조

> [!TOGGLE] 상속구조
>
> - Collection : 순서나 집합적인 저장공간
> - List : 순서가 있는 저장 공간
>   - LinkedList(링크드 리스트)
>   - Stack(스택 자료구조)
>   - Vector(자바) → 동기화 보장
>   - ArrayList(동기화 보장 x)
> - Set
>   - HashSet
>   - SortedSet
>     - TreeSet
> - Map
>   - Hashtable
>   - HashMap
>   - SortedMap
>     - TreeMap

---

### List(순서가 있는 저장 공간)

> [!TOGGLE] LinkedList
>
> - 자바의 Linked List는 ArrayList와 같이 인덱스로 접근하여 조회 / 삽입이 가능하지만 내부 구조는 완전히 다르게 구성되어 있다는 점이 특징
>
> - ArrayList는 내부적으로 배열을 이용하여 메서드로 이리저리 조작이 가능하게 만든 컬렉션이라면, Linked List는노드(객체) 끼리의주소 포인터를 서로 가리키며링크(참조)함으로써 이어지는 구조이다.
