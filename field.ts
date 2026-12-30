/**
 * The world's continuous scalar fields.
 *
 * Biome membership is not a lookup or a switch: it is a smooth function of
 * low-frequency temperature, humidity, sea-mask and region noise in world
 * space. Flying far enough in any direction changes those fields continuously,
 * so regions blend into one another with no seams, boundaries or loading.
 *
 *   cold  (temperature low)  → Alpine, splitting into Glacier ice sheet and
 *                              Arctic islands (frozen sea) as it gets colder
 *   mild  (temperature mid)  → Shattered Megacity
 *   hot + humid              → Lush Rainforest / Volcanic Caldera
 *   hot + dry                → Desert Coast (shore) / Red Rock Canyons / Dunes
 */
import { clamp, fbm, ridged, smoothstep } from '../core/noise';

export enum Biome {
  Alpine = 0,
  City = 1,
  Volcanic = 2,
  Coast = 3,
  Jungle = 4,
  Glacier = 5,
  Arctic = 6,
  Canyon = 7,
  Dunes = 8
}

export const BIOME_COUNT = 9;

export interface RegionInfo {
  index: number;
  id: string;
  name: string;
  tagline: string;
  /** Secondary blend, if a neighbouring region is mixing in. */
  blend: string | null;
  color: string;
  /** Biome weights in Biome order, length BIOME_COUNT. */
  weights: number[];
}

const REGION_META = [
  { id: 'alpine', name: 'Eroded Alpine Peaks', tagline: 'snow · rock · scree · pine', color: '#bfe7ff' },
  { id: 'megacity', name: 'Shattered Megacity', tagline: 'tower blocks · bridge arches · asphalt grids', color: '#c7a6ff' },
  { id: 'volcanic', name: 'Volcanic Caldera', tagline: 'basalt ridges · glowing lava fissures', color: '#ff8a4a' },
  { id: 'coast', name: 'Desert Coast', tagline: 'dunes · turquoise sea · forested islands', color: '#5fe1d6' },
  { id: 'jungle', name: 'Lush Rainforest', tagline: 'dense canopy · winding rivers · karst towers', color: '#5fe08a' },
  { id: 'glacier', name: 'Glacier Ice Sheet', tagline: 'blue crevasses · snowfields · nunataks', color: '#a9dcff' },
  { id: 'arctic', name: 'Arctic Islands', tagline: 'sea ice · frozen channels · snowy islands', color: '#d6ecff' },
  { id: 'canyon', name: 'Red Rock Canyons', tagline: 'mesas · deep gorges · banded strata', color: '#ff9d6b' },
  { id: 'dunes', name: 'Endless Dunes', tagline: 'mega-dunes · wind ripples · desert haze', color: '#ffd27a' }
] as const;

/**
 * Base temperature and gradients, calibrated by scripts/logic-check.mjs so that:
 *   • the flight starts (0, START_Z) deep in cold alpine air,
 *   • flying toward −Z warms the world at ~0.1 temperature every 3.3 km, which
 *     puts the pure megacity band ≈ 2.7 km wide somewhere 5–11 km north of the
 *     start, with volcanic / jungle / coast / canyon / dunes beyond,
 *   • flying toward +Z (south) cools into the glacier ice sheet and, where the
 *     frozen sea mask is high, the arctic islands.
 */
const TEMP_BASE = 0.27;
/** Temperature gain per metre while flying toward -Z, so the world warms ahead. */
export const TEMP_GRADIENT_Z = 0.00003;
export const TEMP_GRADIENT_X = 0.000012;
/** Z coordinate where the flight begins (flying toward −Z). */
export const START_Z = 3000;
/** Temperature noise amplitude (peak-to-peak ≈ 2×). */
export const TEMP_NOISE_AMP = 0.36;

export function temperatureAt(x: number, z: number): number {
  const n = fbm(x * 0.00012 + 3.7, z * 0.00012 - 1.9, 3, 51) - 0.5;
  return clamp(TEMP_BASE - z * TEMP_GRADIENT_Z + x * TEMP_GRADIENT_X + n * TEMP_NOISE_AMP, 0, 1);
}

export function humidityAt(x: number, z: number): number {
  const n = fbm(x * 0.00016 - 7.1, z * 0.00016 + 4.4, 3, 97) - 0.5;
  return clamp(0.5 + n * 1.55, 0, 1);
}

