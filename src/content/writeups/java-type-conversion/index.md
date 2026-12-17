---
title: "자바 - 타입 간의 변환"
description:
platform: Study Notes
category: misc
topic: dev
level:
date: 2023-04-13
tags: [자바, 형변환]
link:
series: java
stage: seedling
draft: false
---

- 타입이 다른 형태를 더하면 왼쪽 거를 기준으로 오른쪽의 것도 타입이 변환된다.

ex) system.out.println(”3” + 1);  // 문자 3에 숫자 1을 더하면 숫자 1이 문자 3으로 변해서 “3” + “1” 31이 출력된다.

```java
public class Hello {
	
		public static void main(String[] args) {
			String str = "3";
	
			System.out.println(str.charAt(0) - '0');
			/*
			 문자열 "3"이 str.charAt(0)을 만나면 문자 '3'으로 바뀐다
			 거기서 문자 0을 뺴면 숫자 3으로 바꿔준다
			 */
			System.out.println('3'-'0'+ 1);
			/*
			 문자열 3에서 문자열 0을 빼면 숫자 3으로 바뀌고 1을 더하면 4가 된다.
			 만약 문자열 3에서 1을 빼면 아스키코드로 인식되서 숫자 3이 아닌, 문자 3으로 인식된다.
			 */
			System.out.println(Integer.parseInt("3") + 1);
			/*
			 Integer.parseInt("") : 문자열을 숫자로 변환해준다
			 */
			System.out.println("3" + 1);
			/*
			 문자열 3에다가 숫자 1을 더하면, 숫자 1이 문자열 1로 변하여 "3" + "1"이 되어
			 31이 나온다
			 */
			System.out.println(3 + '0');
			/*
			 숫자 3에다가 문자 0을 더하면, 문자 0이 숫자 48로 바꾸게 되어 51이 된다.
			 */
		}
}
```
