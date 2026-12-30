/**
 * Terrain material — splat-shaded streamed heightfield.
 *
 * Each vertex carries:
 *   aSplat : snow, rock, scree, vegetation (slope/flow/erosion splat weights)
 *   aMask  : biome weights (alpine, city, volcanic, coast)
 *   aMask2 : biome weights (jungle, glacier, arctic, canyon)
 *   aData  : flow accumulation, lava glow, jungle weight, dunes weight
 *
 * Deliberately a PLAIN ShaderMaterial: no three.js lights / shadow-map chunks,
 * no UniformsLib merge, no engine `#include`s. A previous version pulled in
 * the full PCF shadow path plus dozens of inlined fbm samples, which failed to
 * compile on some GPUs and made the whole terrain invisible. The fragment
 * stage now evaluates a small, fixed noise budget once at the top and every
 * biome block reuses those values.
 *
 * The fragment shader turns the splat weights into procedural materials per
 * biome (snow/banded rock/scree/pine, city streets, basalt with emissive lava,
 * rippled dune sand with wet shoreline, grassy forested islands and seabed,
 * rainforest canopy and rivers, blue crevassed glacier ice, frozen arctic
 * channels, red banded canyon strata and golden mega-dunes), adds a cheap
 * procedural bump to the shading normal and applies distance fog matched to
 * the sky dome. One directional sun + hemisphere ambient, driven by the shared
 * atmosphere uniforms.
 */
import * as THREE from 'three';
import { atmo, GLSL_FOG, GLSL_NOISE } from './shared';

const vert = /* glsl */ `
attribute vec4 aSplat;
attribute vec4 aMask;
attribute vec4 aMask2;
attribute vec4 aData;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec4 vSplat;
varying vec4 vMask;
varying vec4 vMask2;
varying vec4 vData;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vPosW = worldPosition.xyz;
  vNormalW = mat3(modelMatrix) * normal;
  vSplat = aSplat;
  vMask = aMask;
  vMask2 = aMask2;
  vData = aData;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const frag = /* glsl */ `
${GLSL_FOG}
${GLSL_NOISE}
uniform vec3 uSunDir;
uniform vec3 uCamPos;
uniform vec3 uSunColor;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec4 vSplat;
varying vec4 vMask;
varying vec4 vMask2;
varying vec4 vData;

