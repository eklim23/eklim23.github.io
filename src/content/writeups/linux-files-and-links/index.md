---
title: "리눅스 파일과 하드 링크 정리"
description: "파일 이름, inode, 심볼릭 링크를 구분한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: system
series: linux
stage: evergreen
draft: false
---

## 하드 링크

한 파일에 대한 하드 링크는 같은 inode에 연결되는 또 하나의 이름이다. 한 이름을 삭제해도 다른 하드 링크가 남아 있으면 그 이름에서 파일에 접근할 수 있다. 같은 inode를 가리키는지 확인할 때는 파일 시스템과 inode 번호를 함께 본다.

## 심볼릭 링크

심볼릭 링크 자체는 대상 경로를 저장한다. 대상 파일이 이동하거나 삭제되면 링크가 끊어질 수 있다. 링크를 복사하거나 백업할 때는 도구가 링크 자체를 기록하는지, 링크가 가리키는 파일을 읽는지 확인한다.
