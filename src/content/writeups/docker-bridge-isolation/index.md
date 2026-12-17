---
title: "Docker 브리지 네트워크로 웹과 DB 분리하기"
description: "같은 호스트에서 서비스가 필요한 네트워크에만 연결되는 구성을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: network
tags: ["Docker","네트워크"]
series: linux
stage: evergreen
draft: false
---

웹 서비스는 외부 요청을 받아야 하고 DB는 웹 서비스에서만 접근할 수 있으면 된다. Docker 브리지 네트워크를 나누면 컨테이너별로 연결이 필요한 범위를 Compose 파일에 드러낼 수 있다.

## 프런트와 백엔드 네트워크

```text
외부 요청 → 호스트의 공개 포트 → web
                               └→ backend → db
```

`web`은 `frontend`와 `backend`에 연결한다. `db`는 `backend`에만 연결하고 호스트 포트는 게시하지 않는다. 두 서비스가 공유하는 네트워크에서 웹 서비스는 `db`라는 서비스 이름으로 DB를 찾을 수 있다. 아래는 기존 Compose 서비스 정의에 추가할 네트워크 설정이다.

```yaml
services:
  web:
    networks:
      - frontend
      - backend
  db:
    networks:
      - backend

networks:
  frontend: {}
  backend:
    internal: true
```

## 연결 범위 확인하기

`docker compose config`로 합쳐진 설정을 읽고 `db`에 불필요한 `ports` 항목이 없는지 확인한다. 실행 후에는 웹 서비스가 `db`라는 이름으로 접속하고, 프런트 네트워크에만 속한 서비스는 DB에 직접 연결되지 않는지 확인한다. 웹 서비스는 양쪽 네트워크에 연결되므로, 서비스 자체의 인증과 DB 권한 설정은 여전히 필요하다.

사용자 정의 브리지는 Docker 호스트 한 대 내부에서 동작한다. 여러 호스트에 배치된 서비스는 배포 환경에 맞춰 멀티 호스트 네트워크를 검토한다. Docker Swarm의 오버레이 네트워크가 한 예다.

## 참고

- [Docker 브리지 네트워크](https://docs.docker.com/engine/network/drivers/bridge/)
- [Docker Compose 네트워크 구성](https://docs.docker.com/compose/how-tos/networking/)
