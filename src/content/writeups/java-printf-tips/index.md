---
title: "자바 tip"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2022-12-20
tags: [자바, printf]
link:
series: java
stage: seedling
draft: false
---

- .java 파일을 복사하고 싶을때, —.java로 끝나는 파일을 copy로 우클릭해서 paste하면 복사본이 생성된다.
- 참조형 변수는 “객체의 주소를 저장하기 위해서” 사용된다.

- 두 값이 다른 이유는 밑에꺼는 뒷자리에서 반올림을 하기 때문에 7이 아닌 8이다.
- flaot는 소수점 . 까지 포함해서 정밀도가 7자리 이므로, 그 이외의 값은 정확하지 않다. 따라서 위의 값 %f는 6자리(소수점 제외)만 출력하기 때문에, 123.456 의 뒷자리 숫자들은 의미없는 숫자들이다.(87) → 정밀도를 높이기 위해서는 자료형을 float에서 double로 바꿔준다!!! \*참고로 double 타입의 정밀도는 15자리이다. (소수점 . 자리까지 포함)

줄바꿈은 \\n , %n으로 바꿀 수 있다. ex)system.out.printf(”%d %n”, 15); or system.out.printf(”%d \\n”, 15);

- %o %x에 접두사 #을 붙이면 08 0x8처럼 생략된 8진수, 16진수 표기를 프린트할 수 있다.

System.out.printf("%s", Integer.toBinaryString(15)); //1111 2진수를 따로 출력해주는 문자가 없어서 integer.toBinaryString 함수로 대체한다.

- %e는 실수를 지수형태로 변환해서 보여준다. ex) 123.456789 // 1.2345678e+02

- %g는 소수점 .자리까지 포함해서 7자리를 실수를 간략화해서 보여준다.(float 일때는 굳이 안써도 될듯 → float 또한, . 소수점 자리까지 포함해서 7자리이기 때문!!!)

- 왼쪽 정렬은 -다 %-5d

- 문자열에서 지시자를 쓸 때, .8을 %s 앞에 붙이면, 8글자만 부분적으로 출력하란 의미이다.

%.10s 는 문자열을 10개로 잘라 일부분만을 보여준다.
