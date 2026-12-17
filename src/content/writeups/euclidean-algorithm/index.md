---
title: "유클리드 호제법으로 최대공약수 구하기"
description: "나머지로 수를 줄여 가는 이유를 1071과 1029로 확인한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: algorithm
tags: ["알고리즘","수학","Python"]
series: algo
stage: evergreen
draft: false
---

두 정수의 최대공약수는 두 수를 모두 나눌 수 있는 가장 큰 양의 정수다. 유클리드 호제법은 나눗셈의 나머지를 이용해 같은 최대공약수를 가진 더 작은 문제를 만든다.

## 나머지를 써도 되는 이유

`a = bq + r`이면 `r = a - bq`다. `a`와 `b`를 나누는 수는 `r`도 나눌 수 있다. 반대로 `b`와 `r`을 나누는 수는 `bq + r`인 `a`도 나눌 수 있다. 따라서 `gcd(a, b) = gcd(b, r)`이다.

양의 `b`로 나누면 `0 ≤ r < b`이므로 두 번째 수는 단계마다 작아진다. 결국 나머지가 0이 되고, 마지막으로 나눈 수가 최대공약수다.

## 예제

```text
1071 = 1029 × 1 + 42
1029 =   42 × 24 + 21
  42 =   21 × 2 + 0
```

따라서 `gcd(1071, 1029) = 21`이다.

## 반복문 구현

```python
def gcd(a: int, b: int) -> int:
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a
```

입력에 음수가 있으면 절댓값으로 바꾼다. 한 수가 0이면 다른 수의 절댓값이 결과가 된다. 이 구현에서 `gcd(0, 0)`은 Python 표준 라이브러리와 동일하게 0을 반환한다.
