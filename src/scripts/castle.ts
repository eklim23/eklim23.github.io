import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { castleSlots, type Slot } from './castle-plan';

export interface BrickLink {
  href: string;
  title: string;
  meta: string;
  color: string;
}

interface Brick {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  link: BrickLink;
  start: number; // 내려오기 시작하는 시각(초)
}

// 실제 레고 비율(돌기 간격 8mm, 높이 9.6mm, 돌기 지름 4.8mm, 돌기 높이 1.7mm)
const PITCH = 1;
const HEIGHT = PITCH * 1.2;
const STUD_R = PITCH * 0.3;
const STUD_H = PITCH * 0.2125;

// 돌기: 윗면 모서리를 살짝 둥글린 원기둥.
// LatheGeometry 는 점 순서로 면 방향이 정해지므로 옆면은 아래→위, 윗면은 바깥→가운데 순서로 둔다.
function studGeometry() {
  const f = STUD_H * 0.25;
  const pts = [new THREE.Vector2(STUD_R, 0), new THREE.Vector2(STUD_R, STUD_H - f)];
  for (let i = 1; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push(new THREE.Vector2(STUD_R - f + Math.cos(a) * f, STUD_H - f + Math.sin(a) * f));
  }
  pts.push(new THREE.Vector2(0, STUD_H));
  return new THREE.LatheGeometry(pts, 20).toNonIndexed();
}

// 몸통 중심이 원점에 오도록 만든다.
function brickGeometry(w: number, d: number, stud: THREE.BufferGeometry) {
  const parts: THREE.BufferGeometry[] = [new RoundedBoxGeometry(w * PITCH, HEIGHT, d * PITCH, 3, PITCH * 0.05)];
  for (let i = 0; i < w; i++) {
    for (let j = 0; j < d; j++) {
      parts.push(stud.clone().translate((i - (w - 1) / 2) * PITCH, HEIGHT / 2 - 0.002, (j - (d - 1) / 2) * PITCH));
    }
  }
  return mergeGeometries(parts);
}

const center = (s: Slot) =>
  new THREE.Vector3((s.x + s.w / 2) * PITCH, s.y * HEIGHT + HEIGHT / 2, (s.z + s.d / 2) * PITCH);

const DROP = 6; // 블록이 내려오기 시작하는 높이
const FALL = 0.5; // 내려오는 시간(초)
const GAP = 0.05; // 다음 블록까지 간격(초)

