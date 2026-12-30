/**
 * Shared atmosphere uniforms + GLSL snippets. Every custom material spreads
 * the same uniform objects, so one update per frame drives sky, terrain,
 * water, city and vapor cone together — and the whole palette morphs smoothly
 * as the temperature/humidity fields slide from one region into the next and
 * the sun travels through a live day/night cycle.
 */
import * as THREE from 'three';
import { TAU, clamp, fract, smoothstep } from '../core/noise';

/** Seconds for one full day → night → day cycle on the world clock. */
export const DAY_LENGTH = 480;
/** Phase at t = 0 (0 = sunrise, 0.25 = noon, 0.5 = sunset, 0.75 = midnight). */
export const DAY_START_PHASE = 0.11;

/** Fraction of the current day cycle, 0..1, for a time in seconds. */
export function dayPhaseAt(time: number): number {
  return fract(DAY_START_PHASE + time / DAY_LENGTH);
}

const SUN_TMP = new THREE.Vector3();

/**
 * Sun direction for the world clock. The sun rises east, arcs high over the
 * northern horizon around local noon and sets west, then continues below the
 * horizon (night). `out.y` is the sine of the sun's elevation.
 */
export function sunDirectionAt(time: number, out: THREE.Vector3): THREE.Vector3 {
  const th = dayPhaseAt(time) * TAU;
  const s = Math.sin(th);
  out.set(0.8 * Math.cos(th), 0.92 * s, -0.58 - 0.12 * s);
  return out.normalize();
}

/** Sine of the sun's elevation at a given clock time (negative = below horizon). */
export function sunElevationAt(time: number): number {
  return sunDirectionAt(time, SUN_TMP).y;
}

/** Daylight factor 0..1: 0 in full night, 1 once the sun is comfortably up. */
export function daylightAt(time: number): number {
  return smoothstep(-0.09, 0.2, sunElevationAt(time));
}

