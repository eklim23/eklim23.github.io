---
title: "Base64는 바이트를 텍스트로 어떻게 바꾸나"
description: "3바이트 묶음이 4글자가 되는 과정과 패딩을 짚는다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: dev
series: ctf
stage: evergreen
draft: false
---

Base64는 바이너리를 제한된 문자 집합으로 표현하는 인코딩이다. 3바이트의 24비트를 6비트씩 나누고, 각 값을 64개 문자 중 하나에 대응시킨다. 입력의 마지막이 3바이트보다 짧으면 표준형에서 `=`를 써 출력의 끝을 맞출 수 있다.

```text
hello → aGVsbG8=
```

문자열을 인코딩할 때는 UTF-8 등의 문자 인코딩으로 먼저 바이트를 얻는다. 디코딩으로 원래 바이트를 복원할 수 있으므로 비밀 데이터에는 접근 제어와 적절한 암호화가 필요하다.