/** Smooth biome weights at (x, z), written to out[0..8] in Biome order. Always sums to 1. */
export function weightsAt(x: number, z: number, out: Float32Array): void {
  const t = temperatureAt(x, z);
  const h = humidityAt(x, z);
  const cold = 1 - smoothstep(0.36, 0.46, t);
  const hot = smoothstep(0.54, 0.64, t);
  const mild = 1 - cold - hot;
  const wet = smoothstep(0.42, 0.58, h);

  // Cold zone: the colder it gets, the more high alpine gives way to ice.
  const icy = 1 - smoothstep(0.07, 0.17, t);
  const sea = seaMaskAt(x, z);
  const frozenSea = smoothstep(0.5, 0.68, sea);

  // Hot + humid: lush lowland rainforest vs bare volcanic rock.
  const lush = smoothstep(0.44, 0.6, fbm(x * 0.00019 + 17.3, z * 0.00019 - 9.1, 3, 419));

  // Hot + dry: the shoreline belt stays desert coast, the deep inland splits
  // into red-rock canyon country and open dune seas.
  const shore = smoothstep(0.2, 0.48, sea);
  const canyon = smoothstep(0.47, 0.62, fbm(x * 0.00017 - 12.7, z * 0.00017 + 6.6, 3, 433));

  out[Biome.Alpine] = cold * (1 - icy);
  out[Biome.City] = mild;
  out[Biome.Volcanic] = hot * wet * (1 - lush);
  out[Biome.Coast] = hot * (1 - wet) * shore;
  out[Biome.Jungle] = hot * wet * lush;
  out[Biome.Glacier] = cold * icy * (1 - frozenSea);
  out[Biome.Arctic] = cold * icy * frozenSea;
  out[Biome.Canyon] = hot * (1 - wet) * (1 - shore) * canyon;
  out[Biome.Dunes] = hot * (1 - wet) * (1 - shore) * (1 - canyon);
}

const REGION_W = new Float32Array(BIOME_COUNT);

export function regionInfoAt(x: number, z: number): RegionInfo {
  const w = REGION_W;
  weightsAt(x, z, w);
  let best = 0;
  let second = 1;
  for (let i = 1; i < BIOME_COUNT; i++) {
    if (w[i] > w[best]) best = i;
    if (i !== best && w[i] > w[second]) second = i;
  }
  if (second === best) second = (best + 1) % BIOME_COUNT;
  const meta = REGION_META[best];
  const secondary = w[second];
  const weights: number[] = [];
  for (let i = 0; i < BIOME_COUNT; i++) weights.push(w[i]);
  return {
    index: best,
    id: meta.id,
    name: meta.name,
    tagline: meta.tagline,
    blend: secondary > 0.2 ? `blending into ${REGION_META[second].name}` : null,
    color: meta.color,
    weights
  };
}

/* ————————————————————— Raw biome height fields ————————————————————— */

/** Sea mask for the desert coast and the frozen arctic channels (1 = open sea, 0 = inland). */
export function seaMaskAt(x: number, z: number): number {
  return smoothstep(0.5, 0.66, fbm(x * 0.00032 + 11.3, z * 0.00032 - 5.2, 2, 137));
}

/**
 * Eroded-range raw relief before hydraulic erosion.
 *
 * A low-frequency domain warp bends the ridge networks so ranges curve and
 * overlap like real orogens instead of running in straight noise stripes.
 * Three ridged octaves at different scales give massifs, secondary spurs and
 * sharp aretes; a pow curve keeps the main ridges knife-edged with broad
 * glacier-carved troughs between them.
 */