void main() {
  vec3 baseN = normalize(vNormalW);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(uCamPos - vPosW);
  vec3 hemi = mix(uAmbGround, uAmbSky, baseN.y * 0.5 + 0.5);
  vec4 mask = vMask;
  vec4 mask2 = vMask2;
  float msum = max(mask.x + mask.y + mask.z + mask.w + mask2.x + mask2.y + mask2.z + mask2.w + vData.w, 1e-4);
  mask /= msum;
  mask2 /= msum;
  float duneW = vData.w / msum;

  vec2 wxz = vPosW.xz;
  float flow = vData.x;
  float glow = vData.y;

  // ——— Fixed noise budget (evaluated once, reused by every biome) ———
  float fineNoise = vnoise2(wxz * 0.55);
  float micro = vnoise2(wxz * 2.9);
  float rockNoise = fbm2(wxz * 0.045);
  float macro = fbm2(wxz * 0.012 + 2.0);
  float grain = hash21(floor(wxz * 3.2)) - 0.5;

  float snowAmount = 0.0;
  vec3 col = vec3(0.0);
  vec3 emissive = vec3(0.0);

  // ——— Eroded alpine peaks ———
  if (mask.x > 0.004) {
    // Alpine meadow → darker forest-floor green, mottled by noise.
    vec3 grass = mix(vec3(0.045, 0.1, 0.03), vec3(0.17, 0.2, 0.07), rockNoise);
    grass = mix(grass, vec3(0.32, 0.3, 0.14), smoothstep(0.45, 0.75, macro + (fineNoise - 0.5) * 0.25) * 0.45);
    // Banded rock: strata picked out by height + warp, fractured by fine noise.
    float strata = 0.8 + 0.2 * sin(vPosW.y * 0.42 + rockNoise * 9.0 + fineNoise * 2.0);
    float fracture = smoothstep(0.42, 0.68, rockNoise * 0.7 + micro * 0.3);
    vec3 rock = mix(vec3(0.075, 0.07, 0.068), vec3(0.3, 0.28, 0.26), fineNoise * 0.6 + rockNoise * 0.4);
    rock *= strata * (1.0 - fracture * 0.35);
    rock = mix(rock, vec3(0.22, 0.2, 0.17), smoothstep(0.35, 0.75, 0.5 + 0.5 * sin(wxz.y * 0.085 + vPosW.y * 0.2 + rockNoise * 5.0)) * 0.4);
    vec3 scree = mix(vec3(0.26, 0.23, 0.19), vec3(0.5, 0.45, 0.37), fineNoise * 0.6 + micro * 0.4);
    vec3 pine = mix(vec3(0.018, 0.055, 0.028), vec3(0.05, 0.115, 0.05), fineNoise);
    // Snow albedo stays moderate: under a 1.75x sun it still blooms toward
    // white, but the shading gradient across ridges survives instead of
    // clipping to a flat white sheet.
    vec3 snow = mix(vec3(0.5, 0.58, 0.72), vec3(0.76, 0.82, 0.93), fineNoise);
    vec3 a = grass;
    a = mix(a, rock, clamp(vSplat.y + flow * 0.32, 0.0, 1.0));
    a = mix(a, scree, clamp(vSplat.z * (0.5 + 0.5 * fineNoise), 0.0, 1.0));
    a = mix(a, pine, clamp(vSplat.w, 0.0, 1.0));
    snowAmount = clamp(vSplat.x, 0.0, 1.0);
    a = mix(a, snow, snowAmount);
    // Eroded gullies read darker and wetter than their shoulders.
    a *= 1.0 - smoothstep(0.4, 0.95, flow) * 0.34 * (1.0 - snowAmount * 0.7);
    col += a * mask.x;
  }

  // ——— Megacity valley floor: asphalt, sidewalks, lots, parks, lane paint ———
  if (mask.y > 0.004) {
    vec2 blk = wxz / 64.0;
    vec2 bi = floor(blk);
    vec2 bf = fract(blk) * 64.0;
    float bh = hash21(bi + 7.3);
    float edge = min(min(bf.x, 64.0 - bf.x), min(bf.y, 64.0 - bf.y));
    vec3 asphalt = mix(vec3(0.13, 0.14, 0.16), vec3(0.24, 0.25, 0.27), fineNoise * 0.45 + bh * 0.3);
    vec3 lot = hash21(bi + 1.7) > 0.68 ? vec3(0.045, 0.115, 0.04) : vec3(0.3, 0.31, 0.33);
    lot *= 0.8 + 0.4 * fineNoise;
    vec3 sidewalk = vec3(0.34, 0.35, 0.36) * (0.82 + 0.3 * micro);
    vec3 cg = asphalt;
    cg = mix(cg, lot, smoothstep(11.0, 12.0, edge));
    cg = mix(cg, sidewalk, smoothstep(5.0, 5.6, edge) * (1.0 - smoothstep(11.0, 12.0, edge)));
    // Dashed centre line down each road (both axes).
    float along = bf.y + bi.x * 17.0;
    float laneA = smoothstep(0.45, 0.15, abs(edge - 2.4)) * step(0.5, fract(along / 9.0));
    float alongB = bf.x + bi.y * 13.0;
    float laneB = smoothstep(0.45, 0.15, abs(edge - 2.4)) * step(0.5, fract(alongB / 9.0));
    cg = mix(cg, vec3(0.62, 0.48, 0.1), max(laneA, laneB) * 0.85);
    col += cg * mask.y;
  }

  // ——— Volcanic caldera: basalt, ash and crusted lava ———
  if (mask.z > 0.004) {
    vec3 basalt = mix(vec3(0.03, 0.027, 0.03), vec3(0.14, 0.12, 0.115), rockNoise);
    float columnar = smoothstep(0.55, 0.75, 0.5 + 0.5 * sin(wxz.x * 0.31 + wxz.y * 0.27 + rockNoise * 6.0));
    basalt *= 0.8 + 0.4 * columnar;
    vec3 ash = mix(vec3(0.14, 0.125, 0.115), vec3(0.3, 0.26, 0.22), fineNoise);
    vec3 vc = mix(basalt, ash, smoothstep(0.42, 0.8, macro));
    float crack = smoothstep(0.55, 0.8, 0.5 + 0.5 * sin(wxz.x * 0.31 + wxz.y * 0.17 + fineNoise * 7.0 + rockNoise * 4.0));
    vc = mix(vc, vec3(1.0, 0.36, 0.07), clamp(glow * (0.5 + crack), 0.0, 1.0) * 0.85);
    col += vc * mask.z;

    float lava = smoothstep(0.06, 0.8, glow) * mask.z;
    if (lava > 0.002) {
      float crust = 0.5 + 0.5 * sin(wxz.x * 0.11 + wxz.y * 0.07 + rockNoise * 9.0 + uTime * 0.3);
      float pulse = 0.72 + 0.28 * sin(uTime * 1.7 + wxz.x * 0.04 + wxz.y * 0.035 + crust * 7.0);
      vec3 hot = mix(vec3(1.0, 0.2, 0.02), vec3(1.0, 0.86, 0.45), smoothstep(0.3, 0.9, glow * (0.6 + crust * 0.6)));
      emissive += hot * lava * pulse * (1.7 + crust * 2.4);
    }
  }

  // ——— Desert coast: wind-rippled dunes, forested green islands, cliffs, seabed ———
  if (mask.w > 0.004) {
    // Wind ripples: warp a wave train across the dune field so crests curve
    // and fork, with a second finer ripple set riding on top.
    float warpA = (macro - 0.5) * 22.0;
    float rippleA = 0.5 + 0.5 * sin(wxz.x * 0.15 + wxz.y * 0.062 + warpA + fineNoise * 1.8);
    float rippleB = 0.5 + 0.5 * sin(wxz.x * 0.06 - wxz.y * 0.31 + warpA * 0.6 + rockNoise * 5.0);
    float ripple = rippleA * 0.65 + rippleB * 0.35;
    vec3 sand = mix(vec3(0.6, 0.45, 0.24), vec3(0.92, 0.79, 0.53), clamp(fineNoise * 0.5 + ripple * 0.32 + 0.12, 0.0, 1.0));
    sand *= 0.84 + 0.22 * ripple + grain * 0.06;
    // Slip-face shading: ripples facing the sun read brighter (fake relief).
    sand += vec3(0.05, 0.035, 0.01) * smoothstep(0.65, 0.95, rippleA) * smoothstep(0.1, 0.5, L.y + 0.4);

    // Coastal greenery: lowland flats above the beach and forested islands
    // turn from sand to grass and dark evergreen canopy.
    float flatness = smoothstep(0.5, 0.82, baseN.y);
    float coastVeg = smoothstep(7.0, 20.0, vPosW.y) * (1.0 - smoothstep(72.0, 118.0, vPosW.y)) * smoothstep(0.34, 0.6, macro) * flatness;
    // Tropical green: bright grass blending into dense, darker canopy.
    vec3 grassC = mix(vec3(0.05, 0.16, 0.045), vec3(0.2, 0.31, 0.085), rockNoise * 0.6 + fineNoise * 0.4);
    grassC = mix(grassC, vec3(0.035, 0.1, 0.04), clamp(vSplat.w, 0.0, 1.0) * 0.8);

    vec3 cliff = mix(vec3(0.29, 0.21, 0.14), vec3(0.56, 0.43, 0.29), rockNoise * 0.6 + fineNoise * 0.4);
    cliff *= 0.76 + 0.24 * sin(vPosW.y * 0.33 + rockNoise * 7.0 + fineNoise);
    float wet = 1.0 - smoothstep(-0.2, 2.2, vPosW.y);
    vec3 c = mix(sand, grassC, clamp(coastVeg, 0.0, 1.0));
    c = mix(c, c * 0.46, wet * (1.0 - coastVeg * 0.5));
    c = mix(c, cliff, clamp(vSplat.y * 1.02, 0.0, 1.0));
    vec3 seabed = mix(vec3(0.1, 0.35, 0.35), vec3(0.015, 0.09, 0.19), smoothstep(-3.0, -34.0, vPosW.y));
    float under = 1.0 - smoothstep(-0.7, 0.35, vPosW.y);
    c = mix(c, seabed, under);
    col += c * mask.w;
  }

  // ——— Rainforest: deep canopy, dark forest floor, river channels, karst rock ———
  if (mask2.x > 0.004) {
    float canopy = smoothstep(0.38, 0.68, macro * 0.62 + rockNoise * 0.48);
    float leaf = fineNoise * 0.6 + micro * 0.4;
    vec3 jfloor = mix(vec3(0.028, 0.07, 0.024), vec3(0.1, 0.16, 0.05), rockNoise * 0.6 + fineNoise * 0.4);
    vec3 canopyC = mix(vec3(0.03, 0.15, 0.042), vec3(0.15, 0.33, 0.082), canopy);
    canopyC = mix(canopyC, vec3(0.3, 0.36, 0.1), smoothstep(0.72, 0.9, 0.5 + 0.5 * sin(wxz.x * 0.017 + wxz.y * 0.023 + rockNoise * 6.0)) * 0.35);
    vec3 jc = mix(jfloor, canopyC, 0.55 + 0.35 * smoothstep(0.35, 0.65, leaf));
    // Rivers sit in the low valleys where flow accumulation is high.
    float river = smoothstep(0.55, 0.86, flow) * (1.0 - smoothstep(14.0, 26.0, vPosW.y));
    jc = mix(jc, vec3(0.05, 0.2, 0.22) * (0.7 + 0.3 * fineNoise), river * 0.85);
    // Steep karst walls turn to wet grey-brown limestone.
    jc = mix(jc, mix(vec3(0.2, 0.19, 0.16), vec3(0.42, 0.4, 0.34), rockNoise), clamp(vSplat.y * 0.7, 0.0, 1.0));
    col += jc * mask2.x;
  }

  // ——— Glacier ice sheet: blue crevasses, packed snow, nunatak crags ———
  if (mask2.y > 0.004) {
    float cre = 0.5 + 0.5 * sin(wxz.x * 0.043 + wxz.y * 0.021 + rockNoise * 7.0 + macro * 5.0);
    float crev = smoothstep(0.54, 0.7, cre * 0.72 + fineNoise * 0.28) * smoothstep(0.1, 0.4, rockNoise + flow * 0.5);
    vec3 ice = mix(vec3(0.72, 0.86, 0.97), vec3(0.93, 0.97, 1.0), fineNoise * 0.5 + rockNoise * 0.5);
    vec3 blue = mix(vec3(0.08, 0.3, 0.62), vec3(0.2, 0.5, 0.82), fineNoise);
    vec3 gc = mix(ice, blue, crev * 0.85);
    gc = mix(gc, mix(vec3(0.1, 0.1, 0.115), vec3(0.32, 0.33, 0.36), rockNoise), clamp(vSplat.y * 1.1, 0.0, 1.0));
    col += gc * mask2.y;
    snowAmount = max(snowAmount, mask2.y * (1.0 - crev * 0.6));
  }

  // ——— Arctic islands: snow, sea-ice floes and dark frozen channels ———
  if (mask2.z > 0.004) {
    float under = 1.0 - smoothstep(-0.6, 0.4, vPosW.y);
    float floe = smoothstep(0.38, 0.62, macro * 0.72 + rockNoise * 0.4) * (1.0 - smoothstep(1.5, 5.5, vPosW.y));
    vec3 snowA = mix(vec3(0.8, 0.88, 0.97), vec3(0.97, 0.99, 1.0), fineNoise);
    vec3 iceA = mix(vec3(0.42, 0.66, 0.82), vec3(0.76, 0.9, 0.97), rockNoise);
    vec3 waterA = mix(vec3(0.02, 0.1, 0.2), vec3(0.06, 0.22, 0.34), fineNoise);
    vec3 ac = mix(snowA, iceA, floe);
    ac = mix(ac, waterA, under);
    ac = mix(ac, mix(vec3(0.12, 0.12, 0.14), vec3(0.36, 0.36, 0.4), rockNoise), clamp(vSplat.y, 0.0, 1.0) * (1.0 - under));
    col += ac * mask2.z;
    snowAmount = max(snowAmount, mask2.z * (1.0 - under) * (1.0 - clamp(vSplat.y, 0.0, 1.0)));
  }

  // ——— Red rock canyons: banded strata, pale mesa caps, talus in the gorges ———
  if (mask2.w > 0.004) {
    float band = vPosW.y * 0.11 + macro * 9.0 + fineNoise * 0.6;
    vec3 red = mix(vec3(0.36, 0.12, 0.06), vec3(0.72, 0.3, 0.13), 0.5 + 0.5 * sin(band * 2.4));
    red = mix(red, vec3(0.82, 0.55, 0.33), 0.5 + 0.5 * sin(band * 1.3 + 1.7));
    vec3 cap = mix(vec3(0.55, 0.34, 0.2), vec3(0.78, 0.6, 0.4), fineNoise);
    float strata = smoothstep(0.3, 0.7, 0.5 + 0.5 * sin(vPosW.y * 0.62 + rockNoise * 8.0 + fineNoise * 1.5));
    vec3 cc = mix(red, cap, strata * 0.45 * smoothstep(70.0, 150.0, vPosW.y));
    cc *= 0.78 + 0.3 * fineNoise;
    cc = mix(cc, mix(vec3(0.42, 0.25, 0.15), vec3(0.62, 0.42, 0.26), fineNoise), clamp(vSplat.z, 0.0, 1.0) * 0.7);
    col += cc * mask2.w;
  }

  // ——— Endless dunes: golden sand with wind ripples and bright crests ———
  if (duneW > 0.004) {
    float warpD = (macro - 0.5) * 26.0;
    float ripA = 0.5 + 0.5 * sin(wxz.x * 0.11 + wxz.y * 0.05 + warpD + fineNoise * 1.4);
    float ripB = 0.5 + 0.5 * sin(wxz.x * 0.045 - wxz.y * 0.24 + warpD * 0.5 + rockNoise * 4.0);
    float ripD = ripA * 0.6 + ripB * 0.4;
    vec3 sandD = mix(vec3(0.7, 0.48, 0.24), vec3(0.97, 0.82, 0.52), clamp(fineNoise * 0.5 + ripD * 0.3 + 0.15, 0.0, 1.0));
    sandD *= 0.86 + 0.2 * ripD + grain * 0.05;
    sandD += vec3(0.06, 0.04, 0.012) * smoothstep(0.68, 0.96, ripA) * smoothstep(-0.05, 0.45, L.y + 0.2);
    col += sandD * duneW;
  }

  // ——— Procedural bump: perturb the shading normal with a cheap analytic gradient ———
  float bumpAmt = (1.0 - snowAmount * 0.55) * (0.6 + 0.5 * mask.w + 0.3 * mask.x + 0.45 * duneW + 0.35 * mask2.w);
  float bumpX = sin(wxz.x * 0.17 + wxz.y * 0.07 + rockNoise * 9.0) * (0.35 + micro);
  float bumpZ = sin(wxz.y * 0.19 - wxz.x * 0.05 + fineNoise * 8.0) * (0.35 + rockNoise);
  vec3 N = normalize(baseN + vec3(bumpX, 0.0, bumpZ) * 0.22 * bumpAmt);
  float ndl = max(dot(N, L), 0.0);

  // ——— Lighting (no shadow map on terrain: one sun + hemisphere ambient) ———
  vec3 light = hemi * 0.95 + uSunColor * ndl * 1.75;
  vec3 lit = col * light;

  // Snow and ice glints.
  vec3 H = normalize(L + V);
  if (snowAmount > 0.02) {
    float spec = pow(max(dot(N, H), 0.0), 48.0) * snowAmount * 1.5 * step(4.0, vPosW.y);
    lit += uSunColor * spec;
  }
  // Sun glint on wet sand and the glassy lava crust.
  lit += uSunColor * pow(max(dot(N, H), 0.0), 36.0) * mask.w * (1.0 - smoothstep(0.0, 2.2, vPosW.y)) * 0.5 * step(0.02, L.y);

  // Fissure emission is not shadowed: lava is its own light.
  lit += emissive;

  // Shoreline foam where sea level (y = 0) laps the land.
  if (mask.w > 0.004) {
    float foamBand = 0.55 + 0.3 * sin(uTime * 1.8 + wxz.x * 0.13 + wxz.y * 0.11);
    float foam = (1.0 - smoothstep(0.0, foamBand, abs(vPosW.y - 0.06))) * mask.w * (0.55 + 0.45 * vnoise2(wxz * 0.5 + uTime * 0.3));
    lit = mix(lit, vec3(0.82, 0.9, 0.94) * (0.6 + 0.4 * hemi), foam * 0.55);
  }

  lit = applyFog(lit, vPosW, uCamPos);
  gl_FragColor = vec4(lit, 1.0);
}
`;

export function createTerrainMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { ...atmo },
    fog: false
  });
}
