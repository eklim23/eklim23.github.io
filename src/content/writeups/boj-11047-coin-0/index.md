---
title: "백준 11047번"
description:
platform: Baekjoon
category: misc
topic: algorithm
level:
date: 2023-03-29
tags: [그리디]
link: https://www.acmicpc.net/problem/11047
series: boj
stage: seedling
draft: false
---

```py
n,k = map(int, input().split())
m = 0
coin = [int(input()) for i in range(n)]
coin.reverse()
for i in coin :
    if k >= i :
        m = m + k//i
        k = k % i

print(m)
```
