/**
 * Seamless chunk streamer.
 *
 * A 5×5 ring of world-space chunks follows the jet (Chebyshev radius 2, with
 * radius 1 at the near LOD). Each chunk:
 *   1. samples biome weights + blended raw relief on its grid,
 *   2. runs droplet-based hydraulic erosion on that heightmap (strength scaled
 *      by biome so alpine rock carves, city basins barely move),
 *   3. bakes normals, slope/flow/erosion splat weights, lava glow and biome
 *      masks into vertex attributes,
 *   4. spawns props: pines, basalt spires and — where the megacity weight is
 *      high — interior-mapped towers and bridge arches, with collision boxes.
 * New chunks are generated from a time-budgeted queue so flying never stalls.
 */
import * as THREE from 'three';
import { clamp, fbm, hash2, mulberry32, smoothstep } from '../core/noise';
import { weightsAt, rawHeightWithWeights, lavaGlowAt, pineDensityAt, coastPineDensityAt, jungleDensityAt, spireDensityAt, applyLandingFlatten, landingCoreAt, nearLandingArea, Biome, BIOME_COUNT, RAW_FNS } from './field';
import { erodeChunkGrid } from '../terrain/erosion';
import { archGeometry, archMaterial, broadleafGeometry, coniferGeometry, CONIFER_VARIANTS, isSharedPropGeometry, makeInstances, pineMaterial, spireGeometry, spireMaterial, type InstanceItem } from './props';

export const CHUNK_SIZE = 1024;
const NEAR_SEG = 64;
const FAR_SEG = 32;
const NEAR_RADIUS = 1;
const VIEW_RADIUS = 6; // 13×13 chunks → ~6.6 km of terrain visible in every direction
const DROPLETS_NEAR = 24000;
const DROPLETS_FAR = 4000;
const BLOCK = 64;

const TOWER_TINTS = [0x7c8490, 0x8f949c, 0x666d7a, 0x87828c, 0x9aa2ab, 0x505966, 0x3c4a5c, 0x706a78];

interface ChunkRecord {
  key: string;
  cx: number;
  cz: number;
  lod: number;
  group: THREE.Group;
  heights: Float32Array;
  n: number;
  cell: number;
  ox: number;
  oz: number;
  minH: number;
  maxH: number;
  /** Flat collision boxes [minx,miny,minz,maxx,maxy,maxz]*k. Built at every LOD. */
  boxes: number[];
  ownedGeometries: THREE.BufferGeometry[];
}

export interface ChunkStats {
  chunks: number;
  queued: number;
  lastGenMs: number;
  totalGen: number;
}

/**
 * Altitude (m MSL) of the alpine snow line at (x, z): noisy around ~700 m.
 * Above it alpine terrain turns to snow (and pines stop); below it the slopes
 * stay green meadow, rock and scree, so peaks read as peaks instead of one
 * flat white sheet. The glacier sheet and arctic islands are snowbound
 * separately down to sea level.
 */
export function alpineSnowLine(x: number, z: number): number {
  return 700 + (fbm(x * 0.006 + 1.7, z * 0.006 - 4.2, 2, 401) - 0.5) * 180;
}

const W = new Float32Array(BIOME_COUNT);
/** Erosion susceptibility per biome, in Biome order (alpine carves most, city concrete barely moves). */
const EROSION_STRENGTH = [1.0, 0.03, 0.55, 0.3, 0.35, 0.15, 0.25, 0.6, 0.35];

export class WorldStreamer {
  readonly group = new THREE.Group();
  readonly stats: ChunkStats = { chunks: 0, queued: 0, lastGenMs: 0, totalGen: 0 };
  private readonly chunks = new Map<string, ChunkRecord>();
  private readonly boxCells = new Map<string, number[]>();
  private readonly queue: { cx: number; cz: number; lod: number; dist: number }[] = [];
  private readonly pending = new Set<string>();
  private lastCx = Number.NaN;
  private lastCz = Number.NaN;

  constructor(
    private readonly terrainMat: THREE.Material,
    private readonly cityMat: THREE.Material
  ) {
    this.group.name = 'world-streamer';
  }

