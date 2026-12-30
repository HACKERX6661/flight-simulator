/**
 * Hydraulic erosion for one chunk heightmap (non-periodic grid).
 *
 * Rain droplets spawn at random cells, roll downhill with inertia, pick up
 * sediment once they carry more than their capacity, drop it when they slow,
 * climb or evaporate. A per-cell `strength` mask (from biome weights) scales
 * how readily each cell erodes, so alpine rock carves into gullies while city
 * basins and beaches barely budge. Erosion outputs (flow accumulation, eroded
 * depth, deposited sediment) drive the terrain splat map and lava fissures.
 */
import { mulberry32 } from '../core/noise';

export interface ErosionOptions {
  droplets: number;
  seed: number;
  /** 0..1 share of previous direction kept per step. */
  inertia?: number;
  capacity?: number;
  /** Fraction of the capacity gap eroded per step. */
  erosion?: number;
  /** Fraction of excess sediment deposited per step. */
  deposition?: number;
  evaporate?: number;
  gravity?: number;
  maxLifetime?: number;
  minCapacity?: number;
}

export interface ErosionMaps {
  /** Normalized flow accumulation, 0..1. */
  flow: Float32Array;
  /** Normalized sediment deposition, 0..1. */
  sed: Float32Array;
  /** Normalized eroded depth, 0..1. */
  ero: Float32Array;
}

// 3x3 erosion brush with weights (sum = 1).
const BRUSH_X = [0, -1, 1, 0, 0, -1, 1, -1, 1];
const BRUSH_Y = [0, 0, 0, -1, 1, -1, -1, 1, 1];
const BRUSH_W = [0.34, 0.11, 0.11, 0.11, 0.11, 0.055, 0.055, 0.055, 0.055];

/**
 * Erode `height` (n×n row-major, world metres) in place on the normalized
 * 0..1 range, then write heights back. Returns normalized flow/sed/ero maps.
 */
