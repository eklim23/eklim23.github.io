---
title: "DTO, DAO, 값 객체, 엔티티의 역할"
description: "사용자 조회를 예로 들어 전송, 저장소 접근, 값, 식별자를 구분한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: dev
tags: ["백엔드","설계","Python"]
series: java
stage: evergreen
draft: false
---

사용자 정보를 데이터베이스에서 읽어 HTTP 응답으로 보낼 때, 읽는 방법과 화면에 보낼 필드에는 각각 다른 변경 이유가 생긴다. 다음 용어는 코드에서 그 역할이 어디에 있는지 설명하는 데 쓸 수 있다.

| 용어 | 역할 | 사용자 조회 예 |
| --- | --- | --- |
| DAO | 저장소에 접근하는 방법을 캡슐화 | ID로 사용자 레코드를 조회 |
| DTO | 경계를 넘어 전달할 데이터를 표현 | 응답에 필요한 ID와 표시 이름을 전달 |
| 값 객체(VO) | 도메인에서 값의 의미와 그 값에 적용할 규칙을 표현 | 동일한 구성 요소를 가진 주소를 같은 값으로 비교 |
| 엔티티 | 고유한 식별자를 가진 도메인 대상을 표현 | 표시 이름이 바뀌어도 같은 ID의 사용자로 추적 |

## 조회 결과로 공개 응답 만들기

DAO가 저장소를 조회한 뒤 서비스에서 응답에 쓰는 필드를 명시적으로 고른다. 아래 예시에서는 표시 이름과 ID만 공개 응답에 넣는다.

```python
from dataclasses import dataclass

@dataclass
class User:
    id: int
    display_name: str
    email: str

@dataclass(frozen=True)
class UserResponse:
    id: int
    display_name: str

def to_response(user: User) -> UserResponse:
    return UserResponse(id=user.id, display_name=user.display_name)
```

`frozen=True`는 이 DTO의 필드 재할당을 막는 구현 선택이다. 주소의 문자열 필드를 같은 방식으로 정의하면 필드 값이 같은 두 주소를 값으로 비교할 수 있다. 엔티티는 서비스가 식별자로 같은 대상을 추적하므로 이름 같은 속성이 바뀌어도 그 정체성이 이어진다.

실제 코드에서 판단할 때는 어떤 필드를 외부로 보낼지, 어떤 코드를 고쳐 저장소 접근을 바꿀지, 무엇을 기준으로 같은 대상을 판단할지부터 정하면 된다.
