---
title: "이진 힙으로 이해하는 우선순위 큐"
description: "최소 힙과 최대 힙의 규칙, 삽입과 제거에 걸리는 시간을 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: algorithm
tags: ["자료구조","힙","Python"]
series: algo
stage: evergreen
draft: false
---

우선순위 큐는 가장 우선순위가 높은 항목부터 꺼내는 자료구조다. 작업 예약에서는 예를 들어 마감 시각이 가장 빠른 작업을 먼저 꺼낼 수 있다. 이진 힙은 우선순위 큐를 구현하는 한 방법이다.

## 최소 힙과 최대 힙

| 종류 | 부모와 자식의 관계 | 루트 |
| --- | --- | --- |
| 최소 힙 | 부모의 키 ≤ 자식의 키 | 가장 작은 값 |
| 최대 힙 | 부모의 키 ≥ 자식의 키 | 가장 큰 값 |

이진 힙은 마지막 층만 일부 비어 있을 수 있고, 빈자리를 왼쪽부터 채우는 완전 이진 트리다. 아래 최소 힙에서는 왼쪽의 `4`가 오른쪽의 `3`보다 크다. 같은 층에 있는 노드의 순서는 자유롭고 각 부모가 자기 자식보다 작거나 같으면 된다.

```text
      1
    /   \
   4     3
  / \   /
 8   6 5
```

완전 이진 트리는 배열로 나타낼 수 있다. 0부터 세는 인덱스 `i`의 왼쪽 자식은 `2i + 1`, 오른쪽 자식은 `2i + 2`다.

## 넣고 빼는 방법

삽입할 때는 새 값을 배열 끝에 넣고 부모와 비교하며 위로 이동한다. 루트를 제거할 때는 마지막 값을 루트로 옮긴 다음 최소 힙에서는 더 작은 자식과 비교하며 아래로 내린다. 두 연산은 트리 높이만큼 진행하므로 각각 `O(log n)`이다. 루트는 배열 첫 원소이므로 조회는 `O(1)`이다.

```python
from heapq import heapify, heappop, heappush

pending = [5, 2, 7]
heapify(pending)
heappush(pending, 1)

print(heappop(pending))  # 1
print(pending[0])       # 2
```

## 참고

- [Python heapq](https://docs.python.org/3/library/heapq.html)
