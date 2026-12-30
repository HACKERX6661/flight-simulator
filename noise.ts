/**
 * Deterministic noise + math helpers shared by terrain, physics and AI.
 * Everything here is pure: same inputs, same outputs, no hidden state.
 */

export const TAU = Math.PI * 2;

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(a: number, b: number, x: number): number {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function fract(x: number): number {
  return x - Math.floor(x);
}

/** Signed shortest difference of two angles in radians, result in (-π, π]. */
export function angleDelta(a: number, b: number): number {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d <= -Math.PI) d += TAU;
  return d;
}

/** Small fast seeded PRNG (mulberry32). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 2D hash → 0..1 (deterministic for negative coordinates too). */
export function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function smooth1(t: number): number {
  return t * t * (3 - 2 * t);
}

/** Smooth value noise on the integer lattice, range 0..1. */
export function vnoise(x: number, y: number, seed = 0): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const tx = smooth1(x - xi);
  const ty = smooth1(y - yi);
  const o = seed * 13.37;
  const a = hash2(xi + o, yi - o);
  const b = hash2(xi + 1 + o, yi - o);
  const c = hash2(xi + o, yi + 1 - o);
  const d = hash2(xi + 1 + o, yi + 1 - o);
  return lerp(lerp(a, b, tx), lerp(c, d, tx), ty);
}

/** Fractional Brownian motion, range ~0..1. `x, y` already scaled to lattice units. */
export function fbm(x: number, y: number, octaves: number, seed = 0, gain = 0.5): number {
  let amp = 1;
  let sum = 0;
  let norm = 0;
  let fx = x;
  let fy = y;
  for (let o = 0; o < octaves; o++) {
    sum += vnoise(fx, fy, seed + o * 17) * amp;
    norm += amp;
    amp *= gain;
    // Rotate each octave slightly to hide the lattice.
    const nx = fx * 1.6 + fy * 1.2 + 11.7;
    const ny = -fx * 1.2 + fy * 1.6 - 5.3;
    fx = nx;
    fy = ny;
  }
  return sum / norm;
}

/** Ridged multifractal noise, range 0..1, sharp crests for eroded ranges. */
export function ridged(x: number, y: number, octaves: number, seed = 0): number {
  let amp = 1;
  let sum = 0;
  let norm = 0;
  let prev = 1;
  let fx = x;
  let fy = y;
  for (let o = 0; o < octaves; o++) {
    let n = 1 - Math.abs(vnoise(fx, fy, seed + o * 23) * 2 - 1);
    n *= n;
    sum += n * amp * prev;
    norm += amp;
    prev = clamp(n * 1.5, 0.3, 1);
    amp *= 0.5;
    const nx = fx * 1.7 + fy * 1.1 + 7.1;
    const ny = -fx * 1.1 + fy * 1.7 + 3.9;
    fx = nx;
    fy = ny;
  }
  return clamp(sum / norm, 0, 1);
}
