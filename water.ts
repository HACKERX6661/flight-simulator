/**
 * Open ocean: a 15 km camera-following sheet displaced in the vertex stage by
 * five Gerstner (trochoidal) swell trains — real rolling hills of water with
 * sharpened crests and broad troughs, sampled at world coordinates so the
 * waves stay anchored in the world as you fly. The vertex stage computes the
 * analytic wave normal; the fragment stage adds fine wind ripples, reflects
 * the sky with a Fresnel term, adds sun glitter, glows turquoise where light
 * scatters through backlit crests and lays sparse whitecap foam on the tallest.
 */
import * as THREE from 'three';
import { atmo, GLSL_FOG, GLSL_NOISE, GLSL_SKY } from './shared';

const vert = /* glsl */ `
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying float vHeight;
varying float vFold;

// One Gerstner wave: adds orbital displacement, its analytic normal
// contribution and a crest-folding term (positive where crests sharpen).
void gerstner(vec2 p, float t, vec2 dir, float L, float A, float Q, float ph, inout vec3 disp, inout vec3 nrm, inout float fold) {
  float k = 6.2831853 / L;
  float w = sqrt(9.81 * k);
  float th = k * dot(dir, p) - w * t + ph;
  float c = cos(th);
  float s = sin(th);
  float qa = Q * A;
  disp.x += dir.x * qa * c;
  disp.z += dir.y * qa * c;
  disp.y += A * s;
  float wa = k * A;
  nrm.x -= dir.x * wa * c;
  nrm.z -= dir.y * wa * c;
  nrm.y -= Q * wa * s;
  fold += Q * wa * s;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 p = wp.xz;
  vec3 disp = vec3(0.0);
  vec3 nrm = vec3(0.0, 1.0, 0.0);
  float fold = 0.0;
  // Swell direction: prevailing wind out of the west-south-west.
  gerstner(p, uTime, normalize(vec2(0.90, 0.42)), 1250.0, 4.0, 2.4, 0.0, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.62, 0.78)), 780.0, 2.3, 2.2, 1.9, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.98, -0.20)), 470.0, 1.15, 1.8, 4.3, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.36, 0.93)), 290.0, 0.50, 1.4, 2.7, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(-0.25, 0.97)), 170.0, 0.24, 1.0, 5.4, disp, nrm, fold);
  wp.xyz += disp;
  vPosW = wp.xyz;
  vNormalW = normalize(nrm);
  vHeight = disp.y;
  vFold = fold;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const frag = /* glsl */ `
${GLSL_FOG}
${GLSL_SKY}
${GLSL_NOISE}
uniform vec3 uCamPos;
uniform vec3 uAmbSky;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying float vHeight;
varying float vFold;

// Fine wind ripples: three octaves of value noise drifting downwind.
float rippleH(vec2 p, float t) {
  float h = vnoise2(p * 0.040 + vec2(t * 0.50, -t * 0.34));
  h += vnoise2(p * 0.095 + vec2(-t * 0.62, t * 0.55)) * 0.5;
  h += vnoise2(p * 0.230 + vec2(t * 0.95, t * 0.72)) * 0.24;
  return h;
}

void main() {
  vec3 toCam = uCamPos - vPosW;
  float dist = length(toCam);
  vec3 V = toCam / max(dist, 1e-3);
  vec2 p = vPosW.xz;

  // Ripple normal from finite differences; the footprint grows with distance
  // and the ripples fade out far away so the horizon never shimmers.
  float detFade = 1.0 - smoothstep(1500.0, 6500.0, dist);
  float e = 0.7 + dist * 0.004;
  float r0 = rippleH(p, uTime);
  float rx = rippleH(p + vec2(e, 0.0), uTime);
  float rz = rippleH(p + vec2(0.0, e), uTime);
  vec3 N = normalize(vNormalW);
  N = normalize(N + vec3((r0 - rx) / e, 0.0, (r0 - rz) / e) * (2.4 * detFade));

  // ——— Water body: deep cobalt, a little lighter on the swell backs,
  // never mottled — colour comes from the wave field, not noise. ———
  float crestK = smoothstep(1.0, 5.4, vHeight + vFold * 2.4);
  vec3 deep = vec3(0.004, 0.030, 0.070);
  vec3 mid = vec3(0.008, 0.085, 0.130);
  vec3 body = mix(deep, mid, 0.3 + 0.55 * crestK);
  body *= 0.3 + uAmbSky * 1.4;

  vec3 L = normalize(uSunDir);
  float sunUp = smoothstep(-0.06, 0.1, L.y);

  // Sunlight scattering through backlit crests (turquoise glow).
  float sss = pow(max(dot(-V, normalize(L + N * 0.7)), 0.0), 3.0) * (0.2 + 0.8 * crestK);
  body += vec3(0.03, 0.27, 0.22) * sss * sunUp * 0.85;

  // ——— Sky reflection with Schlick Fresnel ———
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.03;
  vec3 refl = skyGradient(normalize(R));
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 col = mix(body, refl, clamp(fres, 0.0, 1.0));

  // ——— Sun glitter: tight HDR sparkle + soft sheen ———
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.0);
  float spec = pow(nh, 900.0) * 20.0 + pow(nh, 110.0) * 1.0 + pow(nh, 14.0) * 0.06;
  col += uSunColor * spec * sunUp * (0.45 + 0.55 * detFade);

  // ——— Whitecaps: sparse ragged foam only on the tallest crests, with
  // wind-aligned streaks stretched across the swell ———
  float fn = fbm2(p * 0.058 + vec2(uTime * 0.22, -uTime * 0.14));
  float fn2 = vnoise2(p * 0.34 + vec2(uTime * 0.55, uTime * 0.32));
  float whitecap = smoothstep(3.3, 6.0, vHeight + vFold * 2.8 + (fn - 0.5) * 2.4) * smoothstep(0.25, 0.7, fn2 + fn * 0.5);
  float streak = smoothstep(0.64, 0.88, fn + 0.16 * sin(dot(p, vec2(0.9, 0.42)) * 0.085 + uTime * 0.6)) * crestK * 0.3;
  float foam = clamp(whitecap + streak + smoothstep(0.62, 0.9, vFold) * 0.3, 0.0, 1.0);
  vec3 foamCol = vec3(0.9, 0.95, 1.0) * (0.2 + 0.8 * sunUp) * (0.55 + 0.4 * uAmbSky.g * 2.0);
  col = mix(col, foamCol, foam * 0.82);

  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createWater(): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(15000, 15000, 300, 300);
  geo.rotateX(-Math.PI / 2);
  const material = new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { ...atmo },
    depthWrite: true
  });
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.name = 'ocean';
  return mesh;
}
