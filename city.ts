/**
 * Megacity façade material with GLSL interior mapping.
 *
 * Each wall of an instanced tower box is split into a window grid. For glass
 * pixels the view ray is traced into a virtual room behind the pane
 * (tangent-space ray/box intersection) and shaded with a lamp falloff, back
 * wall, side walls, ceiling with a light fixture, floor and a furniture
 * silhouette. Lit/unlit windows, warm/cool moods, shopfront ground floors and
 * sky reflections are all computed here — zero extra geometry or textures.
 */
import * as THREE from 'three';
import { atmo, GLSL_FOG, GLSL_NOISE, GLSL_SKY } from './shared';

const vert = /* glsl */ `
attribute vec4 aData;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec3 vLocal;
varying vec3 vLocalN;
varying vec3 vScale;
varying vec3 vTint;
varying vec4 vData;

void main() {
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vLocal = position;
  vLocalN = normal;
  vScale = vec3(length(im[0].xyz), length(im[1].xyz), length(im[2].xyz));
  vNormalW = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vPosW = wp.xyz;
  #ifdef USE_INSTANCING_COLOR
    vTint = instanceColor;
  #else
    vTint = vec3(0.5);
  #endif
  vData = aData;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const frag = /* glsl */ `
${GLSL_FOG}
${GLSL_SKY}
${GLSL_NOISE}
uniform vec3 uCamPos;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec3 vLocal;
varying vec3 vLocalN;
varying vec3 vScale;
varying vec3 vTint;
varying vec4 vData;

