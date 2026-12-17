---
title: 1620. 나는야 포켓몬 마스터 이다솜
description: 피카피카
platform: Solved.ac
category: web
topic: algorithm
level: sliver 5
date: 2026-12-17
tags:
  - data Structure
link: https://acmicpc.net/problem/1620
draft: false
---

![](https://file.notion.com/f/f/10613bd4-9f1d-81e8-9319-000370f446bf/2d60c83a-19ff-4b81-a950-c6c19f8ece3c/image.png?table=block\&id=43813bd4-9f1d-80d7-b68c-ef64f06a45aa\&spaceId=10613bd4-9f1d-81e8-9319-000370f446bf\&expirationTimestamp=1797494400000\&signature=MNtH0U0rSZbNLzKkrjzVDLKa392e3ruVJDS6kwnIFuk)

### 난독 이슈

첫째 줄 : 포켓몬 개수 N, 내가 맞춰야 하는 문제의 개수 M & 100,000 ≥ n,m ≥ 1

둘째 줄 : N개의 줄에 포켓몬의 번호가 1인 포켓몬부터 N번 해당하는 포켓몬까지 한 줄에 하나씩 입력으로 들어온다. 첫 글자만 대문자 일부만 마지막이 대문자, 최대길이 20 최소 길이 2 그

셋째 줄 : 그만 쓰도록 하자

## 정리

* 입력데이터 : 먼저 N개의 포켓몬 이름이 1\~N까지 순서대로
* 질문(M) : 이후 M개의 질문이 들어온다 2가지 형태
  * 숫자 → 번호에 해당하는 이름 출력
  * 이름 → 번호 출력

### 아이디어

1. 단순 array만 쓴다? 뭐 숫자 찾는건 쉽지만 문자 찾는 경우 운 없으면 100,000까지 가야한다. 시간이 널널한가? 직감이 아니라고 해준다. 시간복잡도\[ 조회에 O(N), 질의 갯수 O(M) 합쳐서 O(NM)

   ![](https://file.notion.com/f/f/10613bd4-9f1d-81e8-9319-000370f446bf/6293eb7c-da9b-464d-8f5c-0a47d3433be4/image.png?table=block\&id=43813bd4-9f1d-801c-94b3-eb8888a8f006\&spaceId=10613bd4-9f1d-81e8-9319-000370f446bf\&expirationTimestamp=1797494400000\&signature=Y-WT2pVNR0oM322CBNqEv2tuMaicOnLr_03_jNWk2yg)

1) 뭔가 다른 구조가 있을것이다. 이름, 번호가 주어졌을 때 상수시간 안에 찾을 수 있는 자료구조가 필요하다.

   ![](https://file.notion.com/f/f/10613bd4-9f1d-81e8-9319-000370f446bf/7d29c08a-0e91-4f36-b7be-280d34d01fc5/image.png?table=block\&id=43813bd4-9f1d-80c4-838d-eb7ae1849ab3\&spaceId=10613bd4-9f1d-81e8-9319-000370f446bf\&expirationTimestamp=1797494400000\&signature=Tb__zDP_RrJqyaRE8zsqwg5HDmRsLTvvQIVHmN_5ts4)

파이썬을 쓸 예정이니 `dict` 를 사용하자

## 파이썬 `dict`

<https://wikidocs.net/16>

* key와 value를 한 쌍으로 저장하고 key를 이용하여 빠르게 값을 조회하는 자료형이다.
* 중괄호 안에 키:값 형태로 작성한다.
* key 규칙 : 중복 불가능, 변경 불가능한 자료형(문자열, 숫자, 튜플 등)만 사용 가능함
* value 규칙 : 리스트 딕셔너리 등 어떤 자료형이든 들어갈 수 있다.
  * 그러면 도감번호를 key, value 에 이름을 매칭하면 된다.

### 예제코드

```Python
# 1. 빈 딕셔너리 생성
items = {}

# 2. 데이터 삽입 (단어 -> 번호, 번호 -> 단어)
items["apple"] = "1"
items["1"] = "apple"

items["banana"] = "2"
items["2"] = "banana"

items["orange"] = "3"
items["3"] = "orange"

# 3. 데이터 조회
print(items["banana"])  # 출력: 2
print(items["1"])       # 출력: apple

# 4. 키 존재 여부 확인
if "grape" in items:
    print(items["grape"])
else:
    print("없는 단어입니다.")

```

## 구현

1. 입력
   1. sys를 쓰자 무식하게 들어가는게 많다.
2. 처리
   1. 앞에서 말 한 `dict`를 쓰자
3. 출력
   1. 리스트에 모은 다음에 하나로 출력하자

### 정답 코드

```Python
import sys

def dogam():
    input = sys.stdin.readline
    n,m = map(int, input().split())

    dogamdex = {}

    for i in range(1,n+1):
        name = input().rstrip() # 고마워요 자동완성
        str_i = str(i)

        dogamdex[name] = str_i
        dogamdex[str_i] = name

    results = []
    for _ in range(m):
        query = input().rstrip()
        results.append(dogamdex[query])  # 여담이지만 이 부분을 줄일 수 있지 않을까 싶다.

    sys.stdout.write("\n".join(results) + "\n")

dogam()

```

근데 이거 최적화가 가능하지 않을까?
