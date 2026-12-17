---
title: "백준 - RGB"
description:
platform: Baekjoon
category: misc
topic: algorithm
level:
date: 2026-12-10
tags: [다이나믹 프로그래밍]
link: https://www.acmicpc.net/problem/1149
series: boj
stage: seedling
draft: false
---

- 집 n개가 있다.
- 집은 세로로 빨강 초록 파랑으로 칠해야 한다.
- 각 집의 색깔을 칠할때 색깔의 값이 지정되어 있어 집의 색깔 점수를 다 더한 최솟값을 구해야 한다.

## 규칙

- 1번집과 2번집은 색이 같으면 안된다
- N번 집의 색은 N-1번 집의 색과 같지 않아야 한다.
- i(2 ≤ i ≤ N-1)번 집의 색은 i-1번, i+1번 집의 색과 같지 않아야 한다.
- i = n일때에는 i - 1번, i+1번 집의 색이 같아도 된다

### 점화식

- minimum : 각 집의 r,g,b를 더한 최솟값
- rgb : 각 r,g,b의 최솟값
- dp\[i\] : i번째를 지날때마다 칠할 수 있는 R,G,B의 목록
- color\[i\]\[0\] : R
- color\[i\]\[1\] : G
- color\[i\]\[2\] : B

### 1 ≤ i ≤ n-1 일때 : n번 집의 색은 n-1번 집의 색과 같지 않아야 한다

- rgb = min(color\[i\]\[0\], color\[i\]\[1\], color\[i\]\[2\])
- minimum += min(dp\[i\]\[0\], dp\[i\]\[1\], dp\[i\]\[2\])