void main() {
  vec3 N = normalize(vNormalW);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(vPosW - uCamPos); // camera → fragment
  vec3 hemi = mix(uAmbGround, uAmbSky, N.y * 0.5 + 0.5);
  float ndl = max(dot(N, L), 0.0);
  float seed = vData.x;
  float litRatio = vData.y;
  float style = vData.z;

  // ——— Roofs ———
  if (abs(vLocalN.y) > 0.5) {
    vec3 roof = vTint * 0.4 + vec3(0.02);
    roof *= 0.78 + 0.44 * hash21(floor(vPosW.xz * 0.8));
    vec3 col = roof * (hemi + uSunColor * ndl * 1.5);
    gl_FragColor = vec4(applyFog(col, vPosW, uCamPos), 1.0);
    return;
  }

  // ——— Façade coordinates in metres (u across the wall, v up from street) ———
  bool alongZ = abs(vLocalN.z) > 0.5;
  float u = (alongZ ? vLocal.z * vScale.z : vLocal.x * vScale.x) + seed * 37.0;
  float v = (vLocal.y + 0.5) * vScale.y;
  vec3 T = alongZ ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);

  float bayW = mix(2.8, 3.9, style);
  float floorH = mix(3.3, 4.1, fract(style * 7.3));
  vec2 cell = vec2(u / bayW, v / floorH);
  vec2 id = floor(cell);
  vec2 f = fract(cell);
  float ground = step(id.y, 0.5);

  float h1 = hash21(id + vec2(seed * 13.1, seed * 7.7));
  float h2 = hash21(id.yx * 1.7 + vec2(seed * 3.3, 9.1));
  float mx = mix(mix(0.18, 0.3, h1), 0.07, ground);
  float my = mix(mix(0.24, 0.36, h2), 0.1, ground);
  vec2 w = vec2((f.x - mx) / (1.0 - 2.0 * mx), (f.y - my) / (1.0 - 2.0 * my));
  float inGlass = step(0.0, w.x) * step(w.x, 1.0) * step(0.0, w.y) * step(w.y, 1.0);

  // Façade panels: floor banding, grime, dirty base.
  float band = smoothstep(0.0, 0.06, f.y) * (1.0 - smoothstep(0.94, 1.0, f.y));
  vec3 panel = vTint * (0.76 + 0.24 * band);
  panel *= 0.84 + 0.22 * hash21(vec2(id.y * 0.37, seed * 91.0));
  panel *= mix(0.68, 1.0, smoothstep(2.0, 24.0, v));
  vec3 wallLit = panel * (hemi * 1.05 + uSunColor * ndl * 1.5);
  vec3 col = wallLit;

  if (inGlass > 0.5) {
    // ——— Interior mapping: virtual room behind this pane ———
    float Wr = bayW * (1.0 - 2.0 * mx);
    float Hr = floorH * (1.0 - 2.0 * my);
    float Dr = mix(2.4, 5.4, h2) * (1.0 + ground * 0.8);
    vec2 p0 = (w - 0.5) * vec2(Wr, Hr);

    // Ray from the eye through the pane, in the room's tangent frame
    // (x across the wall, y up, z into the room).
    float into = dot(V, N);
    vec3 dir = vec3(dot(V, T), V.y, -into);

    const float EPS = 1e-4;
    float tBack = Dr / max(-dir.z, EPS);
    float tx = abs(dir.x) > EPS ? ((sign(dir.x) * 0.5 * Wr - p0.x) / dir.x) : 1e9;
    float ty = abs(dir.y) > EPS ? ((sign(dir.y) * 0.5 * Hr - p0.y) / dir.y) : 1e9;
    float tHit = min(tBack, min(tx, ty));
    vec3 hp = vec3(p0, 0.0) + dir * tHit;

    // Room palette: warm or cool mood per cell.
    float mood = hash21(id * 0.73 + seed * 5.1);
    vec3 lampCol = mix(vec3(1.0, 0.76, 0.46), vec3(0.7, 0.86, 1.0), step(0.72, mood));
    vec3 wallCol = mix(vec3(0.82, 0.66, 0.5), vec3(0.58, 0.65, 0.72), step(0.78, mood));
    wallCol *= 0.8 + 0.3 * hash21(id + 3.1);

    vec3 lampPos = vec3(0.0, 0.3 * Hr, 0.5 * Dr);
    vec3 dl = hp - lampPos;
    float lampD = 1.0 / (1.0 + 0.55 * dot(dl, dl));
    vec3 room = wallCol * (0.16 + lampD * 1.25) * lampCol;

    if (tHit == tBack) {
      // Back wall: sofa / cabinet silhouette, plant, glowing screen.
      float fu = hp.x / Wr + 0.5;
      float fv = hp.y / Hr + 0.5;
      float sofa = step(0.1, fu) * step(fu, 0.55 + 0.2 * fract(mood * 5.3)) * step(fv, 0.36) * step(0.45, fract(mood * 3.17 + 0.2));
      float plant = step(0.78, fu) * step(0.1, fv) * step(fv, 0.55) * step(0.5, fract(mood * 9.1));
      float screen = step(0.3, fu) * step(fu, 0.62) * step(0.52, fv) * step(fv, 0.82) * step(0.62, fract(mood * 7.7));
      room = mix(room, room * vec3(0.32, 0.26, 0.22), sofa);
      room = mix(room, room * vec3(0.2, 0.42, 0.24), plant * 0.8);
      room = mix(room, lampCol * 0.55, screen);
    } else if (tHit == tx) {
      room *= 0.62; // side wall
    } else if (dir.y > 0.0) {
      room *= 0.95; // ceiling
      float fixture = step(abs(hp.x), Wr * 0.22) * step(abs(hp.z - 0.45 * Dr), Dr * 0.18);
      room += lampCol * fixture * 2.6;
    } else {
      room *= 0.5; // floor
    }

    float lit = step(hash21(id + vec2(seed * 3.7, seed * 11.3)), litRatio);
    lit = max(lit, ground);
    vec3 interior = room * lit * (ground > 0.5 ? 1.2 : 1.55) + wallCol * vec3(0.05, 0.07, 0.1) * (1.0 - lit);

    // Glass: fresnel sky reflection over the room, plus a sun glint.
    float facing = clamp(-into, 0.0, 1.0);
    float fres = 0.045 + 0.955 * pow(1.0 - facing, 5.0);
    vec3 R = reflect(V, N);
    R.y = abs(R.y);
    vec3 refl = skyGradient(normalize(R));
    vec3 Hh = normalize(L - V);
    float glint = pow(max(dot(N, Hh), 0.0), 260.0) * 7.0 * facing;

    vec3 glass = mix(interior + lampCol * 0.015, refl * (0.55 + 0.45 * facing), fres * 0.78);
    glass += uSunColor * glint;
    col = mix(wallLit, glass, 0.94);
    // Thin recess shading along the pane edge.
    float edge = smoothstep(0.0, 0.04, min(min(w.x, 1.0 - w.x), min(w.y, 1.0 - w.y)));
    col *= 0.7 + 0.3 * edge;
  }

  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createCityMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { ...atmo },
    fog: false
  });
}
