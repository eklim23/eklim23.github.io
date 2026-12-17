---
title: "n-queen"
description:
platform: Programmers
category: misc
topic: algorithm
level:
date: 2026-08-16
tags: [백트래킹]
link:
series: algo
stage: seedling
draft: false
---

## 코드

```javascript
def solution(n):
    answer = 0
    board = [0] * n
    
    def backtracking(row) :
        nonlocal answer
        if row == n :
            answer += 1
            return
        for col in range(n) :
            board[row] = col
            if col not in board[:row] :
                valid = True
                for k in range(row) :
                    if abs(row-k) == abs(col-board[k]) :
                        valid = False
                        break
                if valid :
                    backtracking(row+1)
    backtracking(0)

    return answer

print(solution(4))
```
