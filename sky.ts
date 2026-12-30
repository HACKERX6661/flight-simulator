/**
 * Sky dome + cloud deck.
 *
 *  • Sky dome: analytic gradient, HDR sun disc, a star field pinned to the
 *    celestial sphere (cube-face projection → stars never slide when the
 *    camera turns), the moon opposite the sun, and a high cloud veil driven by
 *    wind. The veil fades out once you climb above the cloud deck.
 *  • Cloud deck: a real, world-anchored sheet of cumulus tops at CLOUD_ALT
 *    that drifts with the wind. Below it you see the darker cloud bases; climb
 *    through and you break out into a clear sky over a rolling sea of clouds.
 */
import * as THREE from 'three';
import { atmo, GLSL_FOG, GLSL_NOISE, GLSL_SKY } from './shared';

/** Altitude (m MSL) of the cloud deck: climb through it to reach the cloud sea. */
export const CLOUD_ALT = 2050;

const vert = /* glsl */ `
varying vec3 vDir;
void main() {
  // The dome is only translated to the camera (never rotated), so the local
  // position IS the fixed world-space look direction.
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}
`;

const frag = /* glsl */ `
${GLSL_FOG}
${GLSL_SKY}
${GLSL_NOISE}
uniform vec3 uCamPos;
uniform float uTime;
uniform float uNight;
uniform vec3 uAmbSky;
uniform vec3 uMoonDir;
uniform float uMoonPhase;
varying vec3 vDir;

// Fixed celestial star field: project the ray onto a cube face and light up
// jittered points inside a face-aligned grid. Every star therefore has one
// constant world direction — panning or rolling the camera can never move it.
float starField(vec3 dir) {
  vec3 ad = abs(dir);
  vec2 uv;
  float face;
  if (ad.x >= ad.y && ad.x >= ad.z) {
    uv = dir.yz / ad.x;
    face = dir.x > 0.0 ? 0.0 : 1.0;
  } else if (ad.y >= ad.z) {
    uv = dir.xz / ad.y;
    face = dir.y > 0.0 ? 2.0 : 3.0;
  } else {
    uv = dir.xy / ad.z;
    face = dir.z > 0.0 ? 4.0 : 5.0;
  }
  float total = 0.0;
  // Two layers: many faint stars on a fine grid, fewer bright ones on a coarse grid.
  for (int layer = 0; layer < 2; layer++) {
    float cells = layer == 0 ? 58.0 : 23.0;
    vec2 sp = (uv * 0.5 + 0.5) * cells;
    vec2 cell = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float base = face * 17.31 + float(layer) * 5.7;
    float h = hash21(cell + vec2(base, base * 0.37 + 3.1));
    float h2 = hash21(cell * 1.31 + vec2(base + 9.2, base * 0.11 + 7.7));
    float present = step(layer == 0 ? 0.78 : 0.9, h);
    vec2 jit = vec2(h2, fract(h2 * 13.7 + h * 7.13)) - 0.5;
    float d = length(f - jit * 0.62);
    float size = layer == 0 ? 0.115 : 0.16;
    float core = smoothstep(size, 0.0, d);
    float bright = (layer == 0 ? 0.42 : 1.0) * (0.55 + 0.45 * fract(h * 31.7));
    total += present * core * bright;
  }
  return total;
}

void main() {
  vec3 dir = normalize(vDir);
  vec3 sunD = normalize(uSunDir);
  vec3 col = skyGradient(dir);

  // ——— Space: above ~45-85 km the blue sky fades to black, the sun and stars
  // come out even in daylight and the cloud veil / horizon haze disappear ———
  float space = smoothstep(45000.0, 85000.0, uCamPos.y);
  float skyGain = mix(1.0, 0.01, space);
  col *= skyGain;

  // ——— Night sky: stars + moon (fade in as the sun drops below the horizon) ———
  float dark = max(uNight, space * 0.96);
  if (dark > 0.01) {
    float tw = 0.78 + 0.22 * sin(uTime * 2.3 + dir.x * 61.0 + dir.z * 47.0);
    float stars = starField(dir) * tw * smoothstep(-0.22, 0.2, dir.y);
    col += vec3(0.82, 0.9, 1.0) * stars * dark * 2.1;

    // ——— Phased moon ———
    // A terminator ellipse sweeps across the disc as the synodic month runs:
    // uMoonPhase = 0 is new (all dark), 0.5 is first/last quarter, 1 is full.
    vec3 moonD = normalize(uMoonDir);
    float m = max(dot(dir, moonD), 0.0);
    vec3 q = dir - moonD * m;                      // projected offset from the moon centre
    float R = 0.026;                                // apparent disc radius (radians)
    vec3 u = q / R;                                 // position inside the disc, |u| = 1 at the limb
    float ul = length(u);
    float disc = smoothstep(1.0, 0.88, ul);
    vec3 tx = normalize(cross(moonD, vec3(0.0, 1.0, 0.0)) + vec3(0.0001, 0.0, 0.0));
    vec3 ty = cross(moonD, tx);
    vec2 quv = vec2(dot(u, tx), dot(u, ty));
    // Lit-side test: the near-side surface normal at disc position u is
    // n = −moonD·sqrt(1 − |u|²) + u; the surface is lit where n points sunward.
    // uMoonPhase sets moonD·sunD = 1 − 2·phase (0 = new, 0.5 = quarter, 1 = full).
    float elong = dot(sunD, moonD);
    float nDotS = -elong * sqrt(max(0.0, 1.0 - ul * ul)) + dot(u, sunD);
    float lit = smoothstep(-0.04, 0.06, nDotS);
    float mar = fbm2(quv * 2.3 + vec2(3.7, 1.9));
    float maria = mix(0.6, 1.0, smoothstep(0.38, 0.64, mar));
    float limb = sqrt(max(0.0, 1.0 - ul * ul));
    vec3 moonTint = vec3(0.9, 0.93, 1.0);
    float moonUp = smoothstep(-0.03, 0.06, moonD.y);
    col += moonTint * maria * (0.5 + 0.5 * limb) * disc * (lit * 2.3 + 0.045) * dark * moonUp;
    // Soft halo that strengthens toward full moon.
    col += vec3(0.42, 0.55, 0.9) * pow(m, 160.0) * (0.18 + 0.62 * uMoonPhase) * dark * 0.55;
  }

  // ——— HDR sun disc + soft halo (feeds bloom and the god-ray pass) ———
  // Near the horizon the disc sinks toward the horizon haze and takes the
  // warm sunrise/sunset tint from uSunColor instead of blowing out white.
  float s = max(dot(dir, sunD), 0.0);
  float sunUp = smoothstep(-0.08, 0.04, sunD.y);
  float sunLow = smoothstep(-0.02, 0.16, sunD.y);
  col += uSunColor * smoothstep(0.99955, 0.9998, s) * mix(7.0, 20.0, sunLow) * sunUp * (1.0 + space * 1.4);
  col += uSunColor * pow(s, 360.0) * mix(2.0, 1.2, space) * sunUp;

  // ——— High cloud veil (fades away once the camera rises above the deck) ———
  // Above the cloud deck the real 3D cumulus sheet below takes over, leaving a
  // clean deep sky overhead for the cloud sea.
  float aboveDeck = smoothstep(${CLOUD_ALT.toFixed(1)} - 320.0, ${CLOUD_ALT.toFixed(1)} + 420.0, uCamPos.y);
  float veil = (1.0 - aboveDeck) * (1.0 - smoothstep(0.25, 0.75, dir.y) * 0.65) * (1.0 - space);
  if (dir.y > 0.004 && veil > 0.01) {
    vec2 uv = dir.xz / (dir.y + 0.14);
    // Prevailing wind: layers drift at different speeds → clouds roll and morph.
    vec2 wind = vec2(1.0, 0.38);
    vec2 p1 = uv * 0.95 + wind * uTime * 0.052;
    float a = fbm2(p1);
    float b = fbm2(uv * 2.45 + wind * uTime * 0.031 - a * 1.35 + vec2(3.7, 1.9));
    float fine = fbm2(uv * 6.2 + wind * uTime * 0.072 + b * 0.8);
    // Slow coverage breathing so the sky never looks frozen even at a glance.
    float shift = 0.05 * sin(uTime * 0.021 + uv.x * 0.15);
    float lo = 0.54 - shift;
    float hi = 0.86 - shift;
    float density = smoothstep(lo, hi, a * 0.62 + b * 0.3 + fine * 0.16 + 0.1);
    float fade = smoothstep(0.0, 0.2, dir.y);

    // Pseudo self-shadowing: sample density displaced toward the sun.
    vec2 push = sunD.xz * 0.15;
    vec2 p2 = (uv + push) * 0.95 + wind * uTime * 0.052;
    float a2 = fbm2(p2);
    float b2 = fbm2((uv + push) * 2.45 + wind * uTime * 0.031 - a2 * 1.35 + vec2(3.7, 1.9));
    float toward = smoothstep(lo, hi, a2 * 0.62 + b2 * 0.3 + fine * 0.16 + 0.1);

    vec3 cloud = mix(uCloudColor * 0.58, uCloudColor, 1.0 - toward);
    // Warm rim on clouds near the sun, strongest at sunrise/sunset.
    cloud += uSunColor * pow(s, 9.0) * 0.38 * (1.0 - toward * 0.6) * (1.0 - uNight * 0.85);
    col = mix(col, cloud, clamp(density * fade * 0.74 * veil, 0.0, 1.0));
  }

  // High-altitude horizon haze: from up here the far cloud sea dissolves into a pale band.
  float hazeBand = aboveDeck * (1.0 - smoothstep(0.0, 0.16, abs(dir.y + 0.015))) * 0.35 * (1.0 - space);
  col = mix(col, uFogColor * 1.06, hazeBand);

  col = mix(col, uFogColor, smoothstep(0.03, -0.1, dir.y) * (1.0 - space));
  gl_FragColor = vec4(col, 1.0);
}
`;