export function alpineRaw(x: number, z: number): number {
  const wx = x + (fbm(x * 0.00078 + 3.1, z * 0.00078 - 7.2, 2, 205) - 0.5) * 620;
  const wz = z + (fbm(x * 0.00078 - 5.5, z * 0.00078 + 2.4, 2, 207) - 0.5) * 620;
  const massif = fbm(wx * 0.00042 + 1.1, wz * 0.00042 - 2.3, 3, 211);
  const r1 = ridged(wx * 0.00105, wz * 0.00105, 5, 223);
  const r2 = ridged(wx * 0.0031 + 5.3, wz * 0.0031 - 3.1, 4, 227);
  const r3 = ridged(wx * 0.0086 - 1.7, wz * 0.0086 + 4.4, 3, 229);
  // Tall ranges: main summits reach ~1.3 km before erosion, so the alpine
  // peaks read as real mountains from the cockpit instead of low hills.
  const lift = 230 + 920 * smoothstep(0.22, 0.72, massif);
  const ridge = Math.pow(r1, 1.18) * 0.66 + r2 * 0.26 + r3 * 0.1;
  // Valley floors sit low; ridgelines rise sharply above them.
  return 58 + massif * 96 + ridge * lift;
}

/** Flat valley basins for the megacity. */
export function cityRaw(x: number, z: number): number {
  return 46 + (fbm(x * 0.0006 + 9.1, z * 0.0006 - 4.3, 3, 241) - 0.5) * 24;
}

/** Basalt ridges and caldera basins. */
export function volcanicRaw(x: number, z: number): number {
  const ring = smoothstep(0.28, 0.76, fbm(x * 0.0005 + 2.7, z * 0.0005 + 7.4, 2, 257));
  const r = ridged(x * 0.00125 - 6.2, z * 0.00125 + 8.5, 4, 251);
  const cinder = (fbm(x * 0.0042, z * 0.0042, 3, 263) - 0.5) * 16;
  return 44 + r * (110 + 470 * ring) + cinder;
}

/** Vegetated islands rising out of the open sea (0..1), only where seaMaskAt is high. */
export function islandMaskAt(x: number, z: number): number {
  const sea = seaMaskAt(x, z);
  if (sea < 0.25) return 0;
  const big = smoothstep(0.575, 0.7, fbm(x * 0.00105 + 21.7, z * 0.00105 - 13.4, 3, 281));
  const cays = smoothstep(0.7, 0.82, fbm(x * 0.0036 - 4.6, z * 0.0036 + 9.8, 2, 283));
  return clamp(sea * Math.max(big, cays * 0.72), 0, 1);
}

/**
 * Dunes inland, dropping to a deep shelf where the sea mask rises — with
 * forested islands and low cays pushed back up through the open water.
 */
export function coastRaw(x: number, z: number): number {
  const sea = seaMaskAt(x, z);
  // Dune sea: broad swells warped across the prevailing wind, with sharper slip faces.
  const warp = (fbm(x * 0.0011 + 7.7, z * 0.0011 + 2.1, 2, 273) - 0.5) * 260;
  const dunes = fbm((x + warp) * 0.0016 + 4.2, (z - warp * 0.6) * 0.0016 - 1.4, 4, 271);
  const ridges = ridged(x * 0.0031 - 2.2, z * 0.0031 + 6.6, 3, 277);
  const swell = Math.sin((x * 0.9 + z * 0.35) * 0.0037 + dunes * 5.0) * 3.2;
  let land = 10 + Math.pow(dunes, 1.25) * 46 + ridges * 22 + swell;
  // Low dunes really do dip toward the beach so the shoreline moves naturally.
  land = Math.max(land, -6);
  // Islands: base land + a raised dome. Island coasts stay green and low,
  // with occasional rocky knolls.
  const island = islandMaskAt(x, z);
  if (island > 0.001) {
    const knoll = ridged(x * 0.006 + 2.3, z * 0.006 - 8.1, 2, 285) * 26;
    land += island * (176 + knoll) + Math.min(1, island * 3) * 16;
  }
  return land - sea * 190;
}

/* ————————————————————— New biome reliefs ————————————————————— */

/**
 * Lush rainforest: rolling green hills cut by winding river valleys, with
 * steep karst towers punching up through the canopy in patches. Always above
 * sea level so rivers read as valleys, not flooded plains.
 */