export function erodeChunkGrid(
  height: Float32Array,
  n: number,
  strength: Float32Array | null,
  opts: ErosionOptions
): ErosionMaps {
  const inertia = opts.inertia ?? 0.06;
  const capacityFactor = opts.capacity ?? 3.4;
  const erodeRate = opts.erosion ?? 0.32;
  const depositRate = opts.deposition ?? 0.28;
  const evaporate = opts.evaporate ?? 0.02;
  const gravity = opts.gravity ?? 4.0;
  const maxLifetime = opts.maxLifetime ?? 40;
  const minCap = opts.minCapacity ?? 0.008;

  const flow = new Float32Array(n * n);
  const sed = new Float32Array(n * n);
  const ero = new Float32Array(n * n);
  // Keep the untouched relief so chunk borders can fade back to it.
  const rawCopy = height.slice();

  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < height.length; i++) {
    const v = height[i];
    if (v < min) min = v;
    if (v > max) max = v;
  }
  const span = Math.max(1e-5, max - min);
  const invSpan = 1 / span;
  const h = height;
  for (let i = 0; i < h.length; i++) h[i] = (h[i] - min) * invSpan;

  const rnd = mulberry32(opts.seed);
  const last = n - 1.001;

  // Bilinear height + gradient at grid position (gx, gy) in cell units.
  let sH = 0, sGx = 0, sGy = 0;
  function sample(px: number, py: number): void {
    const nx = Math.floor(px);
    const ny = Math.floor(py);
    const fx = px - nx;
    const fy = py - ny;
    const i00 = ny * n + nx;
    const h00 = h[i00];
    const h10 = h[i00 + 1];
    const h01 = h[i00 + n];
    const h11 = h[i00 + n + 1];
    sGx = (h10 - h00) * (1 - fy) + (h11 - h01) * fy;
    sGy = (h01 - h00) * (1 - fx) + (h11 - h10) * fx;
    sH = h00 * (1 - fx) * (1 - fy) + h10 * fx * (1 - fy) + h01 * (1 - fx) * fy + h11 * fx * fy;
  }

  for (let d = 0; d < opts.droplets; d++) {
    let px = 0.5 + rnd() * (n - 2);
    let py = 0.5 + rnd() * (n - 2);
    let dirX = 0;
    let dirY = 0;
    let speed = 1;
    let water = 1;
    let sediment = 0;

    for (let life = 0; life < maxLifetime; life++) {
      const nx = Math.floor(px);
      const ny = Math.floor(py);
      const cx = px - nx;
      const cy = py - ny;
      const nodeIdx = ny * n + nx;

      sample(px, py);
      const hOld = sH;
      dirX = dirX * inertia - sGx * (1 - inertia);
      dirY = dirY * inertia - sGy * (1 - inertia);
      const len = Math.hypot(dirX, dirY);
      if (len < 1e-7) {
        const a = rnd() * Math.PI * 2;
        dirX = Math.cos(a);
        dirY = Math.sin(a);
      } else {
        const inv = 1 / len;
        dirX *= inv;
        dirY *= inv;
      }

      px += dirX;
      py += dirY;
      if (px < 0.5 || px > last - 0.5 || py < 0.5 || py > last - 0.5) break;

      sample(px, py);
      const deltaH = sH - hOld;
      const str = strength ? strength[nodeIdx] : 1;
      flow[nodeIdx] += water * speed * str;

      const cap = Math.max(-deltaH * speed * water * capacityFactor, minCap);

      if (sediment > cap || deltaH > 0) {
        // Deposit: drop excess sediment (or fill the uphill step). Both terms
        // are scaled by the biome strength mask, so city basins and beaches
        // barely deposit either — their flat lots stay flat.
        const amount = deltaH > 0 ? Math.min(deltaH * str, sediment) : (sediment - cap) * depositRate * str;
        const i00 = ny * n + nx;
        const w00 = (1 - cx) * (1 - cy);
        const w10 = cx * (1 - cy);
        const w01 = (1 - cx) * cy;
        const w11 = cx * cy;
        h[i00] += amount * w00;
        h[i00 + 1] += amount * w10;
        h[i00 + n] += amount * w01;
        h[i00 + n + 1] += amount * w11;
        sed[i00] += amount * w00;
        sed[i00 + 1] += amount * w10;
        sed[i00 + n] += amount * w01;
        sed[i00 + n + 1] += amount * w11;
        sediment -= amount;
      } else {
        // Erode with the 3x3 brush, never deeper than the step just taken.
        const want = Math.min((cap - sediment) * erodeRate * str, -deltaH);
        if (want > 0 && nx > 0 && ny > 0 && nx < n - 2 && ny < n - 2) {
          let removed = 0;
          for (let b = 0; b < 9; b++) {
            const bi = (ny + BRUSH_Y[b]) * n + (nx + BRUSH_X[b]);
            const amount = want * BRUSH_W[b];
            const take = Math.min(Math.max(0, h[bi] - 0.02), amount);
            h[bi] -= take;
            ero[bi] += take;
            removed += take;
          }
          sediment += removed;
        }
      }

      speed = Math.sqrt(Math.max(0, speed * speed - deltaH * gravity));
      if (speed > 12) speed = 12;
      water *= 1 - evaporate;
      if (water < 0.012) break;
    }
  }

  // Restore world heights: eroded interior, raw relief fading back in over the
  // outer two cells so neighbouring chunks join without cracks.
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      const edge = Math.min(x, y, n - 1 - x, n - 1 - y);
      const fade = edge >= 2 ? 1 : (edge + 0.35) / 2.35;
      height[i] = rawCopy[i] + (min + h[i] * span - rawCopy[i]) * fade;
    }
  }

  // Light 3x3 blur on the flow map so channels read as continuous streams.
  const flowBlur = new Float32Array(n * n);
  let flowMax = 1e-6, sedMax = 1e-6, eroMax = 1e-6;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let acc = 0;
      for (let b = 0; b < 9; b++) {
        const bx = x + BRUSH_X[b];
        const by = y + BRUSH_Y[b];
        if (bx < 0 || by < 0 || bx >= n || by >= n) continue;
        acc += flow[by * n + bx] * BRUSH_W[b];
      }
      const i = y * n + x;
      flowBlur[i] = acc;
      if (acc > flowMax) flowMax = acc;
      if (sed[i] > sedMax) sedMax = sed[i];
      if (ero[i] > eroMax) eroMax = ero[i];
    }
  }
  for (let i = 0; i < flow.length; i++) {
    flow[i] = Math.pow(flowBlur[i] / flowMax, 0.55);
    sed[i] = sed[i] / sedMax;
    ero[i] = Math.min(1, ero[i] / eroMax);
  }
  return { flow, sed, ero };
}
