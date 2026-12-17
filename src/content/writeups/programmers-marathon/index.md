---
title: "프로그래머스-마라톤(x)"
description:
platform: Programmers
category: misc
topic: algorithm
level:
date: 2023-03-29
tags: [해시]
link:
series: algo
stage: seedling
draft: false
---

```py
def solution(participant, complement) :
	answer = ''
	correct = {}
	for i in participant :
		correct[i] = correct.get(i,0) + 1
	for i in complement :
		correct[i] -= 1
	for i in correct :
		if correct[i] != 0 :
			return i
	answer = i
	return answer
```