export function jungleRaw(x: number, z: number): number {
  const roll = fbm(x * 0.00052 + 31.2, z * 0.00052 - 14.8, 3, 443);
  const r = ridged(x * 0.0016 - 4.4, z * 0.0016 + 2.9, 4, 447);
  const riverN = fbm(x * 0.00044 + 5.1, z * 0.00044 - 8.3, 2, 449);
  const river = 1 - smoothstep(0.0, 0.055, Math.abs(riverN - 0.5));
  const karstMask = smoothstep(0.46, 0.72, fbm(x * 0.0009 - 2.2, z * 0.0009 + 7.7, 2, 457));
  const karst = Math.pow(ridged(x * 0.004 + 1.3, z * 0.004 - 6.2, 3, 453), 2.4) * 130 * karstMask;
  return 40 + roll * 140 + r * 92 + karst - river * 32;
}

/**
 * Glacier ice sheet: a high domed plateau scored by deep flow-aligned
 * crevasses and icefalls, with dark nunatak crags breaking through in bands.
 */
export function glacierRaw(x: number, z: number): number {
  const wx = x + (fbm(x * 0.0006 + 11.1, z * 0.0006 - 3.3, 2, 459) - 0.5) * 480;
  const wz = z + (fbm(x * 0.0006 - 7.7, z * 0.0006 + 5.5, 2, 460) - 0.5) * 480;
  const dome = fbm(wx * 0.00028 + 41.7, wz * 0.00028 + 3.3, 3, 461);
  const flow = ridged(wx * 0.00105 - 3.3, wz * 0.00105 + 6.1, 3, 463);
  const cragMask = smoothstep(0.5, 0.72, fbm(x * 0.0007 - 9.4, z * 0.0007 + 2.8, 2, 479));
  const crag = Math.pow(ridged(x * 0.0034 + 2.2, z * 0.0034 - 5.5, 4, 467), 1.7) * 300 * cragMask;
  const tongues = Math.sin((x * 0.8 - z * 0.6) * 0.0016 + flow * 5.0) * 6;
  return 110 + dome * 150 + flow * 85 + crag + tongues;
}

/**
 * Arctic islands: frozen channels at −24 m with flat sea-ice floes standing
 * just proud of the water (+3 m), and snow-capped islands rising between them.
 */
export function arcticRaw(x: number, z: number): number {
  const field = fbm(x * 0.00034 + 51.2, z * 0.00034 - 17.6, 3, 487);
  const isl = smoothstep(0.57, 0.7, field);
  const peaks = ridged(x * 0.0021 - 3.3, z * 0.0021 + 8.1, 3, 491);
  const floe = smoothstep(0.5, 0.58, fbm(x * 0.0016 + 4.1, z * 0.0016 + 9.7, 2, 499));
  return -24 + isl * (62 + 150 * peaks + 46 * smoothstep(0.2, 0.7, field)) + floe * 27;
}

/**
 * Canyonlands: high flat-topped mesas and benches gashed by deep, branching
 * gorges. The floor never dips under sea level, so the gorges read as dry
 * red-rock canyons rather than lakes.
 */
export function canyonRaw(x: number, z: number): number {
  const wx = x + (fbm(x * 0.0007 + 1.9, z * 0.0007 - 6.1, 2, 501) - 0.5) * 300;
  const wz = z + (fbm(x * 0.0007 - 4.3, z * 0.0007 + 2.7, 2, 502) - 0.5) * 300;
  const plateau = fbm(wx * 0.00036 - 8.3, wz * 0.00036 + 12.1, 3, 503);
  const gorge = Math.pow(ridged(wx * 0.00095 + 3.2, wz * 0.00095 - 6.4, 4, 509), 1.3);
  const terraces = (fbm(x * 0.0032, z * 0.0032, 2, 521) - 0.5) * 18;
  return Math.max(8, 100 + plateau * 140 - gorge * 165 + terraces);
}

/** Dune sea: huge wind-warped sand mountains with slip faces and fine ridges. */
export function dunesRaw(x: number, z: number): number {
  const warp = (fbm(x * 0.0008 - 3.4, z * 0.0008 + 5.2, 2, 523) - 0.5) * 420;
  const swell = fbm((x + warp) * 0.0009 + 11.1, (z - warp * 0.5) * 0.0009 - 4.4, 3, 541);
  const ridge = ridged((x + warp * 0.6) * 0.0015 + 1.7, (z - warp * 0.3) * 0.0015 + 4.4, 3, 547);
  const ripple = Math.sin((x * 0.82 + z * 0.57) * 0.0052 + swell * 7.0) * 5.5;
  return 22 + swell * 74 + Math.pow(ridge, 1.5) * 92 + ripple;
}

