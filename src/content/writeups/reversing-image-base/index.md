---
title: "Image base"
description:
platform: Study Notes
category: rev
topic: ctf
level:
date: 2026-07-19
tags: [Image Base, RVA, VA, File Offset, PE, ASLR]
link:
series: ctf
stage: seedling
draft: false
---

**분류:** Reverse Engineering / PE 구조

**태그:** `Image Base` `RVA` `VA` `File Offset` `PE` `ASLR`

> 핵심 요약
>
> **RVA는 모듈 시작점부터의 거리**, **VA는 실제 메모리 주소**, **File Offset은 파일 안에서의 위치**다.

---

## 1. 주소 관련 용어

| 용어 | 의미 | 기준점 |
| --- | --- | --- |
| Image Base | 실행 파일이 메모리에 로드되는 시작 주소 | 모듈 시작 |
| Preferred Image Base | PE 헤더에 기록된 희망 로드 주소 | PE Optional Header |
| Actual Image Base | 실행 시 실제로 배치된 주소 | 런타임 메모리 |
| RVA | Image Base로부터 떨어진 거리 | 메모리 이미지 |
| VA | 프로세스에서 사용하는 실제 가상주소 | 프로세스 주소 공간 |
| File Offset | 파일 시작부터 떨어진 거리 | 디스크 파일 |
| Memory Offset | 보통 모듈 시작점으로부터의 거리 | 문맥에 따라 RVA와 동일 |

---

## 2. Image Base

Image Base는 실행 파일이나 DLL이 메모리에 로드되는 시작 주소다.

예를 들어 다음과 같다고 가정한다.

```txt
Image Base = 0x140000000
```

모듈 내부 코드의 RVA가 `0x1234`라면 실제 메모리 주소는 다음과 같다.

```txt
0x140000000 + 0x1234 = 0x140001234
```

### Preferred Base와 Actual Base

PE 헤더에는 프로그램이 로드되기를 원하는 `Preferred Image Base`가 기록되어 있다.

하지만 ASLR이나 주소 충돌 때문에 실제 주소가 달라질 수 있다.

```txt
Preferred Image Base = 0x140000000
Actual Image Base    = 0x7FF700000000
RVA                  = 0x1234
```

실제 런타임 주소는 반드시 `Actual Image Base`를 사용한다.

```txt
Runtime VA = 0x7FF700000000 + 0x1234
           = 0x7FF700001234
```

> 정적 분석에서는 PE 헤더의 Image Base를 자주 사용하지만, 디버깅 중에는 디버거에 표시된 실제 모듈 Base를 확인해야 한다.

---

## 3. RVA와 VA

### RVA: Relative Virtual Address

Image Base를 기준으로 한 상대적인 위치다.

```txt
RVA = VA - Image Base
```

### VA: Virtual Address

프로세스 메모리에서 사용하는 절대적인 가상주소다.

```txt
VA = Image Base + RVA
```

### 예제

```txt
Image Base = 0x00400000
RVA        = 0x00001234
```

```txt
VA = 0x00400000 + 0x1234
   = 0x00401234
```

반대로 계산하면 다음과 같다.

```txt
RVA = 0x00401234 - 0x00400000
    = 0x1234
```

---

## 4. 메모리 오프셋

“메모리 오프셋”은 정식 PE 필드명이라기보다 문맥에 따라 사용되는 표현이다.

일반적으로 다음 의미로 사용된다.

```txt
Memory Offset = 현재 주소 - 모듈 시작 주소
```

따라서 모듈 내부 주소를 기준으로 한다면 사실상 RVA와 같다.

```txt
Module Base    = 0x7FF700000000
Current VA     = 0x7FF700001234

Memory Offset  = 0x1234
RVA            = 0x1234
```

치트 엔진이나 디버거에서는 다음처럼 표현할 수 있다.

```txt
example.exe + 0x1234
```

이는 다음 주소를 의미한다.

```txt
Actual Module Base + 0x1234
```

ASLR로 모듈 Base가 바뀌더라도 모듈의 구조가 동일하다면 `+0x1234`라는 상대 위치는 대체로 유지된다.

---

## 5. File Offset

File Offset은 디스크에 저장된 파일의 시작점부터 특정 데이터까지 떨어진 거리다.

```txt
File Offset = 파일 내부 위치
```

RVA는 메모리에 매핑된 후의 위치이고, File Offset은 디스크 파일 안의 위치이므로 일반적으로 값이 다르다.

그 이유는 PE가 다음 두 가지 정렬 기준을 사용하기 때문이다.

- `SectionAlignment`: 메모리에서 섹션을 정렬하는 기준
- `FileAlignment`: 파일에서 섹션을 정렬하는 기준

---

## 6. RVA → File Offset 변환

먼저 해당 RVA가 어느 섹션에 포함되는지 찾는다.

섹션 헤더에서 사용하는 값은 다음과 같다.

