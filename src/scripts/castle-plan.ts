export const HALF = 8; // 성벽 바깥 둘레의 절반(돌기 수)
const TOWER = 4; // 모서리 탑 한 변
const WALL_H = 5; // 성벽 층수
const TOWER_H = 8;
const KEEP_H = 11;
const GATE_H = 2; // 짝수여야 위층 2x4 가 문 양쪽 기둥에 걸친다

// 성 설계도의 칸 하나. x, z 는 돌기 단위 왼쪽 앞 모서리, y 는 층, w·d 는 가로·세로 돌기 수
export interface Slot {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
}

/**
 * 성 설계도. 글이 늘면 이 순서대로 칸이 채워진다.
 * 같은 층을 성 전체에 먼저 깔고 다음 층으로 올라가서, 글이 적을 때도 성 모양이 고르게 드러난다.
 */
export function castleSlots(count = 0): Slot[] {
  // 성이 다 지어진 뒤에도 글이 늘면 본성을 더 높인다
  for (let keepH = KEEP_H; ; keepH++) {
    const slots = build(keepH);
    if (slots.length >= count) return slots;
  }
}

function build(KEEP_H: number): Slot[] {
  const slots: Slot[] = [];
  const top = Math.max(WALL_H, TOWER_H, KEEP_H) + 1;

  // 탑(4x4): 층마다 2x4 두 개를 방향을 바꿔 엇갈려 쌓는다
  const tower = (x: number, z: number, y: number) =>
    y % 2 === 0
      ? [{ x, y, z, w: 4, d: 2 }, { x, y, z: z + 2, w: 4, d: 2 }]
      : [{ x, y, z, w: 2, d: 4 }, { x: x + 2, y, z, w: 2, d: 4 }];
  // 탑 꼭대기 네 모서리의 총안(2x2)
  const crown = (x: number, z: number, y: number) => [
    { x, y, z, w: 2, d: 2 },
    { x: x + 2, y, z: z + 2, w: 2, d: 2 },
    { x: x + 2, y, z, w: 2, d: 2 },
    { x, y, z: z + 2, w: 2, d: 2 },
  ];
  const corners: [number, number][] = [
    [-HALF, -HALF],
    [HALF - TOWER, -HALF],
    [-HALF, HALF - TOWER],
    [HALF - TOWER, HALF - TOWER],
  ];

  // 탑 사이 성벽(길이 8, 두께 2). along 은 벽이 뻗는 방향
  const span = 2 * HALF - 2 * TOWER;
  const walls = [
    { along: 'x', x: -HALF + TOWER, z: HALF - 2, gate: true }, // 앞(카메라 쪽) 성벽에 성문
    { along: 'x', x: -HALF + TOWER, z: -HALF, gate: false },
    { along: 'z', x: -HALF, z: -HALF + TOWER, gate: false },
    { along: 'z', x: HALF - 2, z: -HALF + TOWER, gate: false },
  ] as const;
  const wallLayer = (wall: (typeof walls)[number], y: number) => {
    // 짝수 층은 4+4, 홀수 층은 2+4+2 로 쌓아 이음매를 엇갈린다
    let pieces = y % 2 === 0 ? [[0, 4], [4, 4]] : [[0, 2], [2, 4], [6, 2]];
    // 성문: 아래 몇 층은 가운데 4칸을 비운다
    if (wall.gate && y < GATE_H) pieces = [[0, 2], [span - 2, 2]];
    return pieces.map(([o, len]) =>
      wall.along === 'x'
        ? { x: wall.x + o, y, z: wall.z, w: len, d: 2 }
        : { x: wall.x, y, z: wall.z + o, w: 2, d: len },
    );
  };
  // 성벽 위 총안: 2칸 쌓고 2칸 비우기
  const battlement = (wall: (typeof walls)[number], y: number) =>
    [0, 4].map((o) =>
      wall.along === 'x' ? { x: wall.x + o + 1, y, z: wall.z, w: 2, d: 2 } : { x: wall.x, y, z: wall.z + o + 1, w: 2, d: 2 },
    );

  for (let y = 0; y < top; y++) {
    const layer: Slot[] = [];
    for (const [x, z] of corners) {
      if (y < TOWER_H) layer.push(...tower(x, z, y));
      else if (y === TOWER_H) layer.push(...crown(x, z, y));
    }
    for (const wall of walls) {
      if (y < WALL_H) layer.push(...wallLayer(wall, y));
      else if (y === WALL_H) layer.push(...battlement(wall, y));
    }
    // 가운데 본성(4x4), 뒤쪽으로 조금 물려 성문에서 보이게 한다
    if (y < KEEP_H) layer.push(...tower(-2, -3, y));
    else if (y === KEEP_H) layer.push(...crown(-2, -3, y));
    // 같은 층 안에서는 앞쪽부터 빙 둘러 채운다
    layer.sort((a, b) => angle(a) - angle(b));
    slots.push(...layer);
  }
  return slots;
}

function angle(s: Slot) {
  return (Math.atan2(s.x + s.w / 2, s.z + s.d / 2) + Math.PI * 2.5) % (Math.PI * 2);
}