/** Raw height functions indexed by Biome. */
export const RAW_FNS: ((x: number, z: number) => number)[] = [
  alpineRaw,
  cityRaw,
  volcanicRaw,
  coastRaw,
  jungleRaw,
  glacierRaw,
  arcticRaw,
  canyonRaw,
  dunesRaw
];

/* ————————————————————— Landing areas (airfield strips) ————————————————————— */

export interface LandingSite {
  id: string;
  name: string;
  /** Centre of the runway. */
  x: number;
  z: number;
  /** Compass heading of the runway (direction of the take-off run; 0 = north / −Z). */
  yaw: number;
  length: number;
  width: number;
  /** Flat runway elevation. */
  elevation: number;
}

const STRIP_BLEND = 150;
/**
 * Graded approach funnel beyond each end of every runway: the flat strip
 * elevation continues this far past the thresholds and widens at
 * APPROACH_SLOPE metres per metre, so no hill can stand in the glide path.
 */
export const APPROACH_LEN = 2600;
const APPROACH_SLOPE = 0.11;

export function blendRawAt(x: number, z: number): number {
  weightsAt(x, z, BLEND_W);
  let h = 0;
  for (let i = 0; i < BIOME_COUNT; i++) {
    const w = BLEND_W[i];
    if (w > 0.002) h += w * RAW_FNS[i](x, z);
  }
  return h;
}
const BLEND_W = new Float32Array(BIOME_COUNT);

/** Local runway coordinates: s along the strip (positive toward yaw), r to its right. */
export function stripLocal(site: LandingSite, x: number, z: number): { s: number; r: number } {
  const dx = x - site.x;
  const dz = z - site.z;
  const fx = Math.sin(site.yaw);
  const fz = -Math.cos(site.yaw);
  const rx = Math.cos(site.yaw);
  const rz = Math.sin(site.yaw);
  return { s: dx * fx + dz * fz, r: dx * rx + dz * rz };
}

/**
 * Airport court: every airfield has its apron, terminal, tower and hangars on
 * the right (+r) side of the runway. This much extra ground beyond the runway
 * edge is graded to the same flat elevation (and falls off smoothly at the
 * court ends), so the whole airport sits on a level shelf instead of clinging
 * to a mountainside.
 */
export const APRON_S0 = -330;
export const APRON_S1 = 330;
export const APRON_DEPTH = 180;
const APRON_FALLOFF = 80;

/** Extra flat half-width on the apron (+r) side of the runway at along-runway coordinate `s`. */
export function apronExtraAt(s: number): number {
  const d = Math.max(APRON_S0 - s, s - APRON_S1, 0);
  return d >= APRON_FALLOFF ? 0 : APRON_DEPTH * (1 - smoothstep(0, APRON_FALLOFF, d));
}

/**
 * Half-width of the graded strip at along-runway coordinate `s`: the paved
 * runway plus shoulders, flaring out along the approach funnel beyond each end.
 */
function gradedHalfWidth(site: LandingSite, s: number, shoulder: number, funnel: number): number {
  const over = Math.max(0, Math.abs(s) - site.length / 2);
  return site.width / 2 + shoulder + Math.min(over, APPROACH_LEN) * funnel;
}

/** Half-width on the side `r` points to: the apron court widens the +r side. */
function flatHalfWidth(site: LandingSite, s: number, r: number, shoulder: number, funnel: number): number {
  return gradedHalfWidth(site, s, shoulder, funnel) + (r > 0 ? apronExtraAt(s) : 0);
}

/** 1 inside the paved strip + apron court + approach funnel, falling to 0 across the graded surround. */
export function landingBlendAt(site: LandingSite, x: number, z: number): number {
  const { s, r } = stripLocal(site, x, z);
  const over = Math.max(0, Math.abs(s) - site.length / 2);
  const ds = Math.max(0, over - APPROACH_LEN);
  const dr = Math.max(0, Math.abs(r) - flatHalfWidth(site, s, r, 6, APPROACH_SLOPE));
  const d = Math.hypot(ds, dr);
  return 1 - smoothstep(0, STRIP_BLEND, d);
}