export class Castle {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 300);
  private pivot = new THREE.Group();
  private bricks: Brick[] = [];
  private half = 8;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(9, 9);
  private pointerActive = false;
  private hovered: Brick | null = null;
  private visible = false;
  private started = -1;
  private clock = 0;
  private yaw = -0.6;
  private drag: { x: number; yaw: number; moved: boolean } | null = null;
  private frame = 0;
  private last = performance.now();
  private io: IntersectionObserver;
  private ro: ResizeObserver;

  constructor(
    private canvas: HTMLCanvasElement,
    links: BrickLink[],
    private opts: { reduced: boolean; onHover: (link: BrickLink | null) => void; onClick: (link: BrickLink) => void },
  ) {
    const small = matchMedia('(max-width: 720px)').matches;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !small;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const key = new THREE.DirectionalLight('#ffffff', 2.2);
    key.position.set(10, 24, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0005;
    // 성벽이 늘면 바닥판, 그림자 범위, 카메라 거리를 가장 바깥 성벽에 맞춘다
    const slots = castleSlots(links.length);
    this.half = Math.max(...slots.map((s) => Math.max(-s.x, s.x + s.w, -s.z, s.z + s.d)));
    const r = this.half + 6;
    Object.assign(key.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 40 + r * 2 });
    key.position.multiplyScalar(r / 14);
    this.scene.add(key);
    this.scene.add(this.pivot);

    // 바닥판(초록 베이스플레이트 대신 어두운 판)
    const base = new THREE.Mesh(
      new RoundedBoxGeometry(2 * this.half + 4, 0.4, 2 * this.half + 4, 2, 0.15),
      new THREE.MeshPhysicalMaterial({ color: '#2a2c36', roughness: 0.6 }),
    );
    base.position.y = -0.2;
    base.receiveShadow = true;
    this.pivot.add(base);

    const stud = studGeometry();
    const geos = new Map<string, THREE.BufferGeometry>();
    const geo = (s: Slot) => {
      const k = `${s.w}x${s.d}`;
      if (!geos.has(k)) geos.set(k, brickGeometry(s.w, s.d, stud));
      return geos.get(k)!;
    };

    // 글이 들어간 칸: 주제 색 블록
    const n = links.length;
    for (let i = 0; i < n; i++) {
      const mesh = new THREE.Mesh(
        geo(slots[i]),
        new THREE.MeshPhysicalMaterial({
          color: links[i].color,
          roughness: 0.3,
          clearcoat: 0.5,
          clearcoatRoughness: 0.1,
          envMapIntensity: 0.7,
        }),
      );
      mesh.position.copy(center(slots[i]));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.visible = false;
      mesh.userData.index = i;
      this.pivot.add(mesh);
      this.bricks.push({ mesh, link: links[i], start: i * GAP });
    }

    // 아직 비어 있는 칸: 앞으로 채워질 성의 윤곽만 흐리게
    const ghost = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.05, depthWrite: false });
    const edge = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.12 });
    const edges = new Map<string, THREE.EdgesGeometry>();
    for (const s of slots.slice(n)) {
      const k = `${s.w}x${s.d}`;
      if (!edges.has(k)) edges.set(k, new THREE.EdgesGeometry(new THREE.BoxGeometry(s.w * PITCH, HEIGHT, s.d * PITCH)));
      const box = new THREE.Mesh(new THREE.BoxGeometry(s.w * PITCH, HEIGHT, s.d * PITCH), ghost);
      box.position.copy(center(s));
      box.add(new THREE.LineSegments(edges.get(k)!, edge));
      this.pivot.add(box);
    }

    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    canvas.addEventListener('click', this.onClick);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), { threshold: 0.2 });
    this.io.observe(canvas);
    this.resize();
    this.frame = requestAnimationFrame(this.tick);
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // 성 전체(지름 약 26, 높이 약 15)가 들어오도록 거리를 잡는다. 세로 화면이면 더 물러난다.
    const dist = ((42 * (this.half + 4)) / 12) / Math.min(1, this.camera.aspect * 0.85);
    this.camera.position.set(0, dist * 0.55, dist);
    this.camera.lookAt(0, 4, 0);
    this.camera.updateProjectionMatrix();
  }

  private ndc(e: MouseEvent) {
    const r = this.canvas.getBoundingClientRect();
    return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }

  private pick(p: THREE.Vector2) {
    this.raycaster.setFromCamera(p, this.camera);
    const hit = this.raycaster.intersectObjects(
      this.bricks.filter((b) => b.mesh.visible).map((b) => b.mesh),
      false,
    )[0];
    return hit ? this.bricks[hit.object.userData.index] : null;
  }

  private onPointerMove = (e: PointerEvent) => {
    this.pointer.copy(this.ndc(e));
    this.pointerActive = true;
    if (this.drag) {
      const dx = e.clientX - this.drag.x;
      if (Math.abs(dx) > 4) this.drag.moved = true;
      this.yaw = this.drag.yaw + dx * 0.008;
    }
  };

  // 가로로 끌면 성을 돌린다. 세로 스크롤은 막지 않는다(canvas 의 touch-action: pan-y).
  private onPointerDown = (e: PointerEvent) => {
    this.drag = { x: e.clientX, yaw: this.yaw, moved: false };
  };

  private onPointerUp = () => {
    // click 이벤트가 끌기 여부를 볼 수 있도록 한 틱 뒤에 지운다
    setTimeout(() => (this.drag = null));
  };

  private onPointerLeave = () => {
    this.pointerActive = false;
    this.setHovered(null);
  };

  // 터치에서는 pointermove 없이 바로 click 이 오므로 누른 위치에서 다시 찾는다.
  private onClick = (e: MouseEvent) => {
    if (this.drag?.moved) return;
    const link = this.pick(this.ndc(e))?.link;
    if (link) this.opts.onClick(link);
  };

  private setHovered(b: Brick | null) {
    if (b === this.hovered) return;
    this.hovered?.mesh.material.emissive.set('#000000');
    this.hovered = b;
    b?.mesh.material.emissive.set('#ffffff').multiplyScalar(0.25);
    this.opts.onHover(b?.link ?? null);
  }

  private tick = () => {
    this.frame = requestAnimationFrame(this.tick);
    const now = performance.now();
    const dt = Math.min((now - this.last) / 1000, 1 / 20);
    this.last = now;
    if (!this.visible) return;
    this.clock += dt;
    if (this.started < 0) this.started = this.opts.reduced ? -1e9 : this.clock;

    // 화면에 보이기 시작하면 오래된 글부터 하나씩 제자리로 내려온다
    const t = this.clock - this.started;
    for (const b of this.bricks) {
      const p = Math.min(Math.max((t - b.start) / FALL, 0), 1);
      b.mesh.visible = t >= b.start;
      const target = b.mesh.userData.y ?? (b.mesh.userData.y = b.mesh.position.y);
      b.mesh.position.y = target + DROP * (1 - p) ** 3;
    }

    // 끌고 있지 않으면 천천히 돈다
    if (!this.drag && !this.opts.reduced) this.yaw += dt * 0.08;
    this.pivot.rotation.y = this.yaw;

    if (this.pointerActive && !this.drag?.moved) {
      const hit = this.pick(this.pointer);
      this.setHovered(hit);
    }

    this.renderer.render(this.scene, this.camera);
  };

  destroy() {
    cancelAnimationFrame(this.frame);
    this.io.disconnect();
    this.ro.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('click', this.onClick);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose());
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
