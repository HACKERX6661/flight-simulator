/**
 * Instanced vegetation and structures shared by the chunk streamer:
 *  - conifers (three species: alpine spruce, broad fir, wind-bent subalpine
 *    pine): a tapered trunk under stacked whorls of drooping, ragged boughs,
 *    vertex-coloured from deep interior shade to sunlit bough tips and
 *    per-instance tinted so no two stands look alike
 *  - broadleaf rainforest / coast canopy trees: a leaning trunk carrying a
 *    crown of lumpy leaf clumps
 *  - volcanic basalt spires (hexagonal columns)
 *  - megacity bridge arches (an extruded arch wall: two piers + deck, with a
 *    fly-through opening)
 * Geometries/materials are singletons; each chunk owns its InstancedMesh
 * wrappers so they can be removed independently when the chunk unloads.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;

/** Small deterministic PRNG for building geometry (never used per frame). */
function rngFrom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Flatten a geometry's index (needed before merging with non-indexed shapes). */
function flatten(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  return geo.index ? geo.toNonIndexed() : geo;
}

/**
 * Paint a vertex-colour attribute onto an indexed geometry, keeping its index
 * so smooth normals still work (the foliage relies on shared ring vertices).
 */
function paint(
  geo: THREE.BufferGeometry,
  fn: (x: number, y: number, z: number, nx: number, ny: number, nz: number) => [number, number, number]
): THREE.BufferGeometry {
  geo.deleteAttribute('uv');
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  const arr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const c = fn(pos.getX(i), pos.getY(i), pos.getZ(i), nor ? nor.getX(i) : 0, nor ? nor.getY(i) : 1, nor ? nor.getZ(i) : 0);
    arr[i * 3] = c[0];
    arr[i * 3 + 1] = c[1];
    arr[i * 3 + 2] = c[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

/** Mix two RGB triples (linear colour space). */
function mix3(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/* ————————————————————— Conifers ————————————————————— */

interface ConiferSpec {
  /** Overall tree height in metres (instances scale this). */
  height: number;
  trunkR: number;
  /** Radius of the lowest whorl. */
  baseR: number;
  /** Number of bough whorls from base to tip. */
  tiers: number;
  /** Radial boughs per whorl. */
  seg: number;
  /** How far the bough tips hang below the whorl's attach line. */
  droop: number;
  /** Random spread of bough length (0..0.4). */
  ragged: number;
  /** Fraction of the height that is bare trunk below the first whorl. */
  startFrac: number;
  seed: number;
}

/**
 * Build a conifer as a tapered trunk under stacked whorls. Each whorl is a
 * ring-to-ring skirt: a narrow collar hugging the trunk at the top and a wide
 * ragged rim of bough tips hanging below it. Alternate boughs are longer, and
 * every whorl is rotated by the golden angle so tips never stack in columns,
 * which gives the broken, stepped silhouette of a real spruce or fir rather
 * than a smooth toy cone.
 */
function buildConifer(spec: ConiferSpec): THREE.BufferGeometry {
  const { height, trunkR, baseR, tiers, seg, droop, ragged, startFrac, seed } = spec;
  const rng = rngFrom(seed);

  // Trunk: tapered, slightly darker toward the ground.
  const trunkH = height * 0.92;
  const trunk = new THREE.CylinderGeometry(trunkR * 0.22, trunkR, trunkH, 6, 2, true);
  trunk.translate(0, trunkH / 2, 0);
  paint(trunk, (_x, y) => {
    const k = Math.min(1, y / trunkH);
    return [0.09 - 0.04 * k, 0.06 - 0.026 * k, 0.04 - 0.016 * k];
  });

  // Foliage whorls: one indexed BufferGeometry for the whole crown so the
  // normals are smooth around each whorl and crisp between whorls.
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const y0 = height * startFrac;
  const span = height - y0;
  const DEEP: [number, number, number] = [0.02, 0.044, 0.03]; // crown interior
  const RIM0: [number, number, number] = [0.05, 0.105, 0.056]; // shaded lower boughs
  const RIM1: [number, number, number] = [0.1, 0.19, 0.082]; // fresh upper boughs
  const TIP: [number, number, number] = [0.17, 0.26, 0.1]; // sun-catching bough tips

  const addWhorl = (yb: number, tierH: number, R: number, rot: number, tf: number): void => {
    const apexY = yb + tierH;
    const innerR = R * 0.13;
    const base = pos.length / 3;
    // Collar ring hugging the trunk.
    for (let i = 0; i < seg; i++) {
      const a = rot + (i / seg) * TAU;
      pos.push(Math.cos(a) * innerR, apexY, Math.sin(a) * innerR);
      const c = mix3(DEEP, RIM0, 0.25 + 0.3 * tf);
      col.push(c[0], c[1], c[2]);
    }
    // Bough rim: alternating long/short tips, ragged length, drooping down.
    for (let i = 0; i < seg; i++) {
      const a = rot + (i / seg) * TAU;
      const long = i % 2 === 0;
      const r = R * (long ? 1.0 : 0.82) * (1 + (rng() - 0.5) * 2 * ragged);
      const drop = yb - tierH * droop * (0.45 + rng() * 0.9) * (long ? 1.12 : 0.66);
      pos.push(Math.cos(a) * r, drop, Math.sin(a) * r);
      // Per-bough colour: tips are lighter and a touch yellower, with jitter.
      const j = 0.8 + rng() * 0.34;
      const c = mix3(mix3(RIM0, RIM1, tf), TIP, (long ? 0.42 : 0.2) * (0.5 + 0.5 * tf) + rng() * 0.12);
      col.push(c[0] * j, c[1] * j, c[2] * j);
    }
    for (let i = 0; i < seg; i++) {
      const i0 = base + i;
      const i1 = base + ((i + 1) % seg);
      const r0 = base + seg + i;
      const r1 = base + seg + ((i + 1) % seg);
      idx.push(i0, r1, r0, i0, i1, r1);
    }
  };

  for (let t = 0; t < tiers; t++) {
    const f = t / tiers;
    const tf = t / Math.max(1, tiers - 1);
    // Whorls overlap by roughly half a step, so no trunk shows between them.
    const yb = y0 + span * f * 0.84;
    const tierH = (span / tiers) * (1.6 + 0.4 * f);
    const R = Math.max(baseR * 0.09, baseR * (1 - 0.9 * Math.pow((t + 0.18) / tiers, 0.92)) * (0.86 + rng() * 0.26));
    addWhorl(yb, tierH, R, seed * 0.7 + t * 2.39996 + (rng() - 0.5) * 0.5, tf);
  }
  // Leader: the pointed spire that finishes the crown.
  addWhorl(y0 + span * 0.9, span * 0.13, Math.max(baseR * 0.085, 0.16), seed + tiers * 2.39996, 1);

  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  foliage.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  foliage.setIndex(idx);
  foliage.computeVertexNormals();

  return mergeGeometries([trunk, foliage], false)!;
}

/* ————————————————————— Broadleaf canopy ————————————————————— */

/** A lumpy leaf clump: a low-poly sphere whose skin is pushed in and out. */
function leafClump(
  cx: number, cy: number, cz: number,
  rx: number, ry: number, rz: number,
  tone: number, rng: () => number
): THREE.BufferGeometry {
  const g = new THREE.SphereGeometry(1, 7, 5);
  const pos = g.getAttribute('position');
  const jit = 0.78 + rng() * 0.42;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    // Deterministic per-vertex lumpiness (same direction → same offset).
    const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
    const k = jit + (n - Math.floor(n) - 0.5) * 0.5;
    pos.setXYZ(i, cx + x * rx * k, cy + y * ry * k, cz + z * rz * k);
  }
  g.computeVertexNormals();
  return paint(g, (_px, _py, _pz, _nx, ny) => {
    // Upper skin catches the sun, underside sits in shade.
    const up = Math.min(1, Math.max(0, ny * 0.5 + 0.5));
    const c = mix3([0.022, 0.05, 0.024], [0.115, 0.21, 0.07], up * 0.85 + tone * 0.15);
    return [c[0] * tone * 1.25, c[1] * (0.9 + tone * 0.2), c[2] * (0.85 + tone * 0.5)];
  });
}

function buildBroadleafGeometry(): THREE.BufferGeometry {
  const rng = rngFrom(4471);
  const trunkH = 7.4;
  const trunk = new THREE.CylinderGeometry(0.2, 0.48, trunkH, 7, 3, true);
  trunk.translate(0, trunkH / 2, 0);
  // Slight lean so the trunk reads as a rainforest tree, not a pole.
  const tp = trunk.getAttribute('position');
  for (let i = 0; i < tp.count; i++) {
    const k = tp.getY(i) / trunkH;
    tp.setX(i, tp.getX(i) + k * k * 0.75);
    tp.setZ(i, tp.getZ(i) + k * k * 0.3);
  }
  trunk.computeVertexNormals();
  paint(trunk, (_x, y) => {
    const k = Math.min(1, y / trunkH);
    return [0.11 - 0.04 * k, 0.09 - 0.035 * k, 0.07 - 0.028 * k];
  });

  const parts: THREE.BufferGeometry[] = [trunk];
  // Crown: one big dome, a second smaller one, and side clumps around it.
  const clumps: [number, number, number, number, number, number][] = [
    [0.85, 9.3, 0.35, 3.0, 2.3, 2.9],
    [-1.6, 8.2, -0.8, 2.2, 1.8, 2.2],
    [2.6, 8.0, 0.9, 2.1, 1.7, 2.0],
    [0.4, 7.6, 2.3, 2.0, 1.6, 1.9],
    [0.9, 8.0, -2.2, 2.1, 1.7, 2.0],
    [0.9, 10.9, 0.3, 1.9, 1.4, 1.9]
  ];
  for (const [cx, cy, cz, rx, ry, rz] of clumps) parts.push(leafClump(cx, cy, cz, rx, ry, rz, 0.55 + rng() * 0.6, rng));

  const merged = mergeGeometries(parts.map(flatten), false)!;
  return merged;
}

function buildSpireGeometry(): THREE.BufferGeometry {
  // Hexagonal basalt column, pivot at the base.
  const g = new THREE.CylinderGeometry(0.82, 1.05, 1.0, 6, 1).translate(0, 0.5, 0);
  return g;
}

/** Unit bridge arch: 76 m span, 28 m tall, 44 m × 22 m fly-through opening, 9 m deep. Centred on X and Z, base at y = 0. */
function buildArchGeometry(): THREE.BufferGeometry {
  const S = new THREE.Shape();
  S.moveTo(-38, 0);
  S.lineTo(-38, 28);
  S.lineTo(38, 28);
  S.lineTo(38, 0);
  S.lineTo(22, 0);
  S.absarc(0, 0, 22, 0, Math.PI, false);
  S.lineTo(-38, 0);
  const geo = new THREE.ExtrudeGeometry(S, { depth: 9, bevelEnabled: false, curveSegments: 20 });
  geo.translate(0, 0, -4.5);
  geo.computeVertexNormals();
  return geo;
}

/** The three conifer species: 0 alpine spruce (tall, narrow), 1 fir (broad, full), 2 wind-bent subalpine pine (open, irregular). */
const CONIFER_SPECS: ConiferSpec[] = [
  { height: 13.5, trunkR: 0.27, baseR: 2.0, tiers: 8, seg: 9, droop: 0.26, ragged: 0.18, startFrac: 0.12, seed: 101 },
  { height: 11.2, trunkR: 0.34, baseR: 2.95, tiers: 7, seg: 10, droop: 0.22, ragged: 0.24, startFrac: 0.15, seed: 211 },
  { height: 9.4, trunkR: 0.25, baseR: 2.25, tiers: 5, seg: 8, droop: 0.16, ragged: 0.34, startFrac: 0.24, seed: 337 }
];

const _conifers: (THREE.BufferGeometry | null)[] = [null, null, null];
let _broadleaf: THREE.BufferGeometry | null = null;
let _spire: THREE.BufferGeometry | null = null;
let _arch: THREE.BufferGeometry | null = null;
let _pineMat: THREE.MeshLambertMaterial | null = null;
let _spireMat: THREE.MeshLambertMaterial | null = null;
let _archMat: THREE.MeshStandardMaterial | null = null;

export const CONIFER_VARIANTS = CONIFER_SPECS.length;

export function coniferGeometry(variant = 0): THREE.BufferGeometry {
  const v = ((variant % CONIFER_VARIANTS) + CONIFER_VARIANTS) % CONIFER_VARIANTS;
  return (_conifers[v] ??= buildConifer(CONIFER_SPECS[v]));
}
/** Default conifer geometry (alpine spruce) — kept as the generic pine accessor. */
export function pineGeometry(): THREE.BufferGeometry {
  return coniferGeometry(0);
}
export function broadleafGeometry(): THREE.BufferGeometry {
  return (_broadleaf ??= buildBroadleafGeometry());
}
export function spireGeometry(): THREE.BufferGeometry {
  return (_spire ??= buildSpireGeometry());
}
export function archGeometry(): THREE.BufferGeometry {
  return (_arch ??= buildArchGeometry());
}
/** True when `geo` is a shared singleton owned by this module (must not be disposed with a chunk). */
export function isSharedPropGeometry(geo: THREE.BufferGeometry): boolean {
  return (
    geo === _arch || geo === _spire || geo === _broadleaf || _conifers.includes(geo as THREE.BufferGeometry) || geo === pineGeometry() || geo === archGeometry() || geo === spireGeometry()
  );
}

/** Foliage material: vertex-coloured, lit from both sides so bough skirts seen from below stay solid. */
export function pineMaterial(): THREE.Material {
  return (_pineMat ??= new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    emissive: 0x06110a
  }));
}
export function spireMaterial(): THREE.Material {
  return (_spireMat ??= new THREE.MeshLambertMaterial({ color: 0x5d5156, emissive: 0x0e0c12 }));
}
export function archMaterial(): THREE.Material {
  return (_archMat ??= new THREE.MeshStandardMaterial({ color: 0x9c9992, roughness: 0.86, metalness: 0.05 }));
}

export interface InstanceItem {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rotY: number;
  rotX?: number;
  rotZ?: number;
  /** Optional sRGB hex tint multiplied with vertex colours (per-tree variation). */
  tint?: number;
}

const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _c = new THREE.Color();

export function makeInstances(geo: THREE.BufferGeometry, mat: THREE.Material, items: InstanceItem[], name: string): THREE.InstancedMesh | null {
  if (items.length === 0) return null;
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  let tinted = false;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    _p.set(it.x, it.y, it.z);
    _e.set(it.rotX ?? 0, it.rotY, it.rotZ ?? 0);
    _q.setFromEuler(_e);
    _s.set(it.sx, it.sy, it.sz);
    _m.compose(_p, _q, _s);
    mesh.setMatrixAt(i, _m);
    if (it.tint !== undefined) {
      tinted = true;
      _c.setHex(it.tint);
      mesh.setColorAt(i, _c);
    }
  }
  if (tinted) {
    // Entries without an explicit tint default to white (no change).
    for (let i = 0; i < items.length; i++) {
      if (items[i].tint === undefined) mesh.setColorAt(i, _c.setRGB(1, 1, 1));
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.name = name;
  mesh.matrixAutoUpdate = false;
  mesh.frustumCulled = false;
  return mesh;
}