/** True when (x, z) is on or within `margin` metres of a landing strip, its apron or approach funnels. */
export function nearLandingArea(x: number, z: number, margin = 30): boolean {
  for (const site of LANDING_SITES) {
    const { s, r } = stripLocal(site, x, z);
    const over = Math.max(0, Math.abs(s) - site.length / 2);
    if (over > APPROACH_LEN + margin) continue;
    if (Math.abs(r) < flatHalfWidth(site, s, r, margin + 8, APPROACH_SLOPE)) return true;
  }
  return false;
}

/** 1 inside the flat core (pavement + apron court + shoulders + approach funnel), used to switch off erosion and debris. */
export function landingCoreAt(x: number, z: number): number {
  for (const site of LANDING_SITES) {
    const { s, r } = stripLocal(site, x, z);
    const over = Math.max(0, Math.abs(s) - site.length / 2);
    const ds = Math.max(0, over - APPROACH_LEN);
    const dr = Math.max(0, Math.abs(r) - flatHalfWidth(site, s, r, 10, APPROACH_SLOPE));
    if (ds === 0 && dr === 0) return 1;
    if (ds < 36 && dr < 36) return 1 - smoothstep(0, 36, Math.hypot(ds, dr));
  }
  return 0;
}

/** Pull terrain toward the flat strip elevation so aircraft have somewhere to land. */
export function applyLandingFlatten(x: number, z: number, h: number): number {
  for (const site of LANDING_SITES) {
    const b = landingBlendAt(site, x, z);
    if (b > 0.0005) h += (site.elevation - h) * b;
  }
  return h;
}

/**
 * Find a flat, dry, above-sea spot deep inside one biome for a new airfield.
 * Deterministic lattice scan from the south of the map northward, preferring
 * high biome weight and a level neighbourhood; falls back to a looser threshold
 * if the strict pass finds nothing.
 */
/**
 * Largest |raw height − centre height| over an airfield's footprint: the runway,
 * its graded surround and the apron court on the +r side. Returns Infinity if
 * any of that ground would be under water. Used to pick airfields that sit on
 * real level shelves instead of a mountainside.
 */
function siteFootprintDeviation(x: number, z: number, yaw: number, length: number, width: number, h: number, maxDev: number): number {
  const fx = Math.sin(yaw);
  const fz = -Math.cos(yaw);
  const rx = Math.cos(yaw);
  const rz = Math.sin(yaw);
  let dev = 0;
  for (let s = -length / 2 - 40; s <= length / 2 + 40; s += 70) {
    for (let r = -width / 2 - 40; r <= width / 2 + APRON_DEPTH + 26; r += 24) {
      const hh = blendRawAt(x + fx * s + rx * r, z + fz * s + rz * r);
      if (hh < 8) return Infinity;
      const d = Math.abs(hh - h);
      if (d > dev) dev = d;
      if (dev > maxDev) return dev;
    }
  }
  return dev;
}

function pickBiomeSite(
  id: string,
  name: string,
  biome: Biome,
  yaw: number,
  length: number,
  width: number,
  existing: LandingSite[]
): LandingSite {
  const probe = new Float32Array(BIOME_COUNT);
  const nearExisting = (x: number, z: number): boolean => existing.some((s) => Math.hypot(s.x - x, s.z - z) < 4200);
  for (const strict of [true, false]) {
    const wMin = strict ? 0.72 : 0.5;
    const flatMax = strict ? 40 : 90;
    const footMax = strict ? 50 : 130;
    for (let z = 36000; z >= -44000; z -= 1400) {
      for (let x = -34000; x <= 34000; x += 1400) {
        weightsAt(x, z, probe);
        if (probe[biome] < wMin) continue;
        if (nearExisting(x, z)) continue;
        const h = blendRawAt(x, z);
        if (h < 14 || h > 460) continue;
        let flat = true;
        for (const [ox, oz] of [[-620, 0], [620, 0], [0, -620], [0, 620]]) {
          const hn = blendRawAt(x + ox, z + oz);
          if (hn < 12 || Math.abs(hn - h) > flatMax) {
            flat = false;
            break;
          }
        }
        if (!flat) continue;
        // Runway + apron court must fit on the shelf (not run up a hillside).
        if (siteFootprintDeviation(x, z, yaw, length, width, h, footMax) > footMax) continue;
        return { id, name, x, z, yaw, length, width, elevation: Math.max(14, h + 3) };
      }
    }
  }
  // Last-resort fallback (should never trigger): park it far out on the lattice.
  return { id, name, x: 0, z: 30000, yaw, length, width, elevation: 14 };
}

