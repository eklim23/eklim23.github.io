---
title: "C 자료형과 입출력, 조건문"
description: "sizeof로 크기를 확인하고 두 정수를 읽어 비교하는 예제를 정리한다."
date: 2026-12-11
platform: "Study Notes"
category: misc
topic: dev
tags: ["C","프로그래밍 기초"]
series: c-os
stage: evergreen
draft: false
---

C를 처음 연습할 때는 값의 종류, 그 값을 읽고 쓰는 형식, 값에 따라 실행할 분기를 한 프로그램에서 확인해 볼 수 있다.

## 자료형의 크기

`int`는 정수, `float`와 `double`은 부동소수점 수, `char`는 문자를 표현할 때 사용한다. `sizeof` 연산자가 돌려주는 크기의 단위는 C의 바이트다. `sizeof(char)`는 1이고 `int`, `float`, `double`의 크기는 구현에 따라 달라질 수 있다.

```c
#include <stdio.h>

int main(void)
{
    printf("int: %zu bytes\n", sizeof(int));
    printf("char: %zu bytes\n", sizeof(char));
    printf("float: %zu bytes\n", sizeof(float));
    printf("double: %zu bytes\n", sizeof(double));
    return 0;
}
```

`sizeof`의 결과는 `size_t` 타입이므로 `printf`에서 `%zu`로 출력한다.

## 두 정수를 읽고 비교하기

```c
#include <stdio.h>

int main(void)
{
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) {
        fputs("정수를 두 개 입력하세요.\n", stderr);
        return 1;
    }

    if (a > b) {
        puts("첫 번째 수가 더 큽니다.");
    } else if (a < b) {
        puts("두 번째 수가 더 큽니다.");
    } else {
        puts("두 수가 같습니다.");
    }
    return 0;
}
```

예제는 `int` 범위에 들어오는 정수 두 개를 입력으로 받는다. `scanf`가 값을 저장할 변수의 주소를 `&a`와 `&b`로 전달한다. 반환값 2는 두 값을 모두 읽었다는 뜻이다.

부동소수점 입력을 연습할 때 `scanf`는 `float *`에 `%f`, `double *`에 `%lf`를 사용한다. `printf`에 전달되는 `float` 값은 `double`로 승격되므로 두 값 모두 `%f`로 출력할 수 있다.
