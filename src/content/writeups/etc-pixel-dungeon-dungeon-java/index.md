---
title: "Dungeon.java"
description:
platform: Study Notes
category: misc
topic: etc
level:
date: 2025-08-24
tags: [게임 분석, 픽셀던전]
link:
series: misc
stage: seedling
draft: false
---

```javascript
/*
 * Pixel Dungeon
 * Copyright (C) 2012-2015 Oleg Dolya
 *
 * Shattered Pixel Dungeon
 * Copyright (C) 2014-2023 Evan Debenham
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>
 */
```

### 코드 설명

```java
public static enum LimitedDrops {

}
```

### 기능 함수

- LimitedDrops

  - 생성이 제한된 항목의 열거형, 생성된 항목 수 등을 기록한다.
  - 개별 번호로 사용될 수 있는 모든 것들이 있을 수 있지만, 이는 반복을 허용하며 번들링 또는 초기화에 더 적합합니다.(이게 뭔 소리인지 모르겠네영)
    - limited world drop

      | limited world drops | 설명 |
      | --- | --- |
      | STRENGTH\_POOTIONS | 힘 포션 |
      | UPGRADE\_SCROLLS | 스크롤 업데이트? |
      | ARCANE\_STYLI | |
      | ENCH\_STONE | |
      | TRINKMET\_CATA | |
      | LAB\_ROOM | 실험실 |

    - Health potion sources(적들 체력 함수)

      | | |
      | --- | --- |
      | SWARM\_HP | |
      | NECRO\_HP | |
      | BAT\_HP | |
      | WARLOCK\_HP | |
      | COOKING\_HP | |
      | BLANDFRUIT\_SEED | |

- alchemy

  - 연금술
  - 악마 생성기의 생성률은 이미 제한되어 있어, 체력 저하를 제한할 필요가 없다.

    | alchemy | 설명 |
    | --- | --- |
    | SWARM\_HP | |
    | NECRO\_HP | |
    | BAT\_HP | |
    | WARLOCK\_HP | |