/**
 * Deterministic airfield sites, picked from the live fields at module load.
 *  1. Alpine Valley     — start valley, straight ahead of the first cruise.
 *  2. Megacity Basin    — beside the megacity on the northbound route.
 *  3. Coral Island      — a flat island top out in the desert-coast ocean.
 *  4–8. One per newer biome: Glacier, Arctic, Rainforest, Canyon, Dunes.
 */
function pickLandingSites(): LandingSite[] {
  const sites: LandingSite[] = [];
  // 1. Home airfield: a broad alpine shelf (not a narrow ravine) so the runway
  //    and its apron court sit on level ground with gentle embankments.
  sites.push({ id: 'alpine', name: 'Alpine Valley', x: 1600, z: 3600, yaw: 0, length: 1250, width: 48, elevation: 0 });
  // 2. Megacity: strongest city weight along the x = 0 corridor, shifted sideways off the towers' densest line.
  {
    let bestZ = -6400;
    let bestW = -1;
    const w = new Float32Array(BIOME_COUNT);
    for (let z = START_Z - 1800; z >= START_Z - 15000; z -= 150) {
      weightsAt(0, z, w);
      if (w[1] > bestW) {
        bestW = w[1];
        bestZ = z;
      }
    }
    let x = -1500;
    for (const cx of [-1500, 1500, -2300, 2300, 0]) {
      weightsAt(cx, bestZ, w);
      if (w[1] > 0.55) {
        x = cx;
        break;
      }
    }
    sites.push({ id: 'city', name: 'Megacity Basin', x, z: bestZ, yaw: 0, length: 1300, width: 54, elevation: 0 });
  }
  // 3. Coast island: scan the hot/dry belt for a broad, level, dry shelf above
  //    the water — the runway, its apron court and the approach must all stay
  //    on land and on level ground, so the airport is not perched on a knoll.
  {
    const w = new Float32Array(BIOME_COUNT);
    let best: { x: number; z: number; h: number; dev: number } | null = null;
    outer: for (let z = START_Z; z >= -52000; z -= 400) {
      for (let x = -30000; x <= 30000; x += 400) {
        weightsAt(x, z, w);
        if (w[3] < 0.72) continue;
        const h = blendRawAt(x, z);
        if (h < 14 || h > 96) continue;
        const dev = siteFootprintDeviation(x, z, 0.35, 1250, 46, h, 46);
        if (dev > 46) continue;
        if (!best || dev < best.dev) best = { x, z, h, dev };
        if (dev <= 14) break outer;
      }
    }
    if (best) sites.push({ id: 'island', name: 'Coral Island', x: best.x, z: best.z, yaw: 0.35, length: 1250, width: 46, elevation: best.h + 4 });
  }
  for (const s of sites) {
    if (s.elevation === 0) s.elevation = Math.max(14, blendRawAt(s.x, s.z));
  }
  // 4–8. One airfield per newer biome.
  sites.push(pickBiomeSite('glacier', 'Glacier Base', Biome.Glacier, 0.55, 1300, 48, sites));
  sites.push(pickBiomeSite('arctic', 'Arctic Outpost', Biome.Arctic, 0.2, 1200, 46, sites));
  sites.push(pickBiomeSite('jungle', 'Rainforest Clearing', Biome.Jungle, 0.9, 1200, 46, sites));
  sites.push(pickBiomeSite('canyon', 'Canyon Mesa', Biome.Canyon, 1.25, 1300, 48, sites));
  sites.push(pickBiomeSite('dunes', 'Dune Oasis', Biome.Dunes, 0.6, 1300, 48, sites));
  return sites;
}

export const LANDING_SITES: LandingSite[] = pickLandingSites();

/** The home airfield (Alpine Valley): the sim starts parked on its runway. */
export const HOME_SITE: LandingSite = LANDING_SITES[0];

/**
 * Blended pre-erosion height at world (x, z), with weights already resolved.
 * Pass `splash` to skip biomes whose weight is negligible.
 */
