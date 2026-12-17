---
title: "HTTP의 MIME 타입과 Content-Type"
description: "미디어 타입의 구조와 텍스트, JSON, 파일 업로드에 쓰이는 헤더를 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: web
topic: network
tags: ["HTTP","MIME"]
series: network
stage: evergreen
draft: false
---

같은 바이트라도 HTML 문서인지, 텍스트인지, 이미지인지에 따라 처리하는 방법이 달라진다. HTTP의 `Content-Type` 헤더는 메시지 본문에 담긴 데이터의 미디어 타입을 알려준다.

## 타입, 서브타입, 매개변수

```http
Content-Type: text/plain; charset=utf-8
```

`text`는 큰 분류, `plain`은 구체적인 형식이다. `charset=utf-8`은 이 텍스트의 인코딩을 나타낸다. 타입과 서브타입은 대소문자를 구분하지 않으며 관례적으로 소문자로 쓴다. 문자 인코딩이 중요할 때는 해당 미디어 타입 정의에 맞춰 인코딩을 명시한다.

| 미디어 타입 | 사용 예 |
| --- | --- |
| `text/plain` | 평문 |
| `text/html` | HTML 문서 |
| `image/png` | PNG 이미지 |
| `application/json` | JSON 데이터 |
| `application/octet-stream` | 형식을 특정하지 않은 바이너리 |
| `multipart/form-data` | 폼 필드와 파일을 여러 부분으로 전송 |

## 폼 업로드의 boundary

파일과 텍스트 필드를 함께 보내면 각 필드가 요청 본문의 별도 부분이 된다. `multipart/form-data`의 `boundary` 매개변수는 서버가 각 부분의 경계를 찾는 데 쓰인다. 브라우저에서 `FormData`를 `fetch`의 본문에 넣으면 브라우저가 본문과 일치하는 boundary를 생성한다. 이 경우 `Content-Type` 헤더도 브라우저에 맡긴다.

개발자 도구의 Network 탭에서 요청과 응답의 헤더를 각각 볼 수 있다. API가 JSON을 반환하도록 설계했다면, 응답 본문과 `Content-Type: application/json`이 함께 맞는지 확인하면 된다.

## 참고

- [MDN 미디어 타입](https://developer.mozilla.org/ko/docs/Web/HTTP/Guides/MIME_types)
- [IANA Media Types](https://www.iana.org/assignments/media-types/)
