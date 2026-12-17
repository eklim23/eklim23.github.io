---
title: "백준-15650-n과 m(2)"
description:
platform: Baekjoon
category: misc
topic: algorithm
level:
date: 2026-02-27
tags: [백트래킹]
link: https://www.acmicpc.net/problem/15650
series: boj
stage: seedling
draft: false
---

```py
n,m = map(int, input().split())
correct = []
correct2 = []
def backtracking() :
    if len(correct) == m :
        if sorted(correct) not in correct2 :
            print(*correct, end='\n')
            correct2.append(sorted(correct))
        return
    for i in range(1,n+1) :
        if i not in correct :
            correct.append(i)
            backtracking()
            correct.pop()

backtracking()
```