export function rawHeightWithWeights(x: number, z: number, w: Float32Array): number {
  let h = 0;
  for (let i = 0; i < BIOME_COUNT; i++) {
    const wi = w[i];
    if (wi > 0.002) h += wi * RAW_FNS[i](x, z);
  }
  return applyLandingFlatten(x, z, h);
}

export function rawHeightAt(x: number, z: number): number {
  weightsAt(x, z, BLEND_W);
  return rawHeightWithWeights(x, z, BLEND_W);
}

/** Lava glow mask from erosion products + weights, 0..1. */
export function lavaGlowAt(weightVolcanic: number, height: number, flow: number, sed: number, wx: number, wz: number): number {
  if (weightVolcanic < 0.02) return 0;
  const hot = (1 - smoothstep(210, 420, height)) * (0.35 + 0.65 * smoothstep(0.35, 0.75, sed + flow * 0.6));
  const cracks = smoothstep(0.42, 0.72, ridged(wx * 0.006, wz * 0.006, 2, 313));
  const seam = cracks * (0.5 + 0.5 * flow);
  return clamp(weightVolcanic * Math.max(hot * cracks * 1.35, seam * 0.85), 0, 1);
}

/** Forest density for pine scatter (alpine ground below the tree line). */
export function pineDensityAt(weightAlpine: number, height: number, slope: number, wx: number, wz: number): number {
  if (weightAlpine < 0.15) return 0;
  const band = smoothstep(58, 110, height) * (1 - smoothstep(330, 430, height + slope * 160));
  const patch = smoothstep(0.42, 0.62, fbm(wx * 0.0042 + 3.3, wz * 0.0042 - 8.8, 2, 331));
  const flat = 1 - smoothstep(0.28, 0.5, slope);
  return clamp(weightAlpine * band * patch * flat, 0, 1);
}

/**
 * Evergreen forest on the coast: island interiors and sheltered lowland
 * patches. Trees need genuinely dry, elevated ground — the band starts 14 m
 * above sea level so nothing ever stands in the surf, on wet flats or in the
 * open sea.
 */
export function coastPineDensityAt(weightCoast: number, height: number, slope: number, wx: number, wz: number): number {
  if (weightCoast < 0.2 || height < 14) return 0;
  // Only genuinely above the surf, below the wind-bitten summits, not on cliffs.
  const band = smoothstep(14, 28, height) * (1 - smoothstep(84, 136, height + slope * 90));
  const patch = smoothstep(0.36, 0.56, fbm(wx * 0.0058 + 8.1, wz * 0.0058 - 2.4, 2, 353));
  const flat = 1 - smoothstep(0.3, 0.58, slope);
  return clamp(weightCoast * band * patch * flat * 1.25, 0, 1);
}

/** Rainforest canopy density: dense, tall, and only on dry ground above the rivers. */
export function jungleDensityAt(weightJungle: number, height: number, slope: number, wx: number, wz: number): number {
  if (weightJungle < 0.2 || height < 16) return 0;
  const band = smoothstep(16, 32, height) * (1 - smoothstep(310, 400, height + slope * 140));
  const patch = smoothstep(0.3, 0.5, fbm(wx * 0.005 + 2.6, wz * 0.005 - 6.3, 2, 367));
  const flat = 1 - smoothstep(0.36, 0.62, slope);
  return clamp(weightJungle * band * patch * flat * 1.35, 0, 1);
}

/**
 * Basalt spire scatter on volcanic walls — dry ground only. Spires used to
 * spawn wherever the volcanic weight was high, including the seabed off the
 * coast, where their tops stuck out of the water as black pillars at night.
 */
export function spireDensityAt(weightVolcanic: number, height: number, slope: number, wx: number, wz: number): number {
  if (weightVolcanic < 0.2 || height < 12) return 0;
  const patch = smoothstep(0.55, 0.7, fbm(wx * 0.0051 - 3.7, wz * 0.0051 + 2.2, 2, 347));
  // Rise out cleanly above the shoreline; thin out on the high cinder slopes.
  const band = smoothstep(12, 46, height) * (1 - smoothstep(380, 480, height));
  return clamp(weightVolcanic * patch * smoothstep(0.1, 0.3, slope) * band, 0, 1);
}