  private static chunkKey(cx: number, cz: number, lod: number): string {
    return `${cx},${cz},${lod}`;
  }

  /** Synchronously build the chunks around (px, pz) and queue the rest. */
  prewarm(px: number, pz: number): void {
    const cx = Math.floor(px / CHUNK_SIZE);
    const cz = Math.floor(pz / CHUNK_SIZE);
    for (let dz = -VIEW_RADIUS; dz <= VIEW_RADIUS; dz++) {
      for (let dx = -VIEW_RADIUS; dx <= VIEW_RADIUS; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dz));
        const lod = d <= NEAR_RADIUS ? 0 : 1;
        const key = WorldStreamer.chunkKey(cx + dx, cz + dz, lod);
        if (this.chunks.has(key)) continue;
        if (d <= NEAR_RADIUS) this.buildChunk(cx + dx, cz + dz, lod);
        else this.enqueue(cx + dx, cz + dz, lod, d);
      }
    }
    this.lastCx = cx;
    this.lastCz = cz;
  }

  private enqueue(cx: number, cz: number, lod: number, dist: number): void {
    const key = WorldStreamer.chunkKey(cx, cz, lod);
    if (this.pending.has(key)) return;
    this.pending.add(key);
    this.queue.push({ cx, cz, lod, dist });
  }

  /** Call every frame with the jet's position. Cheap unless a chunk boundary is crossed. */
  update(px: number, pz: number): void {
    const cx = Math.floor(px / CHUNK_SIZE);
    const cz = Math.floor(pz / CHUNK_SIZE);
    if (cx !== this.lastCx || cz !== this.lastCz) {
      this.lastCx = cx;
      this.lastCz = cz;
      for (const [key, rec] of this.chunks) {
        const cheb = Math.max(Math.abs(rec.cx - cx), Math.abs(rec.cz - cz));
        const inView = cheb <= VIEW_RADIUS;
        const wantLod = cheb <= NEAR_RADIUS ? 0 : 1;
        if (!inView || rec.lod !== wantLod) {
          this.removeChunk(key, rec);
          if (inView) this.enqueue(rec.cx, rec.cz, wantLod, cheb);
        }
      }
      for (let dz = -VIEW_RADIUS; dz <= VIEW_RADIUS; dz++) {
        for (let dx = -VIEW_RADIUS; dx <= VIEW_RADIUS; dx++) {
          const d = Math.max(Math.abs(dx), Math.abs(dz));
          const tx = cx + dx;
          const tz = cz + dz;
          const lod = d <= NEAR_RADIUS ? 0 : 1;
          const key = WorldStreamer.chunkKey(tx, tz, lod);
          if (this.chunks.has(key)) continue;
          this.enqueue(tx, tz, lod, Math.hypot(dx, dz));
        }
      }
      this.queue.sort((a, b) => a.dist - b.dist);
    }
    this.stats.queued = this.queue.length;
    this.stats.chunks = this.chunks.size;
  }

  /** Build queued chunks until the frame's time budget runs out. */
  processQueue(budgetMs = 5): void {
    const t0 = performance.now();
    while (this.queue.length > 0) {
      const job = this.queue.shift()!;
      this.pending.delete(WorldStreamer.chunkKey(job.cx, job.cz, job.lod));
      const cheb = Math.max(Math.abs(job.cx - this.lastCx), Math.abs(job.cz - this.lastCz));
      if (cheb > VIEW_RADIUS) continue;
      const wantLod = cheb <= NEAR_RADIUS ? 0 : 1;
      if (wantLod !== job.lod) {
        // Stale job (player moved closer while it waited); queue the right one.
        this.enqueue(job.cx, job.cz, wantLod, cheb);
        continue;
      }
      const key = WorldStreamer.chunkKey(job.cx, job.cz, job.lod);
      if (this.chunks.has(key)) continue;
      this.buildChunk(job.cx, job.cz, job.lod);
      if (performance.now() - t0 >= budgetMs) break;
    }
    this.stats.queued = this.queue.length;
    this.stats.chunks = this.chunks.size;
  }

  private removeChunk(key: string, rec: ChunkRecord): void {
    this.chunks.delete(key);
    this.group.remove(rec.group);
    rec.group.traverse((o) => {
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    for (const g of rec.ownedGeometries) g.dispose();
    rec.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry && !isSharedPropGeometry(m.geometry)) {
        if (!rec.ownedGeometries.includes(m.geometry)) m.geometry.dispose();
      }
    });
    // Only remove the cell's collision boxes if they are still ours: a new LOD
    // for the same cell may already have registered its own list.
    const cellKey = `${rec.cx},${rec.cz}`;
    if (this.boxCells.get(cellKey) === rec.boxes) this.boxCells.delete(cellKey);
  }

  /** Bilinear height from a loaded chunk grid (caller guarantees the point is inside it). */
  private gridHeight(heights: Float32Array, n: number, cell: number, ox: number, oz: number, x: number, z: number): number {
    const fx = clamp((x - ox) / cell, 0, n - 1.001);
    const fz = clamp((z - oz) / cell, 0, n - 1.001);
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const tx = fx - ix;
    const tz = fz - iz;
    const i = iz * n + ix;
    return (
      heights[i] * (1 - tx) * (1 - tz) + heights[i + 1] * tx * (1 - tz) + heights[i + n] * (1 - tx) * tz + heights[i + n + 1] * tx * tz
    );
  }

  private gridSlope(heights: Float32Array, n: number, cell: number, ox: number, oz: number, x: number, z: number): number {
    const e = cell;
    const hx = (this.gridHeight(heights, n, cell, ox, oz, Math.min(ox + (n - 1) * cell, x + e), z) - this.gridHeight(heights, n, cell, ox, oz, Math.max(ox, x - e), z)) / (2 * e);
    const hz = (this.gridHeight(heights, n, cell, ox, oz, x, Math.min(oz + (n - 1) * cell, z + e)) - this.gridHeight(heights, n, cell, ox, oz, x, Math.max(oz, z - e))) / (2 * e);
    return Math.hypot(hx, hz);
  }

  private buildChunk(cx: number, cz: number, lod: number): void {
    const t0 = performance.now();
    const seg = lod === 0 ? NEAR_SEG : FAR_SEG;
    const n = seg + 1;
    const cell = CHUNK_SIZE / seg;
    const ox = cx * CHUNK_SIZE;
    const oz = cz * CHUNK_SIZE;
    const total = n * n;

    const heights = new Float32Array(total);
    /** All nine biome weights per vertex, row-major by vertex. */
    const wAll = new Float32Array(total * BIOME_COUNT);
    const strength = new Float32Array(total);

    // ——— Pass 1: weighted raw relief + erosion susceptibility ———
    for (let iz = 0; iz < n; iz++) {
      const z = oz + iz * cell;
      for (let ix = 0; ix < n; ix++) {
        const x = ox + ix * cell;
        const i = iz * n + ix;
        weightsAt(x, z, W);
        let h = 0;
        let ero = 0;
        for (let b = 0; b < BIOME_COUNT; b++) {
          const wb = W[b];
          wAll[i * BIOME_COUNT + b] = wb;
          if (wb > 0.002) h += wb * RAW_FNS[b](x, z);
          ero += wb * EROSION_STRENGTH[b];
        }
        h = applyLandingFlatten(x, z, h);
        heights[i] = h;
        // Alpine rock erodes readily; basalt and dunes less; city basins and
        // concrete almost not at all. Graded airfield ground does not erode.
        strength[i] = ero * (1 - landingCoreAt(x, z));
      }
    }

    // ——— Pass 2: droplet erosion on this chunk's heightmap ———
    const seed = Math.floor(hash2(cx * 12.9898 + 4.1, cz * 78.233 - 2.7) * 2 ** 30);
    const maps = erodeChunkGrid(heights, n, strength, {
      droplets: lod === 0 ? DROPLETS_NEAR : DROPLETS_FAR,
      seed,
      inertia: 0.06,
      capacity: 3.6,
      erosion: 0.34,
      deposition: 0.3,
      evaporate: 0.02,
      gravity: 4.0,
      maxLifetime: 44
    });

    // ——— Pass 3: normals, splat map, biome masks, lava glow ———
    const pos = new Float32Array(total * 3);
    const nor = new Float32Array(total * 3);
    const splat = new Float32Array(total * 4);
    const mask = new Float32Array(total * 4);
    const mask2 = new Float32Array(total * 4);
    const data = new Float32Array(total * 4);
    const index = new Uint32Array(seg * seg * 6);
    let minH = Infinity;
    let maxH = -Infinity;

    for (let iz = 0; iz < n; iz++) {
      const z = oz + iz * cell;
      for (let ix = 0; ix < n; ix++) {
        const x = ox + ix * cell;
        const i = iz * n + ix;
        const h = heights[i];
        if (h < minH) minH = h;
        if (h > maxH) maxH = h;
        const hL = heights[iz * n + Math.max(0, ix - 1)];
        const hR = heights[iz * n + Math.min(n - 1, ix + 1)];
        const hD = heights[Math.max(0, iz - 1) * n + ix];
        const hU = heights[Math.min(n - 1, iz + 1) * n + ix];
        const sx = (ix === 0 || ix === n - 1 ? 1 : 2) * cell;
        const sz = (iz === 0 || iz === n - 1 ? 1 : 2) * cell;
        const dhdx = (hR - hL) / sx;
        const dhdz = (hU - hD) / sz;
        const inv = 1 / Math.hypot(dhdx, 1, dhdz);
        const ny = inv;
        const slope = 1 - ny;

        pos[i * 3] = x;
        pos[i * 3 + 1] = h;
        pos[i * 3 + 2] = z;
        nor[i * 3] = -dhdx * inv;
        nor[i * 3 + 1] = ny;
        nor[i * 3 + 2] = -dhdz * inv;

        const wb = i * BIOME_COUNT;
        const wa = wAll[wb + Biome.Alpine];
        const wc = wAll[wb + Biome.City];
        const wv = wAll[wb + Biome.Volcanic];
        const wd = wAll[wb + Biome.Coast];
        const wj = wAll[wb + Biome.Jungle];
        const wg = wAll[wb + Biome.Glacier];
        const wr = wAll[wb + Biome.Arctic];
        const wy = wAll[wb + Biome.Canyon];
        const wn = wAll[wb + Biome.Dunes];
        const flow = maps.flow[i];
        const sed = maps.sed[i];
        const ero = maps.ero[i];

        // Snow above a noisy snow line, blown off steep eroded faces. The
        // glacier sheet and arctic islands are snowbound down to sea level.
        const snowLine = alpineSnowLine(x, z);
        const snow =
          (wa * smoothstep(snowLine, snowLine + 90, h) + wg * 0.92 + wr * 0.88 + wy * 0.0) *
          (1 - smoothstep(0.3, 0.62, slope)) *
          (1 - smoothstep(0.45, 0.9, flow) * 0.6);
        // Rock: steep alpine faces, eroded scars, coastal cliffs, canyon walls
        // and nunatak crags punching through the ice.
        const rock = clamp(
          wa * Math.min(1, smoothstep(0.16, 0.4, slope) * 0.95 + smoothstep(0.5, 0.9, ero) * 0.45) +
            wd * smoothstep(0.2, 0.45, slope) +
            wy * smoothstep(0.14, 0.4, slope) +
            wg * smoothstep(0.2, 0.42, slope) +
            wr * smoothstep(0.22, 0.46, slope) * 0.8,
          0,
          1
        );
        const scree = (wa + wy * 0.6) * smoothstep(0.44, 0.8, sed) * (1 - snow);
        const pine = pineDensityAt(wa, h, slope, x, z);
        splat[i * 4] = clamp(snow, 0, 1);
        splat[i * 4 + 1] = rock;
        splat[i * 4 + 2] = clamp(scree, 0, 1);
        splat[i * 4 + 3] = pine;

        mask[i * 4] = wa;
        mask[i * 4 + 1] = wc;
        mask[i * 4 + 2] = wv;
        mask[i * 4 + 3] = wd;
        mask2[i * 4] = wj;
        mask2[i * 4 + 1] = wg;
        mask2[i * 4 + 2] = wr;
        mask2[i * 4 + 3] = wy;

        data[i * 4] = flow;
        data[i * 4 + 1] = lavaGlowAt(wv, h, flow, sed, x, z);
        data[i * 4 + 2] = wj;
        data[i * 4 + 3] = wn;
      }
    }

    let p = 0;
    for (let iz = 0; iz < seg; iz++) {
      for (let ix = 0; ix < seg; ix++) {
        const a = iz * n + ix;
        const b = a + 1;
        const c = a + n;
        const d = c + 1;
        index[p++] = a;
        index[p++] = c;
        index[p++] = b;
        index[p++] = b;
        index[p++] = c;
        index[p++] = d;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('aSplat', new THREE.BufferAttribute(splat, 4));
    geo.setAttribute('aMask', new THREE.BufferAttribute(mask, 4));
    geo.setAttribute('aMask2', new THREE.BufferAttribute(mask2, 4));
    geo.setAttribute('aData', new THREE.BufferAttribute(data, 4));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, this.terrainMat);
    mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.name = `terrain-${cx},${cz}-lod${lod}`;

    const group = new THREE.Group();
    group.matrixAutoUpdate = false;
    group.add(mesh);

    const rec: ChunkRecord = {
      key: WorldStreamer.chunkKey(cx, cz, lod),
      cx,
      cz,
      lod,
      group,
      heights,
      n,
      cell,
      ox,
      oz,
      minH,
      maxH,
      boxes: [],
      ownedGeometries: [geo]
    };

    this.spawnProps(rec);
    this.chunks.set(rec.key, rec);
    this.group.add(group);
    // Collision boxes exist at every LOD: the far ring is where the jet often
    // arrives first, and a cell without boxes is a cell you can fly through.
    this.boxCells.set(`${cx},${cz}`, rec.boxes);

    this.stats.lastGenMs = performance.now() - t0;
    this.stats.totalGen++;
  }

  /* ————————————————————— Props ————————————————————— */

  private spawnProps(rec: ChunkRecord): void {
    const { heights, n, cell, ox, oz, cx, cz } = rec;
    const rnd = mulberry32(Math.floor(hash2(cx * 3.17 + 9.2, cz * 7.41 - 1.3) * 2 ** 30));
    const span = CHUNK_SIZE;

    // ——— Trees: alpine conifer forests, dry coastal islands and rainforest canopy ———
    // Trees only ever stand on dry, elevated ground: never in the sea, the surf,
    // wet flats, dunes, canyons, glaciers or arctic ice.
    // Conifers are bucketed per species (one InstancedMesh each) and broadleaf
    // canopy trees get their own bucket. Far chunks use a single conifer mesh.
    const groves: InstanceItem[][] = Array.from({ length: CONIFER_VARIANTS }, () => []);
    const canopy: InstanceItem[] = [];
    // Dense forests: ~2.4× the old attempt count, so alpine valleys and island
    // interiors read as real woodland rather than scattered trees.
    const pineTries = rec.lod === 0 ? 1250 : 640;
    for (let k = 0; k < pineTries; k++) {
      const x = ox + rnd() * span;
      const z = oz + rnd() * span;
      if (nearLandingArea(x, z, 22)) continue;
      const h = this.gridHeight(heights, n, cell, ox, oz, x, z);
      if (h < 14 || h > 470) {
        rnd();
        rnd();
        rnd();
        continue;
      }
      weightsAt(x, z, W);
      if (W[Biome.Alpine] < 0.3 && W[Biome.Coast] < 0.4 && W[Biome.Jungle] < 0.3) {
        rnd();
        rnd();
        rnd();
        continue;
      }
      // Forest stops at the snow line: no pines standing in snowfields or on
      // bare high rock (they read as black specks floating over white).
      if (W[Biome.Alpine] > 0.15 && h > alpineSnowLine(x, z) - 30) {
        rnd();
        rnd();
        rnd();
        continue;
      }
      const slope = this.gridSlope(heights, n, cell, ox, oz, x, z);
      const density = Math.max(
        pineDensityAt(W[Biome.Alpine], h, slope, x, z),
        coastPineDensityAt(W[Biome.Coast], h, slope, x, z),
        jungleDensityAt(W[Biome.Jungle], h, slope, x, z)
      );
      const take = rnd();
      const lowland = W[Biome.Coast] > W[Biome.Alpine] || W[Biome.Jungle] > W[Biome.Alpine];
      const sc = (lowland ? 0.7 : 0.85) + rnd() * (lowland ? 1.0 : 0.95);
      const tallK = 0.9 + rnd() * 0.3;
      if (take < density * 0.95) {
        // Per-tree variation: a tint between cool blue-green and warm
        // yellow-green, a small lean, and an sRGB hex carrying that tint.
        const rotY = rnd() * 6.283;
        const leanX = (rnd() - 0.5) * 0.09;
        const leanZ = (rnd() - 0.5) * 0.07;
        const tr = Math.round((0.84 + rnd() * 0.3) * 255);
        const tg = Math.round((0.85 + rnd() * 0.27) * 255);
        const tb = Math.round((0.78 + rnd() * 0.32) * 255);
        const tint = (Math.min(255, tr) << 16) | (Math.min(255, tg) << 8) | Math.min(255, tb);
        if (lowland && rnd() < 0.78) {
          // Rainforest / island interior: broadleaf canopy trees, a little shorter.
          const bs = 0.6 + rnd() * 0.85;
          canopy.push({ x, y: h - 0.5, z, sx: bs, sy: bs * (0.82 + rnd() * 0.36), sz: bs, rotY, rotZ: leanZ, tint });
        } else {
          // Conifers: spruce (tall, narrow), fir (broad, full) or a scruffy
          // subalpine pine. Far-LOD chunks keep only the fir silhouette.
          const pick = rnd();
          const sp = rec.lod === 0 ? (pick < 0.34 ? 0 : pick < 0.8 ? 1 : 2) : 1;
          const wide = sp === 0 ? 0.82 : sp === 1 ? 1.0 : 1.06;
          const tall = sp === 0 ? 1.06 : sp === 1 ? 0.96 : 0.84;
          groves[sp].push({ x, y: h - 0.5, z, sx: sc * wide, sy: sc * tallK * tall, sz: sc * wide, rotY, rotX: leanX, rotZ: leanZ, tint });
        }
      }
    }
    for (let v = 0; v < groves.length; v++) {
      const mesh = makeInstances(coniferGeometry(v), pineMaterial(), groves[v], v === 0 ? 'pines' : `pines-${v}`);
      if (mesh) rec.group.add(mesh);
    }
    const canopyMesh = makeInstances(broadleafGeometry(), pineMaterial(), canopy, 'canopy');
    if (canopyMesh) rec.group.add(canopyMesh);

    // ——— Volcanic basalt spires ———
    const spires: InstanceItem[] = [];
    for (let k = 0; k < 110; k++) {
      const x = ox + rnd() * span;
      const z = oz + rnd() * span;
      if (nearLandingArea(x, z, 40)) continue;
      const h = this.gridHeight(heights, n, cell, ox, oz, x, z);
      weightsAt(x, z, W);
      // Dry volcanic ground only: never on the seabed / shoreline where the
      // columns would poke out of the sea as bare black pillars.
      if (W[2] < 0.35 || h < 12) {
        rnd();
        rnd();
        rnd();
        continue;
      }
      const slope = this.gridSlope(heights, n, cell, ox, oz, x, z);
      const density = spireDensityAt(W[2], h, slope, x, z);
      const take = rnd();
      const r = 1.6 + rnd() * 2.8;
      const tall = 9 + rnd() * 30;
      if (take < density) {
        spires.push({ x, y: h - 1.5, z, sx: r, sy: tall, sz: r * (0.75 + rnd() * 0.5), rotY: rnd() * 6.283, rotZ: (rnd() - 0.5) * 0.12 });
      }
    }
    const spireMesh = makeInstances(spireGeometry(), spireMaterial(), spires, 'spires');
    if (spireMesh) rec.group.add(spireMesh);

    // ——— Megacity towers + bridge arches ———
    weightsAt(ox + span / 2, oz + span / 2, W);
    if (W[1] > 0.3) this.spawnCity(rec, rnd);
  }

  private spawnCity(rec: ChunkRecord, rnd: () => number): void {
    const { heights, n, cell, ox, oz } = rec;
    const TINTS = TOWER_TINTS.map((h) => new THREE.Color(h));
    const bh0 = Math.floor(ox / BLOCK);
    const bh1 = Math.floor((ox + CHUNK_SIZE - 1) / BLOCK);
    const bv0 = Math.floor(oz / BLOCK);
    const bv1 = Math.floor((oz + CHUNK_SIZE - 1) / BLOCK);
    const towers: InstanceItem[] = [];
    const towerTint: THREE.Color[] = [];
    const towerData: number[] = [];
    const arches: InstanceItem[] = [];

    for (let bj = bv0; bj < bv1; bj++) {
      for (let bi = bh0; bi < bh1; bi++) {
        const bcx = bi * BLOCK + BLOCK / 2;
        const bcz = bj * BLOCK + BLOCK / 2;
        weightsAt(bcx, bcz, W);
        const wc = W[1];
        const br = mulberry32(Math.floor(hash2(bi * 5.71 + 1.3, bj * 9.13 - 4.7) * 2 ** 30) ^ Math.floor(rnd() * 1e9));
        const urban = fbm(bcx * 0.0021 + 5.5, bcz * 0.0021 - 2.2, 2, 509);
        const density = smoothstep(0.45, 0.8, wc) * (0.35 + 0.65 * smoothstep(0.32, 0.66, urban));
        const roll = br();
        // Always consume the same number of randoms per block for determinism.
        const pairRoll = br();
        const archRoll = br();
        // Keep the airfield clear of towers and arches.
        const blocked = nearLandingArea(bcx, bcz, 78);

        if (!blocked && roll < density) {
          // 1–3 towers inside the lot (block inset 11 m from the block edge).
          const count = br() < 0.5 ? 2 : 1;
          const footprintCap = count === 1 ? 40 : 20;
          for (let t = 0; t < count; t++) {
            const sx = 14 + Math.floor(br() * ((footprintCap - 14) / 4 + 1)) * 4;
            const sz = 14 + Math.floor(br() * ((footprintCap - 14) / 4 + 1)) * 4;
            const along = br() < 0.5;
            const off = count === 1 ? 0 : 11;
            const tx = bcx + (t === 0 ? -off : off) * (along ? 1 : 0);
            const tz = bcz + (t === 0 ? -off : off) * (along ? 0 : 1);
            const tall = Math.pow(br(), 1.5);
            const H = 30 + tall * 250 * (0.5 + 0.5 * density);
            const baseY = this.gridHeight(heights, n, cell, ox, oz, tx, tz) - 6;
            towers.push({ x: tx, y: baseY, z: tz, sx, sy: H + 6, sz, rotY: 0 });
            towerTint.push(TINTS[Math.floor(br() * TINTS.length)]);
            towerData.push(br(), 0.22 + br() * 0.42, br(), 0);
            rec.boxes.push(tx - sx / 2, baseY, tz - sz / 2, tx + sx / 2, baseY + H + 6, tz + sz / 2);
          }
        }

        // Bridge arches straddling the avenues (wall across the street, opening
        // along the street axis). A narrow slot here is the twin towers above.
        if (!blocked && pairRoll < density * 0.34) {
          const acrossX = br() < 0.5;
          // Street centre between block bi and bi+1 (x) or bj and bj+1 (z).
          const ax = acrossX ? (bi + 1) * BLOCK : bcx + (br() - 0.5) * 14;
          const az = acrossX ? bcz + (br() - 0.5) * 14 : (bj + 1) * BLOCK;
          const sx = 0.82 + br() * 0.3;
          const sy = 0.88 + br() * 0.34;
          const sz = 0.85 + br() * 0.35;
          // Arch feet stand on the terrain. (An old random "lift" floated the
          // whole gate 26–90 m up: black arches hanging in the sky with
          // collision walls across the avenue underneath them.)
          br();
          const baseY = this.gridHeight(heights, n, cell, ox, oz, ax, az) - 2;
          const rotY = acrossX ? 0 : Math.PI / 2;
          arches.push({ x: ax, y: baseY, z: az, sx, sy, sz, rotY });
          // Collision approximation (all LODs): two pier boxes + the deck above the opening.
          // A little padding also covers the lathed arch intrados around the opening.
          const halfSpan = 38 * sx;
          const halfDepth = 4.5 * sz;
          const pierIn = 22 * sx - 1.2;
          const top = baseY + 28 * sy;
          const deckBot = baseY + 22 * sy - 1.0;
          const addBox = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void => {
            if (acrossX) rec.boxes.push(ax + x0, y0, az + z0, ax + x1, y1, az + z1);
            else rec.boxes.push(ax + z0, y0, az + x0, ax + z1, y1, az + x1);
          };
          addBox(-halfSpan, -pierIn, baseY, top, -halfDepth, halfDepth);
          addBox(pierIn, halfSpan, baseY, top, -halfDepth, halfDepth);
          addBox(-halfSpan, halfSpan, deckBot, top, -halfDepth, halfDepth);
        }
        void archRoll;
      }
    }

    if (towers.length > 0) {
      // Per-chunk unit box with an instanced `aData` attribute for the shader.
      const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
      const aData = new Float32Array(towerData);
      boxGeo.setAttribute('aData', new THREE.InstancedBufferAttribute(aData, 4));
      const mesh = new THREE.InstancedMesh(boxGeo, this.cityMat, towers.length);
      const m = new THREE.Matrix4();
      const p = new THREE.Vector3();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3();
      for (let i = 0; i < towers.length; i++) {
        const t = towers[i];
        p.set(t.x, t.y, t.z);
        s.set(t.sx, t.sy, t.sz);
        m.compose(p, q, s);
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, towerTint[i]);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.frustumCulled = false;
      mesh.matrixAutoUpdate = false;
      mesh.name = 'towers';
      rec.group.add(mesh);
      rec.ownedGeometries.push(boxGeo);
    }

    if (arches.length > 0) {
      const archMesh = makeInstances(archGeometry(), archMaterial(), arches, 'arches');
      if (archMesh) rec.group.add(archMesh);
    }
  }

  /* ————————————————————— Queries for physics / camera ————————————————————— */

  /** Terrain height at any world point: bilinear from the loaded chunk grid, or raw relief if not streamed yet. */
  heightAt(x: number, z: number): number {
    const cx = Math.floor(x / CHUNK_SIZE);
    const cz = Math.floor(z / CHUNK_SIZE);
    let rec = this.chunks.get(WorldStreamer.chunkKey(cx, cz, 0));
    if (!rec) rec = this.chunks.get(WorldStreamer.chunkKey(cx, cz, 1));
    if (!rec) {
      weightsAt(x, z, W);
      return rawHeightWithWeights(x, z, W);
    }
    return this.gridHeight(rec.heights, rec.n, rec.cell, rec.ox, rec.oz, x, z);
  }

  /** Lowest terrain height in the loaded chunk containing (x,z) — used for AGL safety. */
  chunkMinAt(x: number, z: number): number {
    const cx = Math.floor(x / CHUNK_SIZE);
    const cz = Math.floor(z / CHUNK_SIZE);
    const rec = this.chunks.get(WorldStreamer.chunkKey(cx, cz, 0)) ?? this.chunks.get(WorldStreamer.chunkKey(cx, cz, 1));
    if (rec) return rec.minH;
    return this.heightAt(x, z) - 40;
  }

  /** Collision boxes (tower/arch AABBs) in the 3×3 chunks around (x, z). */
  boxesAround(x: number, z: number, out: number[][]): void {
    out.length = 0;
    const cx = Math.floor(x / CHUNK_SIZE);
    const cz = Math.floor(z / CHUNK_SIZE);
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const list = this.boxCells.get(`${cx + dx},${cz + dz}`);
        if (list && list.length > 0) out.push(list);
      }
    }
  }

  /** Rectangle of biome weights at the jet (for HUD / atmosphere). */
  weightsAtPoint(x: number, z: number, out: Float32Array): void {
    weightsAt(x, z, out);
  }
}

export { Biome };