| 필드 | 의미 |
| --- | --- |
| `VirtualAddress` | 섹션이 메모리에서 시작하는 RVA |
| `VirtualSize` | 메모리에서 섹션이 차지하는 크기 |
| `PointerToRawData` | 파일에서 섹션이 시작하는 위치 |
| `SizeOfRawData` | 파일에 실제 저장된 섹션 크기 |

변환 공식은 다음과 같다.

```txt
File Offset
= RVA - Section.VirtualAddress
  + Section.PointerToRawData
```

### 예제

```txt
.text VirtualAddress    = 0x1000
.text PointerToRawData  = 0x0400
Target RVA              = 0x1234
```

계산:

```txt
섹션 내부 오프셋 = 0x1234 - 0x1000
                 = 0x0234

File Offset = 0x0400 + 0x0234
            = 0x0634
```

따라서 다음 위치들은 같은 데이터를 가리킨다.

```txt
RVA         = 0x1234
File Offset = 0x0634
```

---

## 7. File Offset → RVA 변환

반대 변환 공식은 다음과 같다.

```txt
RVA
= File Offset - Section.PointerToRawData
  + Section.VirtualAddress
```

### 예제

```txt
.text PointerToRawData = 0x0400
.text VirtualAddress   = 0x1000
File Offset            = 0x0634
```

```txt
RVA = 0x0634 - 0x0400 + 0x1000
    = 0x1234
```

VA까지 구한다면 다음과 같다.

```txt
Image Base = 0x140000000

VA = 0x140000000 + 0x1234
   = 0x140001234
```

---

## 8. 전체 변환 예시

### 주어진 값

```txt
Actual Image Base          = 0x140000000

.text VirtualAddress       = 0x1000
.text VirtualSize          = 0x3000
.text PointerToRawData     = 0x0400
.text SizeOfRawData        = 0x2E00

Target RVA                 = 0x1234
```

### RVA → VA

```txt
VA = Image Base + RVA
   = 0x140000000 + 0x1234
   = 0x140001234
```

### RVA → File Offset

```txt
File Offset
= 0x1234 - 0x1000 + 0x0400
= 0x0634
```

### 최종 대응 관계

| 표현 | 값 |
| --- | --- |
| Memory Offset | `0x1234` |
| RVA | `0x1234` |
| VA | `0x140001234` |
| File Offset | `0x0634` |
| 디버거식 표현 | `example.exe+1234` |

---

## 9. 변환할 수 없는 경우

### 메모리에만 존재하는 영역

`VirtualSize`가 `SizeOfRawData`보다 크면 섹션 뒷부분은 로드 과정에서 메모리에만 생성될 수 있다.

```txt
VirtualSize   = 0x3000
SizeOfRawData = 0x2000
```

이 경우 마지막 `0x1000` 바이트는 파일에 대응되는 데이터가 없을 수 있다.

대표적인 예가 초기화되지 않은 전역 변수가 저장되는 `.bss` 영역이다.

> 모든 RVA에 File Offset이 존재하는 것은 아니다.

### 파일에만 존재하는 영역

PE의 마지막 섹션 뒤에 붙은 Overlay 데이터는 파일에는 존재하지만 메모리 이미지에 일반 섹션으로 매핑되지 않을 수 있다.

> 모든 File Offset에 RVA가 존재하는 것도 아니다.

### PE 헤더 영역

RVA가 `SizeOfHeaders`보다 작은 헤더 범위에서는 보통 다음처럼 직접 대응한다.

```txt
File Offset ≈ RVA
```

단, 파일이 변조되었거나 비정상적인 구조라면 별도 확인이 필요하다.

---

## 10. 자주 하는 실수

### Preferred Image Base를 런타임 주소 계산에 사용

ASLR이 적용되었다면 PE 헤더의 Image Base와 실제 로드 주소가 다를 수 있다.

```txt
올바른 런타임 VA = Actual Module Base + RVA
```

### RVA를 곧바로 File Offset으로 사용

```txt
잘못된 가정: File Offset = RVA
```

헤더 영역을 제외하면 보통 섹션 정보를 이용해 변환해야 한다.

### 모든 메모리 주소가 파일에 있다고 생각

스택, 힙, `.bss`, 동적 할당 데이터, 압축 해제된 코드 등은 원본 파일에 직접 대응되는 위치가 없을 수 있다.

### 섹션을 확인하지 않고 공식 적용

RVA와 File Offset을 변환할 때는 반드시 대상이 속한 섹션의 필드를 사용해야 한다.

---

## 11. 암기용 공식

```txt
VA = Actual Image Base + RVA

RVA = VA - Actual Image Base

File Offset
= RVA - Section VirtualAddress
  + PointerToRawData

RVA
= File Offset - PointerToRawData
  + Section VirtualAddress
```

> 한 줄 암기
>
> **메모리는 Image Base + RVA, 파일은 Raw 시작점 + 섹션 내부 거리.**
