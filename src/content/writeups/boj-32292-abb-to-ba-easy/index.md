---
title: "백준-32292-ABB to BA(Easy)"
description:
platform: Baekjoon
category: misc
topic: algorithm
level:
date: 2026-02-18
tags: [문자열]
link: https://www.acmicpc.net/problem/32292
series: boj
stage: seedling
draft: false
---

```py
import sys
n = int(sys.stdin.readline())
count = 0
for i in range(n) :
    a = int(input())
    m = input()
    while "ABB" in m :
        m = m.replace("ABB", "BA")
    print(m)
```
