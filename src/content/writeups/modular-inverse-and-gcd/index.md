---
title: "모듈러 역원과 최대공약수"
description: "나머지 연산에서 곱셈의 역원을 구할 수 있는 조건을 확인한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: algorithm
series: algo
stage: evergreen
draft: false
---

정수 `a`의 법 `m`에 대한 모듈러 역원은 `ax ≡ 1 (mod m)`을 만족하는 `x`다. 예를 들어 `3 × 5 = 15`이고 15를 7로 나눈 나머지는 1이므로 5는 3의 법 7에 대한 역원이다.

역원이 존재하려면 `a`와 `m`의 최대공약수가 1이어야 한다. 확장 유클리드 호제법으로 `ax + my = gcd(a, m)`을 만족하는 계수를 구할 수 있다. 최대공약수가 1이면 `x`를 `m`으로 나눈 나머지가 필요한 역원이다.
