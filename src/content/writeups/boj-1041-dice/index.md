---
title: "백준 1041번"
description:
platform: Baekjoon
category: misc
topic: algorithm
level:
date: 2023-03-29
tags: [수학, 그리디]
link: https://www.acmicpc.net/problem/1041
series: boj
stage: seedling
draft: false
---

```py
n = int(input())
n2 = list(map(int ,input().split()))  ## a ~ f까지 입력받기
l = []
def solution() :
    if n == 1 :
        n2.remove(max(n2))
        correct = sum(n2)
        return correct

    l.append(min(n2[0],n2[5]))
    l.append(min(n2[1],n2[4]))
    l.append(min(n2[2],n2[3]))
    l.sort()

    a = l[0]
    b = l[1]
    c = l[2]

    correct = 4 * (a * n * (n-1) + n * b) + 4 * c + (n-2) * (n-2) * a + 4 * (n-2) * b
    return correct

print(solution())
```