/** Local clock label for the HUD, e.g. "08:42 · DAY". Phase 0 = 06:00 sunrise. */
export function dayClockLabel(time: number): string {
  const hours = (6 + dayPhaseAt(time) * 24) % 24;
  const hh = Math.floor(hours);
  const mm = Math.floor((hours - hh) * 60);
  const elev = sunElevationAt(time);
  const part = elev > 0.22 ? 'DAY' : elev > -0.04 ? (dayPhaseAt(time) < 0.5 ? 'DAWN' : 'DUSK') : 'NIGHT';
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} · ${part}`;
}

/** Live sun direction. Mutated in place by updateDayCycle so every material sees it. */
export const SUN_DIR = sunDirectionAt(0, new THREE.Vector3());

/** Synodic month in world seconds (29.53 days × DAY_LENGTH). */
export const LUNAR_MONTH = 29.53 * DAY_LENGTH;

/**
 * Advance the world clock: writes the current sun direction and the moon
 * direction / illuminated fraction (0 = new moon, 0.5 → 1 = full) into atmo.
 * The moon drifts ahead of the sun a little each day like the real one, so it
 * spins through its phases over ~30 world days.
 */
export function updateDayCycle(time: number): void {
  sunDirectionAt(time, SUN_DIR);
  atmo.uSunDir.value.copy(SUN_DIR);
  const p = fract(time / LUNAR_MONTH);
  // Phase angle around the sun line: 0 = new moon (with the sun), 0.5 = full (opposite).
  const a = p * TAU;
  MOON_PERP.crossVectors(UP, SUN_DIR).normalize();
  MOON_TMP.copy(SUN_DIR).multiplyScalar(Math.cos(a)).addScaledVector(MOON_PERP, Math.sin(a)).normalize();
  atmo.uMoonDir.value.copy(MOON_TMP);
  atmo.uMoonPhase.value = (1 - Math.cos(a)) * 0.5;
}

const UP = new THREE.Vector3(0, 1, 0);
const MOON_PERP = new THREE.Vector3();
const MOON_TMP = new THREE.Vector3();

/** Palette per biome in Biome order: alpine, city, volcanic, coast, jungle, glacier, arctic, canyon, dunes. */
export const ATMOS_PRESETS = [
  { fog: 0x9cc0ea, density: 0.00020, sky: 0x4f8fe0, zenith: 0x1b4a98, cloud: 0xffffff, sun: 0xfff1da, ambSky: 0x9cc3f0, ambGround: 0x49546a },
  { fog: 0x8b7bb8, density: 0.00021, sky: 0x6257ac, zenith: 0x211c50, cloud: 0xd6c6f4, sun: 0xffc27a, ambSky: 0xa898dc, ambGround: 0x3a3456 },
  { fog: 0xb0603f, density: 0.00022, sky: 0x8c4832, zenith: 0x2b1410, cloud: 0x6e4a40, sun: 0xffab5e, ambSky: 0xc07752, ambGround: 0x38221c },
  { fog: 0xacd4ee, density: 0.00019, sky: 0x49a4ea, zenith: 0x1e6cd0, cloud: 0xffffff, sun: 0xfff6e2, ambSky: 0xa8d6f4, ambGround: 0x8b8468 },
  { fog: 0x9dcdc0, density: 0.00021, sky: 0x4e9f9a, zenith: 0x17506a, cloud: 0xf2fff8, sun: 0xfff0c8, ambSky: 0x9fd8c8, ambGround: 0x3a5140 },
  { fog: 0xb9d8f4, density: 0.00018, sky: 0x62a8ec, zenith: 0x1f5cc0, cloud: 0xffffff, sun: 0xfffaf0, ambSky: 0xb6daf6, ambGround: 0x8fa6bc },
  { fog: 0xc4def6, density: 0.00019, sky: 0x6fb2ea, zenith: 0x245fba, cloud: 0xffffff, sun: 0xfff8ee, ambSky: 0xbcdcf6, ambGround: 0x9aa8b8 },
  { fog: 0xd99a74, density: 0.00021, sky: 0x5c9ad8, zenith: 0x1c4f9e, cloud: 0xfff0e0, sun: 0xffe6c2, ambSky: 0xd0b49c, ambGround: 0x6a4434 },
  { fog: 0xe9c48d, density: 0.00021, sky: 0x5aa4e2, zenith: 0x1e58ac, cloud: 0xfff8ea, sun: 0xffecc8, ambSky: 0xdcc8a4, ambGround: 0x806040 }
] as const;

export const atmo = {
  uTime: { value: 0 },
  uCamPos: { value: new THREE.Vector3() },
  uSunDir: { value: SUN_DIR.clone() },
  uFogColor: { value: new THREE.Color(ATMOS_PRESETS[0].fog) },
  uFogDensity: { value: ATMOS_PRESETS[0].density },
  uSkyColor: { value: new THREE.Color(ATMOS_PRESETS[0].sky) },
  uZenithColor: { value: new THREE.Color(ATMOS_PRESETS[0].zenith) },
  uCloudColor: { value: new THREE.Color(ATMOS_PRESETS[0].cloud) },
  uSunColor: { value: new THREE.Color(ATMOS_PRESETS[0].sun) },
  uAmbSky: { value: new THREE.Color(ATMOS_PRESETS[0].ambSky) },
  uAmbGround: { value: new THREE.Color(ATMOS_PRESETS[0].ambGround) },
  /** 0 = full day, 1 = full night (drives stars, moon and cloud dimming). */
  uNight: { value: 0 },
  /** Unit direction from the viewer toward the moon. */
  uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
  /** Illuminated fraction of the lunar disc, 0 = new moon … 1 = full moon. */
  uMoonPhase: { value: 0 }
};

const target = {
  fog: new THREE.Color(),
  sky: new THREE.Color(),
  zenith: new THREE.Color(),
  cloud: new THREE.Color(),
  sun: new THREE.Color(),
  ambSky: new THREE.Color(),
  ambGround: new THREE.Color()
};
const tmp = new THREE.Color();

// Night + twilight grade applied on top of the biome palette.
const NIGHT = {
  fog: new THREE.Color(0x0a1322),
  sky: new THREE.Color(0x0b1a33),
  zenith: new THREE.Color(0x02050d),
  cloud: new THREE.Color(0x1a2338),
  sun: new THREE.Color(0x6f8fd6),
  ambSky: new THREE.Color(0x1c2c4c),
  ambGround: new THREE.Color(0x080b12)
};
/** Sunset grade: deep orange. Used while the sun is on the western (afternoon) side. */
const SUNSET = {
  fog: new THREE.Color(0xff8a4a),
  sky: new THREE.Color(0xff7a3c),
  zenith: new THREE.Color(0x3b3f86),
  cloud: new THREE.Color(0xffb07a),
  sun: new THREE.Color(0xff7a22)
};
/** Sunrise grade: soft pink. Used while the sun is on the eastern (morning) side. */
const SUNRISE = {
  fog: new THREE.Color(0xffb0cc),
  sky: new THREE.Color(0xff9ac0),
  zenith: new THREE.Color(0x3f4b8c),
  cloud: new THREE.Color(0xffc8dc),
  sun: new THREE.Color(0xff86a8)
};
/** Night light floor so moonlit terrain stays readable. */
const NIGHT_MIX = 0.9;

/**
 * Blend the four atmosphere presets by the world's biome weights, then grade
 * for the current sun elevation (twilight warmth, night blue).
 */
export function updateAtmosphere(weights: Float32Array, dt: number, immediate = false): void {
  target.fog.setRGB(0, 0, 0);
  target.sky.setRGB(0, 0, 0);
  target.zenith.setRGB(0, 0, 0);
  target.cloud.setRGB(0, 0, 0);
  target.sun.setRGB(0, 0, 0);
  target.ambSky.setRGB(0, 0, 0);
  target.ambGround.setRGB(0, 0, 0);
  let dens = 0;
  const nPresets = Math.min(weights.length, ATMOS_PRESETS.length);
  for (let i = 0; i < nPresets; i++) {
    const w = weights[i];
    if (w <= 0.0001) continue;
    const p = ATMOS_PRESETS[i];
    target.fog.add(tmp.setHex(p.fog).multiplyScalar(w));
    target.sky.add(tmp.setHex(p.sky).multiplyScalar(w));
    target.zenith.add(tmp.setHex(p.zenith).multiplyScalar(w));
    target.cloud.add(tmp.setHex(p.cloud).multiplyScalar(w));
    target.sun.add(tmp.setHex(p.sun).multiplyScalar(w));
    target.ambSky.add(tmp.setHex(p.ambSky).multiplyScalar(w));
    target.ambGround.add(tmp.setHex(p.ambGround).multiplyScalar(w));
    dens += p.density * w;
  }

  // ——— Day / night grade from the live sun elevation ———
  const elev = SUN_DIR.y;
  const day = smoothstep(-0.09, 0.2, elev);
  // Golden hour peaks with the sun just above the horizon, fades into night.
  // The sun rises in the east (+X) and sets in the west (−X): the twilight
  // grade is pink on the sunrise side and orange on the sunset side.
  const twilight = (1 - smoothstep(0.0, 0.3, Math.abs(elev))) * smoothstep(-0.22, 0.02, elev);
  const side = smoothstep(-0.22, 0.22, SUN_DIR.x);
  tmp.copy(SUNSET.fog).lerp(SUNRISE.fog, side);
  target.fog.lerp(tmp, twilight * 0.98);
  tmp.copy(SUNSET.sky).lerp(SUNRISE.sky, side);
  target.sky.lerp(tmp, twilight * 0.85);
  tmp.copy(SUNSET.zenith).lerp(SUNRISE.zenith, side);
  target.zenith.lerp(tmp, twilight * 0.6);
  tmp.copy(SUNSET.cloud).lerp(SUNRISE.cloud, side);
  target.cloud.lerp(tmp, twilight * 0.9);
  tmp.copy(SUNSET.sun).lerp(SUNRISE.sun, side);
  target.sun.lerp(tmp, twilight * 0.95);
  const nightK = (1 - day) * NIGHT_MIX;
  target.fog.lerp(NIGHT.fog, nightK);
  target.sky.lerp(NIGHT.sky, nightK);
  target.zenith.lerp(NIGHT.zenith, nightK);
  target.cloud.lerp(NIGHT.cloud, nightK);
  target.sun.lerp(NIGHT.sun, (1 - day) * 0.92);
  target.ambSky.lerp(NIGHT.ambSky, nightK);
  target.ambGround.lerp(NIGHT.ambGround, nightK);
  // A little haze after dark.
  dens *= 1 + (1 - day) * 0.25;

  const k = immediate ? 1 : Math.min(1, dt * 1.6);
  atmo.uFogColor.value.lerp(target.fog, k);
  atmo.uSkyColor.value.lerp(target.sky, k);
  atmo.uZenithColor.value.lerp(target.zenith, k);
  atmo.uCloudColor.value.lerp(target.cloud, k);
  atmo.uSunColor.value.lerp(target.sun, k);
  atmo.uAmbSky.value.lerp(target.ambSky, k);
  atmo.uAmbGround.value.lerp(target.ambGround, k);
  atmo.uFogDensity.value += (dens - atmo.uFogDensity.value) * k;
  atmo.uNight.value += ((1 - day) - atmo.uNight.value) * k;
}

/** Exponential-squared distance fog shared by all lit scene shaders. */
export const GLSL_FOG = /* glsl */ `
uniform vec3 uFogColor;
uniform float uFogDensity;
vec3 applyFog(vec3 col, vec3 worldPos, vec3 camPos) {
  // Haze thins out with the camera's altitude (clear views from above the cloud
  // deck) and disappears entirely in space past ~50-65 km.
  float hf = (1.0 - 0.78 * smoothstep(2500.0, 11000.0, camPos.y)) * (1.0 - smoothstep(30000.0, 65000.0, camPos.y));
  float d = length(worldPos - camPos) * uFogDensity * hf;
  // Cubic (not squared) falloff: the near field stays crisp so ridges 2-4 km
  // out keep their contrast, while the edge of the streamed world (~6.6 km)
  // still dissolves into haze.
  float f = 1.0 - exp(-d * d * d);
  return mix(col, uFogColor, clamp(f, 0.0, 1.0));
}
`;

/** Analytic sky gradient used by the sky dome (and mirrored in water reflections). */
export const GLSL_SKY = /* glsl */ `
uniform vec3 uSkyColor;
uniform vec3 uZenithColor;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform vec3 uCloudColor;
vec3 skyGradient(vec3 dir) {
  float y = clamp(dir.y, -0.2, 1.0);
  float t = pow(clamp(y, 0.0, 1.0), 0.55);
  vec3 col = mix(uSkyColor, uZenithColor, t);
  col = mix(col, uFogColor * 1.04, pow(1.0 - clamp(y, 0.0, 1.0), 6.0) * 0.85);
  float s = max(dot(normalize(dir), normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 10.0) * 0.07 + pow(s, 90.0) * 0.18);
  return col;
}
`;

/** Cheap hash/value noise helpers available to every fragment shader. */
export const GLSL_NOISE = /* glsl */ `
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += vnoise2(p) * a;
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s;
}
`;

void clamp;
