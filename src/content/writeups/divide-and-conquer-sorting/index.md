---
title: "분할 정복으로 보는 병합 정렬과 퀵 정렬"
description: "같은 입력으로 분할과 결합 과정을 따라가며 두 정렬의 차이를 살펴본다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: algorithm
tags: ["알고리즘","정렬","Python"]
series: algo
stage: evergreen
draft: false
---

분할 정복은 문제를 작은 부분 문제로 나누고, 각 부분의 결과로 전체 답을 구하는 방법이다. 정렬에서는 분할하는 기준과 정렬된 결과를 모으는 방식에 따라 비용이 달라진다.

## 병합 정렬

`[8, 3, 5, 1, 7, 4, 6, 2]`를 절반씩 나눈다. 길이가 1이 되면 정렬된 것으로 보고, 두 부분의 맨 앞 원소를 비교해 작은 것부터 결과에 넣는다. 한 부분을 다 사용하면 다른 부분에 남은 원소를 그대로 붙인다.

```text
[8, 3, 5, 1] → [3, 8] + [1, 5] → [1, 3, 5, 8]
[7, 4, 6, 2] → [4, 7] + [2, 6] → [2, 4, 6, 7]
[1, 3, 5, 8] + [2, 4, 6, 7] → [1, 2, 3, 4, 5, 6, 7, 8]
```

```python
def merge_sort(values):
    if len(values) <= 1:
        return values[:]

    mid = len(values) // 2
    left = merge_sort(values[:mid])
    right = merge_sort(values[mid:])

    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1

    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
```

절반씩 나누므로 깊이는 `O(log n)`이다. 각 깊이에서 전체 원소를 한 번씩 방문해 합치므로 전체 시간은 `O(n log n)`이다. 값이 같은 경우 왼쪽에서 먼저 가져오면 원래 순서가 유지된다.

## 퀵 정렬

퀵 정렬은 피벗을 기준으로 입력을 나눈다. 작은 쪽과 큰 쪽을 따로 정렬한 뒤 피벗을 사이에 두면 전체가 정렬된다. 아래 구현은 피벗과 같은 값도 따로 모은다.

```python
def quick_sort(values):
    if len(values) <= 1:
        return values[:]

    pivot = values[len(values) // 2]
    smaller, equal, larger = [], [], []
    for value in values:
        if value < pivot:
            smaller.append(value)
        elif value > pivot:
            larger.append(value)
        else:
            equal.append(value)

    return quick_sort(smaller) + equal + quick_sort(larger)
```

분할이 고르게 이루어지면 `O(n log n)`이지만, 매번 피벗이 극단값이라 한쪽에 원소가 몰리면 최악의 경우 `O(n²)`이다. 이 예시는 분할을 쉽게 읽도록 별도의 리스트를 만든다. 제자리 퀵 정렬은 같은 배열 안에서 원소를 교환해 그 공간을 줄일 수 있다.
