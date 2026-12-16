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
 * 성이 다 차면 바깥에 한 겹 더 큰 성벽과 탑을 두른다(둘레 절반이 8씩 커진다).
 */
export function castleSlots(count = 0): Slot[] {
  const slots: Slot[] = [];
  for (let k = 0; ; k++) {
    slots.push(...ring(HALF + RING_GAP * k, k === 0));
    if (slots.length >= count) return slots;
  }
}

// 4의 배수여야 성문 위 2x4 가 문 양쪽에 걸친다
const RING_GAP = 8;

function ring(half: number, keep: boolean): Slot[] {
  const slots: Slot[] = [];
  const top = Math.max(WALL_H, TOWER_H, keep ? KEEP_H : 0) + 1;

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
    [-half, -half],
    [half - TOWER, -half],
    [-half, half - TOWER],
    [half - TOWER, half - TOWER],
  ];

  // 탑 사이 성벽(두께 2). along 은 벽이 뻗는 방향
  const span = 2 * half - 2 * TOWER;
  const walls = [
    { along: 'x', x: -half + TOWER, z: half - 2, gate: true }, // 앞(카메라 쪽) 성벽에 성문
    { along: 'x', x: -half + TOWER, z: -half, gate: false },
    { along: 'z', x: -half, z: -half + TOWER, gate: false },
    { along: 'z', x: half - 2, z: -half + TOWER, gate: false },
  ] as const;
  // from~to 를 4칸 블록으로 채운다. 홀수 층은 2칸으로 시작해 아래층과 이음매를 엇갈린다
  const fill = (from: number, to: number, odd: boolean) => {
    const out: number[][] = [];
    let o = from;
    if (odd) out.push([o, 2]), (o += 2);
    for (; to - o >= 4; o += 4) out.push([o, 4]);
    if (to > o) out.push([o, to - o]);
    return out;
  };
  const wallLayer = (wall: (typeof walls)[number], y: number) => {
    const odd = y % 2 === 1;
    // 성문: 아래 몇 층은 가운데 4칸을 비운다
    const pieces =
      wall.gate && y < GATE_H
        ? [...fill(0, span / 2 - 2, odd), ...fill(span / 2 + 2, span, odd)]
        : fill(0, span, odd);
    return pieces.map(([o, len]) =>
      wall.along === 'x'
        ? { x: wall.x + o, y, z: wall.z, w: len, d: 2 }
        : { x: wall.x, y, z: wall.z + o, w: 2, d: len },
    );
  };
  // 성벽 위 총안: 2칸 쌓고 2칸 비우기
  const battlement = (wall: (typeof walls)[number], y: number) => {
    const out: Slot[] = [];
    for (let o = 1; o + 2 <= span - 1; o += 4)
      out.push(wall.along === 'x' ? { x: wall.x + o, y, z: wall.z, w: 2, d: 2 } : { x: wall.x, y, z: wall.z + o, w: 2, d: 2 });
    return out;
  };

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
    if (keep && y < KEEP_H) layer.push(...tower(-2, -3, y));
    else if (keep && y === KEEP_H) layer.push(...crown(-2, -3, y));
    // 같은 층 안에서는 앞쪽부터 빙 둘러 채운다
    layer.sort((a, b) => angle(a) - angle(b));
    slots.push(...layer);
  }
  return slots;
}

function angle(s: Slot) {
  return (Math.atan2(s.x + s.w / 2, s.z + s.d / 2) + Math.PI * 2.5) % (Math.PI * 2);
}