/* ————————————————————— Cloud deck (real 3D cloud sea) ————————————————————— */

const deckVert = /* glsl */ `
varying vec3 vPosW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const deckFrag = /* glsl */ `
${GLSL_FOG}
${GLSL_SKY}
${GLSL_NOISE}
uniform vec3 uCamPos;
uniform float uTime;
uniform float uNight;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
varying vec3 vPosW;

// Cumulus density field: one warped fbm of big billows modulated by a finer
// octave. Mean ≈ 0.48 with a spread of ≈ ±0.09, so a coverage threshold in the
// 0.36-0.38 range gives a rolling sea of cloud with open lakes between towers.
float cloudDensity(vec2 p) {
  vec2 wind = vec2(1.0, 0.38) * uTime * 14.0;
  vec2 q = p + wind;
  float warp = vnoise2(q * 0.00006 + vec2(3.1, 8.4));
  vec2 qq = q + (warp - 0.5) * 3200.0;
  float big = fbm2(qq * 0.00009 + vec2(1.7, 4.2));
  float mid = fbm2(qq * 0.00042 + big * 1.3 + vec2(5.2, 1.3));
  return big * 0.62 + mid * 0.38;
}

void main() {
  vec3 toCam = uCamPos - vPosW;
  float dist = length(toCam);
  vec2 p = vPosW.xz;

  // The sea runs out toward the horizon and dissolves into haze instead of
  // ending at a hard plane edge. (The plane is 52 km across and follows the
  // camera, so the haze ring sits just inside the plane's rim.)
  float edge = 1.0 - smoothstep(12000.0, 23000.0, dist);
  if (edge <= 0.002) discard;

  float d = cloudDensity(p);
  // Deck coverage: roughly three quarters of the sky is cloud with open lakes
  // between the billows, breathing slowly as the wind shifts the field.
  float cover = 0.37 - 0.022 * sin(uTime * 0.013 + p.x * 0.00004);
  float body = smoothstep(cover, cover + 0.075, d);
  if (body <= 0.003) discard;

  // Sun-facing slope, sampled 1.4 km toward the sun's azimuth. The density
  // varies over kilometres, so the sample has to be that wide to register:
  // sun-facing flanks brighten, lee flanks fall into blue-grey shadow, and
  // that contrast is what reads as puffy cauliflower tops from above.
  vec2 sunXZ = normalize(uSunDir.xz + vec2(1e-4, 0.0));
  float dSun = cloudDensity(p + sunXZ * 1400.0);
  float slope = clamp((dSun - d) * 14.0, -1.0, 1.0);
  // Tower height above the deck base, plus ~500 m crown bumps that ride the wind.
  float thick = smoothstep(cover + 0.02, cover + 0.24, d);
  vec2 wind = vec2(1.0, 0.38) * uTime * 14.0;
  vec2 cf = (p + wind) * 0.0021;
  float crown = vnoise2(cf + vec2(4.7, 9.3)) + 0.5 * vnoise2(cf * 2.3 + vec2(1.1, 5.7)) - 0.75;

  vec3 sunD = normalize(uSunDir);
  float sunUp = smoothstep(-0.08, 0.1, sunD.y);
  float day = 1.0 - uNight;

  // Albedo: sunlit heads are near-white and pick up the sun's colour (warm at
  // dawn/dusk), lee sides are blue-grey sky-lit cloud rather than black.
  vec3 litTop = uCloudColor * (0.62 + 0.4 * uAmbSky) + uSunColor * (0.1 + 0.38 * thick + 0.2 * max(slope, 0.0)) * sunUp;
  vec3 shade = mix(uAmbGround, uAmbSky, 0.45) * 0.72 + uCloudColor * 0.03 * day;
  float light = clamp(0.36 + 0.58 * slope + (thick - 0.42) * 0.5 + crown * 1.3, 0.0, 1.0);
  vec3 col = mix(shade, litTop, light);
  // Thinning fringe: the skirt of each billow sits in its own shade, which
  // gives every cloud edge definition against the water or ground below.
  col *= mix(0.72, 1.0, body);
  // Moonlit cloud keeps a faint cool glow at night so the sea stays readable.
  col += vec3(0.05, 0.07, 0.11) * uNight * thick * day;

  // Looking up from underneath, the deck is a grey-blue ceiling.
  float below = 1.0 - smoothstep(${CLOUD_ALT.toFixed(1)} - 60.0, ${CLOUD_ALT.toFixed(1)} + 180.0, uCamPos.y);
  vec3 under = mix(uAmbGround, uAmbSky, 0.4) * (0.56 + 0.34 * thick);
  col = mix(col, under, below * 0.78);

  // Silver lining: bright rims where thin edges face the sun.
  vec3 V = normalize(uCamPos - vPosW);
  float towardSun = max(dot(-V, sunD), 0.0);
  col += uSunColor * pow(towardSun, 9.0) * (1.0 - thick * 0.6) * 0.5 * sunUp;

  // Opaque heads, feathered rims: the thinnest cloud melts into the gaps.
  float alpha = clamp(body * 1.2, 0.0, 1.0) * edge * (0.86 + 0.14 * thick);
  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, alpha);
}
`;

export function createSkyDome(): THREE.Mesh {
  const geo = new THREE.SphereGeometry(1, 40, 24);
  const mat = new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { ...atmo },
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.setScalar(9000);
  mesh.frustumCulled = false;
  mesh.renderOrder = -100;
  mesh.name = 'sky';
  return mesh;
}

/** The rolling sea of cumulus at CLOUD_ALT — fly through it and look down on it. */
export function createCloudDeck(): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(52000, 52000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    vertexShader: deckVert,
    fragmentShader: deckFrag,
    uniforms: { ...atmo },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = CLOUD_ALT;
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  mesh.name = 'cloud-deck';
  return mesh;
}
