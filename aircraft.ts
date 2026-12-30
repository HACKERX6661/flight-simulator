/**
 * Machline's jet — built entirely from procedural geometry (no model files).
 *
 * Body frame matches the flight model: +X right, +Y up, −Z forward.
 * Returns a group plus a per-frame `update` that drives:
 *   • afterburner flames + nozzle glow (throttle / reheat)
 *   • the transonic vapor cone (opacity + half-angle from the flight model's
 *     Prandtl-Glauert / Mach-angle output, with turbulent shimmer)
 *   • the Mach-1 shock ring burst
 *   • navigation lights (red left, green right, pulsing white tail strobe)
 */
import * as THREE from 'three';
import { clamp } from '../core/noise';
import { atmo, GLSL_NOISE } from '../shaders/shared';
import { PLANES, type PlaneId, type PlaneLook } from '../game/hangar';

export interface JetVisualState {
  vaporOpacity: number;
  coneAngle: number;
  shockBurst: number;
  afterburner: number;
  throttle: number;
  speed: number;
  stalled: boolean;
  /** Landing gear extension 0 (up) … 1 (locked down). */
  gear?: number;
}

export interface JetVisual {
  group: THREE.Group;
  update(dt: number, time: number, s: JetVisualState): void;
}

const SKIN = 0x98a4b6;
const SKIN_DARK = 0x2a3240;
const ACCENT = 0xff6a2a;

/** Merge a partial (or legacy colour-only) look over the stock jet defaults. */
function resolveLook(look?: Partial<PlaneLook> | number, accentHex?: number): PlaneLook {
  const base: PlaneLook = {
    skin: SKIN, accent: ACCENT, trim: SKIN_DARK, len: 1, span: 1, girth: 1, sweep: 1, engines: 2,
    twinFin: true, winglets: false, highWing: false, canard: false, stripes: 0, canopy: 0, blades: 0,
    tailStyle: 0, skids: false, hump: 1, teeth: 3, nose: 0
  };
  if (typeof look === 'number') return { ...base, skin: look, accent: accentHex ?? ACCENT };
  return { ...base, ...(look ?? {}) };
}

/* ————————————————————— Retractable landing gear ————————————————————— */

interface GearUnitSpec {
  x: number;
  y: number;
  z: number;
  /** Strut length from the hinge down to the axle. */
  len: number;
  /** Wheel radius and tyre width. */
  r: number;
  w: number;
  /** Swing angle (radians about the hinge X axis) when fully retracted. */
  fold: number;
}

interface GearRig {
  update(gear: number, spin: number): void;
}

/**
 * Landing gear made of hinged struts + wheels with hubs and a bright rim mark
 * so rotation reads clearly. `gear` 0 swings every leg up into its bay and
 * hides it; 1 locks it down. `spin` rolls the wheels (radians about the axle).
 */
function buildGear(group: THREE.Group, specs: GearUnitSpec[]): GearRig {
  const strutMat = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.8, roughness: 0.35 });
  const tyreMat = new THREE.MeshStandardMaterial({ color: 0x14161a, metalness: 0.1, roughness: 0.85 });
  const hubMat = new THREE.MeshStandardMaterial({ color: 0xc8ced6, metalness: 0.7, roughness: 0.4 });
  const units: { pivot: THREE.Group; wheel: THREE.Group; y: number; fold: number }[] = [];
  for (const u of specs) {
    const pivot = new THREE.Group();
    pivot.position.set(u.x, u.y, u.z);
    group.add(pivot);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(0.06, u.r * 0.24), Math.max(0.05, u.r * 0.2), u.len, 10), strutMat);
    strut.position.y = -u.len / 2;
    pivot.add(strut);
    // Door fairing on the strut.
    const door = new THREE.Mesh(new THREE.BoxGeometry(u.w * 0.9, u.len * 0.42, 0.06), strutMat);
    door.position.set(0, -u.len * 0.34, u.r * 0.8);
    pivot.add(door);
    const wheel = new THREE.Group();
    wheel.position.y = -u.len;
    pivot.add(wheel);
    const tyre = new THREE.Mesh(new THREE.CylinderGeometry(u.r, u.r, u.w, 20), tyreMat);
    tyre.rotation.z = Math.PI / 2; // axle along X
    wheel.add(tyre);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(u.r * 0.56, u.r * 0.56, u.w + 0.03, 14), hubMat);
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);
    // Spoke bars across the hub faces so wheel spin is visible.
    const barA = new THREE.Mesh(new THREE.BoxGeometry(u.w + 0.05, u.r * 1.72, u.r * 0.2), strutMat);
    const barB = new THREE.Mesh(new THREE.BoxGeometry(u.w + 0.05, u.r * 0.2, u.r * 1.72), strutMat);
    wheel.add(barA);
    wheel.add(barB);
    units.push({ pivot, wheel, y: u.y, fold: u.fold });
    pivot.visible = false;
  }
  return {
    update(gear: number, spin: number): void {
      const g = clamp(gear, 0, 1);
      const e = g * g * (3 - 2 * g);
      for (const u of units) {
        u.pivot.visible = e > 0.015;
        u.pivot.rotation.x = u.fold * (1 - e);
        u.pivot.position.y = u.y + (1 - e) * 0.25;
        u.wheel.rotation.x = spin;
      }
    }
  };
}

/** Wing / stabilator planform in (x, forward) shape space, extruded into a thin slab. */
function liftingSurface(points: [number, number][], thickness: number, bevel: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: thickness,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 4
  });
  // (x, forward, ext) → (x, ext, −forward): forward maps onto −Z.
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness / 2, 0);
  geo.computeVertexNormals();
  return geo;
}

function finGeometry(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(1.5, 3.7);
  s.lineTo(2.7, 3.7);
  s.lineTo(3.45, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 2 });
  // Shape x → world +Z (aft), extrusion depth → world −X.
  geo.rotateY(-Math.PI / 2);
  geo.translate(0.065, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

const vaporVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vLocal;
  void main() {
    vUv = uv;
    vLocal = position;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const vaporFrag = /* glsl */ `
  ${GLSL_NOISE}
  uniform vec3 uCamPos;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uBurst;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vLocal;

  void main() {
    if (uOpacity < 0.004) discard;
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(uCamPos - (modelMatrix * vec4(vLocal, 1.0)).xyz);
    float facing = abs(dot(N, V));
    // Silhouette-weighted so the cone reads as a translucent shell of droplets.
    float shell = pow(1.0 - facing, 1.4) * 0.85 + 0.15;
    // vUv.y: 1 at the apex (nose), 0 at the wide base.
    float apexFade = smoothstep(1.0, 0.78, vUv.y);
    float baseFade = smoothstep(0.0, 0.1, vUv.y);
    float angle = atan(vLocal.x, vLocal.y) / 3.14159;
    // Streaks racing aft: turbulence in (angle, axial) space advected toward the base.
    float n1 = fbm2(vec2(angle * 3.0 + uTime * 0.35, vUv.y * 5.0 + uTime * 3.4));
    float n2 = fbm2(vec2(angle * 7.0 - uTime * 0.6, vUv.y * 11.0 + uTime * 6.1));
    float turb = smoothstep(0.3, 0.78, n1 * 0.68 + n2 * 0.42);
    float snap = mix(turb, 1.0, 0.25 + 0.55 * uBurst);
    float alpha = uOpacity * apexFade * baseFade * shell * snap;
    vec3 col = mix(vec3(0.74, 0.84, 1.0), vec3(1.0), clamp(facing + uBurst * 0.4, 0.0, 1.0));
    col = mix(col, uTint, 0.22);
    col *= 1.15 + uBurst * 0.9;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

/**
 * Small jet (kind 'fighter'). Parametric: length / girth / span / sweep,
 * 1 or 2 engines, twin canted fins or one tall fin, canards, winglets, livery
 * stripes, canopy style, nose probe and colours all come from `PlaneLook`.
 */
export function createJet(lookIn?: Partial<PlaneLook> | number, accentHex?: number): JetVisual {
  const look = resolveLook(lookIn, accentHex);
  const S = clamp(look.span, 0.6, 1.5);
  const L = clamp(look.len, 0.6, 1.5);
  const G = clamp(look.girth, 0.7, 1.4);
  const SW = clamp(look.sweep, 0.6, 1.5);
  const single = look.engines === 1;

  const group = new THREE.Group();
  group.name = 'machline-jet';
  // Everything aerodynamic lives in `air`, scaled span × girth × length. Wheels,
  // flames, lights and the vapour cone stay in `group` so they keep their size.
  const air = new THREE.Group();
  air.scale.set(S, G, L);
  group.add(air);

  const skinMat = new THREE.MeshStandardMaterial({ color: look.skin, metalness: 0.42, roughness: 0.38 });
  const darkMat = new THREE.MeshStandardMaterial({ color: look.trim, metalness: 0.5, roughness: 0.48 });
  const accentMat = new THREE.MeshStandardMaterial({ color: look.accent, metalness: 0.25, roughness: 0.45, emissive: 0x1c0500 });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0a1522, metalness: 0.85, roughness: 0.08, emissive: 0x061420 });
  const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x30353d, metalness: 0.85, roughness: 0.32, side: THREE.DoubleSide });

  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    air.add(m);
    return m;
  };

  // ——— Fuselage: lathe spindle, slightly flattened and widened ———
  const profile: [number, number][] = [
    [0.0, 0.0],
    [0.08, 0.45],
    [0.26, 1.4],
    [0.5, 2.9],
    [0.7, 4.6],
    [0.82, 6.6],
    [0.84, 8.6],
    [0.78, 10.6],
    [0.68, 12.4],
    [0.6, 13.8],
    [0.56, 15.0]
  ];
  const lathePts = profile.map(([r, a]) => new THREE.Vector2(r, a));
  const fusGeo = new THREE.LatheGeometry(lathePts, 28);
  fusGeo.rotateX(Math.PI / 2); // axial +Y → +Z
  fusGeo.scale(1.16, 0.86, 1);
  fusGeo.translate(0, 0, -7.6);
  add(fusGeo, skinMat);

  // Dorsal spine / avionics hump.
  add(new THREE.BoxGeometry(single ? 0.62 : 0.5, 0.34, 5.2), darkMat, 0, 0.62, 1.6);

  // Canopy: 0 bubble, 1 razor, 2 tandem two-seat.
  if (look.canopy === 1) {
    add(new THREE.SphereGeometry(1, 20, 14), canopyMat, 0, 0.5, -3.1, 0, 0, 0, 0.44, 0.36, 2.6);
  } else if (look.canopy === 2) {
    add(new THREE.SphereGeometry(1, 20, 14), canopyMat, 0, 0.54, -3.95, 0, 0, 0, 0.46, 0.42, 1.3);
    add(new THREE.SphereGeometry(1, 18, 12), canopyMat, 0, 0.62, -2.25, 0, 0, 0, 0.42, 0.36, 1.15);
  } else {
    add(new THREE.SphereGeometry(1, 20, 14), canopyMat, 0, 0.58, -3.6, 0, 0, 0, 0.5, 0.46, 1.95);
  }

  // Intakes: twin chin intakes or one big central intake for single-engine jets.
  if (single) {
    add(new THREE.BoxGeometry(0.86, 0.6, 3.1), darkMat, 0, -0.5, -1.0);
    add(new THREE.BoxGeometry(0.9, 0.12, 0.3), accentMat, 0, -0.5, -2.6);
  } else {
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.62, 0.56, 3.0), darkMat, side * 0.95, -0.42, -0.9);
      add(new THREE.BoxGeometry(0.66, 0.1, 0.3), accentMat, side * 0.95, -0.42, -2.45);
    }
  }

  // ——— Wings (delta, sweep from `look.sweep`) ———
  const tipF = 4.75 - 4.6 * SW; // leading-edge tip, forward coordinate
  const tipB = tipF - 1.05;
  const addSurface = (points: [number, number][], thickness: number, bevel: number, mat: THREE.Material, y: number): void => {
    for (const side of [-1, 1] as const) {
      add(liftingSurface(points.map(([x, f]) => [x * side, f] as [number, number]), thickness, bevel), mat, 0, y, 0);
    }
  };
  addSurface(
    [
      [0.5, 4.7],
      [5.35, tipF],
      [5.28, tipB],
      [0.5, -4.25]
    ],
    0.2,
    0.07,
    skinMat,
    -0.1
  );
  // Livery 0 / 2: accent wingtip caps.
  if (look.stripes === 0 || look.stripes === 2) {
    for (const side of [-1, 1]) add(new THREE.BoxGeometry(0.06, 0.16, 1.25), accentMat, side * 5.3, -0.1, tipF - 0.6);
  }
  // Livery 1: dorsal + flank stripes.
  if (look.stripes === 1) {
    add(new THREE.BoxGeometry(0.34, 0.06, 6.0), accentMat, 0, 0.83, 0.6);
    for (const side of [-1, 1]) add(new THREE.BoxGeometry(0.05, 0.3, 4.8), accentMat, side * 0.99, 0.08, 0.6);
  }
  // Livery 2: accent nose band.
  if (look.stripes === 2) add(new THREE.BoxGeometry(1.06, 0.94, 0.55), accentMat, 0, 0.0, -5.35);
  // Livery 3: full-length racing stripes + accent wing fences.
  if (look.stripes === 3) {
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.05, 0.22, 9.4), accentMat, side * 0.985, 0.02, 0.3);
      add(new THREE.BoxGeometry(0.08, 0.34, 1.2), accentMat, side * 3.4, 0.02, tipF * 0.4);
    }
  }
  // Winglets / tip fins.
  if (look.winglets) {
    for (const side of [-1, 1]) {
      add(new THREE.BoxGeometry(0.08, 0.9, 0.86), accentMat, side * 5.3, 0.32, tipF - 0.55, 0, 0, side * -0.2);
    }
  }
  // Canard foreplanes.
  if (look.canard) {
    addSurface(
      [
        [0.45, 3.95],
        [2.35, 3.15],
        [2.4, 2.5],
        [0.45, 2.45]
      ],
      0.12,
      0.04,
      look.stripes === 3 ? accentMat : skinMat,
      0.2
    );
  }

  // ——— Stabilators (tailplanes) ———
  addSurface(
    [
      [0.5, -4.85],
      [3.1, -6.05],
      [3.2, -6.9],
      [0.5, -7.0]
    ],
    0.13,
    0.04,
    accentMat,
    0.1
  );

  // ——— Fins: twin canted or one tall centre fin ———
  if (look.twinFin) {
    const fin = finGeometry();
    for (const side of [-1, 1]) {
      add(fin, skinMat, side * 0.95, 0.4, 3.7, 0, 0, -side * 0.24);
      add(new THREE.BoxGeometry(0.16, 0.2, 1.3), accentMat, side * (0.95 + 3.7 * Math.sin(0.24)), 0.4 + 3.7 * Math.cos(0.24), 5.75, 0, 0, -side * 0.24);
    }
  } else {
    add(finGeometry(), skinMat, 0, 0.44, 3.55, 0, 0, 0, 1, 1.28, 1);
    add(new THREE.BoxGeometry(0.18, 0.22, 1.5), accentMat, 0, 0.44 + 3.7 * 1.28, 5.85);
    add(new THREE.BoxGeometry(0.16, 1.7, 0.95), accentMat, 0, 3.05, 5.0, 0.3, 0, 0);
  }

  // ——— Nozzles (in the scaled airframe group) ———
  const nozzlePositions: [number, number][] = single ? [[0, -0.04]] : [[-0.44, -0.04], [0.44, -0.04]];
  const nzScale = single ? 1.22 : 1;
  for (const [nx, ny] of nozzlePositions) {
    const noz = new THREE.CylinderGeometry(0.44, 0.58, 1.5, 18, 1, true);
    noz.rotateX(Math.PI / 2);
    add(noz, nozzleMat, nx, ny, 7.0, 0, 0, 0, nzScale, nzScale, 1);
  }

  // Nose probe (longer with `look.nose`).
  if (look.nose > 0.05) {
    const probe = 0.35 + 1.25 * look.nose;
    add(new THREE.CylinderGeometry(0.028, 0.04, probe, 6), nozzleMat, 0, 0, -7.55 - probe * 0.5, Math.PI / 2, 0, 0);
  }

  // ——— Glow discs + afterburner flames (unscaled group, positioned in world units) ———
  const nzR = nzScale * G;
  const flameGeo = new THREE.ConeGeometry(0.4 * nzR, 1, 16, 1, true);
  flameGeo.rotateX(Math.PI / 2); // apex → +Z
  flameGeo.translate(0, 0, 0.5); // base at z = 0, apex at z = +1
  const discGeo = new THREE.CircleGeometry(0.42 * nzR, 20);
  const glowMats: THREE.MeshBasicMaterial[] = [];
  const flames: THREE.Mesh[] = [];
  for (const [nx, ny] of nozzlePositions) {
    const fx = nx * S;
    const fy = ny * G;
    const discMat = new THREE.MeshBasicMaterial({ color: 0xff8a3a, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
    glowMats.push(discMat);
    put(group, discGeo, discMat, fx, fy, 7.45 * L);

    for (let layer = 0; layer < 2; layer++) {
      const mat = new THREE.MeshBasicMaterial({
        color: layer === 0 ? 0xff7a2a : 0xbfe4ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const flame = put(group, flameGeo, mat, fx, fy, 7.65 * L);
      flame.renderOrder = 10 + layer;
      flame.userData.layer = layer;
      flames.push(flame);
    }
  }
  const flameScale = L * (single ? 1.35 : 1);

  // ——— Navigation lights ———
  const navGeo = new THREE.SphereGeometry(0.1 * Math.min(1.3, S * G), 8, 6);
  const navL = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xff3044 }), -5.15 * S, -0.05 * G, (tipF - 0.55) * L);
  const navR = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0x2dff8a }), 5.15 * S, -0.05 * G, (tipF - 0.55) * L);
  const strobeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const strobe = put(group, navGeo, strobeMat, 0, 0.9 * G, 5.4 * L);
  strobe.scale.setScalar(1.25);
  navL.renderOrder = navR.renderOrder = strobe.renderOrder = 9;

  // Retractable tricycle gear: nose leg + two main legs (track and wheelbase follow the airframe).
  const wg = Math.max(0.85, G);
  const gearRig = buildGear(group, [
    { x: 0, y: -0.6 * G, z: -3.9 * L, len: 1.15, r: 0.3 * wg, w: 0.2 * wg, fold: -1.5 },
    { x: -1.5 * S, y: -0.42 * G, z: 1.25 * L, len: 1.25, r: 0.4 * wg, w: 0.28 * wg, fold: 1.5 },
    { x: 1.5 * S, y: -0.42 * G, z: 1.25 * L, len: 1.25, r: 0.4 * wg, w: 0.28 * wg, fold: 1.5 }
  ]);
  let wheelSpin = 0;

  // Shared vapour cone + Mach-1 shock ring (fades/fires with the flight model).
  const rig = buildVaporRig(group, {
    coneLen: 10.6 * L,
    coneZ: -8.6 * L,
    maxR: 6.2,
    ringZ0: -2.6 * L,
    ringTravel: 5.2 * L,
    ringScale0: 1.6 * S,
    ringScale1: 6.2 * S
  });

  return {
    group,
    update(dt: number, time: number, s: JetVisualState): void {
      // ——— Flames ———
      const ab = clamp(s.afterburner, 0, 1);
      const dry = 0.25 + s.throttle * 0.3;
      for (const f of flames) {
        const layer = f.userData.layer as number;
        const mat = f.material as THREE.MeshBasicMaterial;
        const len = (layer === 0 ? dry * 1.6 + ab * 5.6 + Math.sin(time * 61 + f.position.x * 9) * 0.25 * (0.3 + ab) : dry * 0.7 + ab * 2.6) * flameScale;
        const wide = layer === 0 ? 1 + ab * 0.25 : 0.62;
        f.scale.set(wide, wide, Math.max(0.05, len));
        mat.opacity = layer === 0 ? clamp(0.28 + ab * 0.62 + (s.stalled ? 0.08 : 0), 0, 0.95) : clamp(0.3 + ab * 0.55, 0, 0.9);
      }
      for (let i = 0; i < glowMats.length; i++) {
        glowMats[i].color.setRGB(1.0, 0.42 + ab * 0.3, 0.16 + ab * 0.2);
        glowMats[i].opacity = clamp(0.35 + ab * 0.65 - (s.stalled ? 0.2 : 0), 0, 1);
      }

      // ——— Nav lights ———
      const strobePhase = (time * 0.9) % 1;
      const strobeOn = strobePhase < 0.06 || (strobePhase > 0.14 && strobePhase < 0.2);
      (strobe.material as THREE.MeshBasicMaterial).color.setScalar(strobeOn ? 5.0 : 0.35);
      (navL.material as THREE.MeshBasicMaterial).color.setRGB(2.4, 0.14, 0.2);
      (navR.material as THREE.MeshBasicMaterial).color.setRGB(0.14, 2.4, 0.6);

      // ——— Landing gear: swing in/out, wheels roll with ground speed ———
      wheelSpin += (s.gear ?? 0) * s.speed * dt * 0.55;
      gearRig.update(s.gear ?? 0, wheelSpin);

      // ——— Vapor cone + shock ring ———
      rig.update(dt, time, s);
    }
  };
}

/* ————————————————————— Reusable vapour cone / shock ring ————————————————————— */

interface VaporRigOptions {
  coneLen: number;
  coneZ: number;
  coneY?: number;
  maxR: number;
  ringZ0: number;
  ringTravel: number;
  ringScale0: number;
  ringScale1: number;
}

interface VaporRig {
  update(dt: number, time: number, s: JetVisualState): void;
}

function buildVaporRig(group: THREE.Group, o: VaporRigOptions): VaporRig {
  const coneGeo = new THREE.ConeGeometry(1, 1, 56, 14, true);
  coneGeo.rotateX(-Math.PI / 2); // apex → −Z, base → +Z
  coneGeo.translate(0, 0, 0.5); // apex at z = 0, base at z = +1
  const vaporMat = new THREE.ShaderMaterial({
    vertexShader: vaporVert,
    fragmentShader: vaporFrag,
    uniforms: {
      // Shared camera position so the cone's fresnel term tracks the view.
      uCamPos: atmo.uCamPos,
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uBurst: { value: 0 },
      uTint: { value: new THREE.Color(0.95, 0.97, 1.0) }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const vapor = new THREE.Mesh(coneGeo, vaporMat);
  vapor.position.set(0, o.coneY ?? 0.05, o.coneZ);
  vapor.frustumCulled = false;
  vapor.renderOrder = 12;
  vapor.visible = false;
  group.add(vapor);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.016, 8, 72), ringMat);
  ring.position.set(0, o.coneY ?? 0.05, o.ringZ0);
  ring.visible = false;
  ring.renderOrder = 13;
  group.add(ring);

  let lastRingBurst = 0;
  let ringPhase = 0;

  return {
    update(dt: number, time: number, s: JetVisualState): void {
      const vis = s.vaporOpacity > 0.004 && s.speed > 60;
      vapor.visible = vis;
      if (vis) {
        const H = o.coneLen;
        // Visual half-angle follows the flight model's PG / Mach angle: the
        // base radius swells to the airframe's clamp right at Mach 1 (the
        // snap), then narrows into a classic Mach cone as speed builds.
        const R = clamp(Math.tan(clamp(s.coneAngle, 0.04, 1.2)) * H * 0.3, 1.15, o.maxR);
        const boil = 1 + Math.sin(time * 47) * 0.018 * (0.4 + s.shockBurst) + Math.sin(time * 31.7 + 1.3) * 0.012;
        vapor.scale.set(R * boil, R * boil * 0.94, H);
        vapor.rotation.z = Math.sin(time * 39) * 0.012 * s.vaporOpacity;
        vaporMat.uniforms.uTime.value = time;
        vaporMat.uniforms.uOpacity.value = s.vaporOpacity;
        vaporMat.uniforms.uBurst.value = s.shockBurst;
      }

      // Shock ring: snapped outward once when the burst starts, then expands and fades.
      if (s.shockBurst > lastRingBurst + 0.05 && s.shockBurst > 0.9) {
        ringPhase = 0;
        ring.visible = true;
      }
      lastRingBurst = s.shockBurst;
      if (ring.visible) {
        ringPhase = Math.min(1, ringPhase + dt * 1.9);
        const e = 1 - Math.pow(1 - ringPhase, 2.4);
        const sc = o.ringScale0 + e * o.ringScale1;
        ring.scale.set(sc, sc, 1);
        ring.position.z = o.ringZ0 + ringPhase * o.ringTravel;
        ringMat.opacity = (1 - ringPhase) * (1 - ringPhase) * Math.min(1, s.shockBurst * 3 + 0.4);
        if (ringPhase >= 1) ring.visible = false;
      }
    }
  };
}

/* ————————————————————— Shared pieces for other airframes ————————————————————— */

function put(group: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  group.add(m);
  return m;
}

/** Vertical fin in the (aft, height) plane, centred on x = 0. */
function finShape(points: [number, number][], thickness: number): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: thickness, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.06, bevelSegments: 2 });
  geo.rotateY(-Math.PI / 2);
  geo.translate(thickness / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

interface FlameRig {
  glowMats: THREE.MeshBasicMaterial[];
  flames: THREE.Mesh[];
}

function buildFlames(group: THREE.Group, positions: [number, number, number][], radius: number): FlameRig {
  const flameGeo = new THREE.ConeGeometry(radius, 1, 14, 1, true);
  flameGeo.rotateX(Math.PI / 2);
  flameGeo.translate(0, 0, 0.5);
  const discGeo = new THREE.CircleGeometry(radius * 1.05, 18);
  const glowMats: THREE.MeshBasicMaterial[] = [];
  const flames: THREE.Mesh[] = [];
  for (const [x, y, z] of positions) {
    const discMat = new THREE.MeshBasicMaterial({ color: 0xff8a3a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    glowMats.push(discMat);
    put(group, discGeo, discMat, x, y, z + 0.05);
    for (let layer = 0; layer < 2; layer++) {
      const mat = new THREE.MeshBasicMaterial({
        color: layer === 0 ? 0xff7a2a : 0xbfe4ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const f = put(group, flameGeo, mat, x, y, z + 0.2);
      f.renderOrder = 10 + layer;
      f.userData.layer = layer;
      flames.push(f);
    }
  }
  return { glowMats, flames };
}

function updateFlames(rig: FlameRig, time: number, s: JetVisualState, dryBase = 0.25, flameLen = 1): void {
  const ab = clamp(s.afterburner, 0, 1);
  const dry = dryBase + s.throttle * 0.3;
  for (const f of rig.flames) {
    const layer = f.userData.layer as number;
    const mat = f.material as THREE.MeshBasicMaterial;
    const len = (layer === 0 ? dry * 1.6 + ab * 5.6 + Math.sin(time * 61 + f.position.x * 9) * 0.25 * (0.3 + ab) : dry * 0.7 + ab * 2.6) * flameLen;
    const wide = layer === 0 ? 1 + ab * 0.25 : 0.62;
    f.scale.set(wide, wide, Math.max(0.05, len));
    mat.opacity = layer === 0 ? clamp(0.24 + ab * 0.62, 0, 0.95) : clamp(0.26 + ab * 0.55, 0, 0.9);
  }
  for (const g of rig.glowMats) {
    g.color.setRGB(1.0, 0.42 + ab * 0.3, 0.16 + ab * 0.2);
    g.opacity = clamp(0.32 + ab * 0.65, 0, 1);
  }
}

/* ————————————————————— Parametric passenger jet ————————————————————— */

/**
 * Passenger jet (kind 'airliner'). `look` drives livery, fuselage length and
 * girth, wing span and sweep, 2 or 4 under-wing engines, high or low wing,
 * winglets, single or twin fins and nose length.
 */
export function createAirliner(lookIn?: Partial<PlaneLook> | number, accentHex?: number): JetVisual {
  const look = resolveLook(lookIn, accentHex);
  const S = clamp(look.span, 0.65, 1.45);
  const L = clamp(look.len, 0.65, 1.45);
  const G = clamp(look.girth, 0.75, 1.35);
  const SW = clamp(look.sweep, 0.65, 1.4);
  const four = look.engines >= 4;
  const group = new THREE.Group();
  group.name = 'airliner';

  const skinMat = new THREE.MeshStandardMaterial({ color: look.skin, metalness: 0.28, roughness: 0.36 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: look.trim, metalness: 0.35, roughness: 0.42 });
  const accentMat = new THREE.MeshStandardMaterial({ color: look.accent, metalness: 0.25, roughness: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0a1420, metalness: 0.85, roughness: 0.1, emissive: 0x051020 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x8c95a1, metalness: 0.75, roughness: 0.34, side: THREE.DoubleSide });
  const fanMat = new THREE.MeshStandardMaterial({ color: 0x2b323c, metalness: 0.6, roughness: 0.5 });

  // ——— Hull: 38 m lathe tube scaled (girth, girth, length) ———
  const hull = new THREE.Group();
  hull.scale.set(G, G, L);
  group.add(hull);
  const profile: [number, number][] = [
    [0.0, 0.0],
    [0.5, 0.5],
    [1.05, 1.8],
    [1.6, 4.2],
    [1.92, 7.4],
    [2.02, 11.5],
    [2.02, 22.0],
    [1.95, 27.5],
    [1.55, 31.6],
    [0.9, 34.8],
    [0.32, 37.2 + 1.2 * look.nose],
    [0.0, 38.0 + 1.6 * look.nose]
  ];
  const fus = new THREE.LatheGeometry(profile.map(([r, a]) => new THREE.Vector2(r, a)), 32);
  fus.rotateX(Math.PI / 2);
  fus.scale(1.0, 0.97, 1.0);
  fus.translate(0, 0, -19.0);
  put(hull, fus, skinMat);
  // Pale belly radome.
  const belly = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const bm = put(hull, belly, bellyMat, 0, 0.1, -5.5);
  bm.scale.set(1.99, 1.9, 12.5);

  // Livery stripes on the hull.
  if (look.stripes !== 2) {
    for (const side of [-1, 1]) put(hull, new THREE.BoxGeometry(0.05, look.stripes === 3 ? 0.52 : 0.34, 19.0), accentMat, side * 2.02, look.stripes === 3 ? -0.28 : -0.1, 0.5);
  }
  if (look.stripes === 1 || look.stripes === 3) {
    // Accent lower-belly cap.
    const cap = put(hull, new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), accentMat, 0, 0.1, -0.5);
    cap.scale.set(2.06, 2.02, 14.8);
  }
  if (look.stripes === 2) {
    const noseCap = put(hull, new THREE.SphereGeometry(1, 16, 10), accentMat, 0, 0, -17.9 - 0.4 * look.nose);
    noseCap.scale.set(1.02, 0.98, 2.6);
    for (const side of [-1, 1]) put(hull, new THREE.BoxGeometry(0.05, 0.12, 27.0), accentMat, side * 2.02, 0.32, 0.4);
  }

  // Cabin windows + cockpit glazing.
  const winGeo = new THREE.BoxGeometry(0.06, 0.34, 0.44);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 22; i++) {
      const z = -11.2 + i * 1.02;
      put(hull, winGeo, glassMat, side * 2.015, 0.52, z);
    }
  }
  put(hull, new THREE.BoxGeometry(1.95, 0.5, 1.5), glassMat, 0, 0.72, -17.1 - 0.5 * look.nose, 0.42, 0, 0);
  put(hull, new THREE.BoxGeometry(0.06, 0.5, 1.4), accentMat, 0, 0.72, 18.2); // tail cone flash

  // ——— Wings, wing box, tail: scaled (span, girth, length) ———
  const wingG = new THREE.Group();
  wingG.scale.set(S, G, L);
  group.add(wingG);
  const wingY = look.highWing ? 0.62 : -0.62;
  put(wingG, new THREE.BoxGeometry(3.6, 0.55, 9.5), bellyMat, 0, wingY - 0.08, 1.2);
  const addSurface = (points: [number, number][], thickness: number, bevel: number, mat: THREE.Material, y: number): void => {
    for (const side of [-1, 1] as const) {
      put(wingG, liftingSurface(points.map(([x, f]) => [x * side, f] as [number, number]), thickness, bevel), mat, 0, y, 0);
    }
  };
  const tipF = -3.2 - 2.2 * (SW - 1); // leading-edge tip, forward coordinate
  const tipB = tipF - 2.0;
  addSurface(
    [
      [1.8, 3.4],
      [16.0, tipF],
      [16.3, tipB],
      [1.8, -4.6]
    ],
    0.42,
    0.09,
    skinMat,
    wingY
  );
  if (look.winglets) {
    for (const side of [-1, 1]) {
      put(wingG, new THREE.BoxGeometry(0.14, 1.9, 0.9), accentMat, side * 16.2, wingY + 0.72, tipF - 0.3, 0, 0, side * -0.26);
    }
  }
  // Horizontal stabilisers.
  const stabF = -13.4 - 2.5 * (SW - 1);
  addSurface(
    [
      [0.7, stabF],
      [6.8, stabF - 3.0],
      [7.0, stabF - 4.2],
      [0.7, stabF - 4.0]
    ],
    0.24,
    0.05,
    skinMat,
    0.3
  );
  // Vertical fin (accent, or skin with an accent cap for livery 1).
  const finMat = look.stripes === 1 ? skinMat : accentMat;
  if (look.twinFin) {
    for (const side of [-1, 1]) {
      put(wingG, finShape([[0, 0], [3.4, 5.4], [5.5, 5.4], [7.2, 0]], 0.24), finMat, side * 1.5, 1.15, 11.6, 0, 0, -side * 0.22);
      put(wingG, new THREE.BoxGeometry(0.3, 0.3, 3.4), accentMat, side * 1.5 + (side * 2.6), 6.4, 16.4, 0, 0, -side * 0.22);
    }
  } else {
    put(wingG, finShape([[0, 0], [3.4, 5.4], [5.5, 5.4], [7.2, 0]], 0.24), finMat, 0, 1.15, 11.6);
    if (look.stripes === 1) put(wingG, new THREE.BoxGeometry(0.3, 1.0, 3.2), accentMat, 0, 6.2, 16.4);
  }

  // ——— Under-wing turbofans (2 or 4) ———
  const E = clamp(G * (four ? 0.72 : 1), 0.6, 1.4);
  const engineX = four ? [-9.4, -5.2, 5.2, 9.4] : [-5.6, 5.6];
  const flamePos: [number, number, number][] = [];
  for (const ex of engineX) {
    const eng = new THREE.Group();
    eng.position.set(ex * S, (wingY - 1.0) * G, 2.2 * L);
    eng.scale.set(E, E, L);
    group.add(eng);
    const nac = new THREE.CylinderGeometry(1.02, 0.86, 4.8, 22, 1, true);
    nac.rotateX(Math.PI / 2);
    put(eng, nac, skinMat, 0, 0, 0);
    put(eng, new THREE.TorusGeometry(1.0, 0.1, 8, 22), metalMat, 0, 0, -2.4);
    put(eng, new THREE.CircleGeometry(0.86, 22), fanMat, 0, 0, -2.34);
    put(eng, new THREE.CylinderGeometry(0.62, 0.72, 1.1, 18, 1, true), metalMat, 0, 0, 2.7, Math.PI / 2, 0, 0);
    put(eng, new THREE.BoxGeometry(0.4, 1.15, 3.2), bellyMat, 0, 1.05, -0.2);
    flamePos.push([ex * S, (wingY - 1.0) * G, 2.2 * L + 1.25 * L]);
  }
  const flameRig = buildFlames(group, flamePos, 0.52 * E);

  // ——— Navigation lights ———
  const navGeo = new THREE.SphereGeometry(0.11 * Math.min(1.3, S * G), 8, 6);
  const navL = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xff3044 }), -16.25 * S, (wingY - 0.52) * G, tipF * L + 0.9 * L);
  const navR = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0x2dff8a }), 16.25 * S, (wingY - 0.52) * G, tipF * L + 0.9 * L);
  const strobe = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 6.6 * G, 17.0 * L);
  navL.renderOrder = navR.renderOrder = strobe.renderOrder = 9;

  // Retractable tricycle gear: long nose leg + two main bogies.
  const wg = Math.max(0.85, G);
  const gearRig = buildGear(group, [
    { x: 0, y: -1.7 * G, z: -12.5 * L, len: 1.3, r: 0.5 * wg, w: 0.34 * wg, fold: -1.5 },
    { x: -3.5 * S, y: -1.35 * G, z: 1.0 * L, len: 1.45, r: 0.62 * wg, w: 0.46 * wg, fold: 1.5 },
    { x: 3.5 * S, y: -1.35 * G, z: 1.0 * L, len: 1.45, r: 0.62 * wg, w: 0.46 * wg, fold: 1.5 }
  ]);
  let wheelSpin = 0;

  const rig = buildVaporRig(group, {
    coneLen: 15 * L,
    coneZ: -19.6 * L,
    coneY: 0.2 * G,
    maxR: 5.6,
    ringZ0: -8 * L,
    ringTravel: 11 * L,
    ringScale0: 2.2 * S,
    ringScale1: 7.5 * S
  });

  return {
    group,
    update(dt: number, time: number, s: JetVisualState): void {
      updateFlames(flameRig, time, s, 0.5, 0.85 * L);
      const strobePhase = (time * 0.9 + 0.3) % 1;
      const strobeOn = strobePhase < 0.06 || (strobePhase > 0.14 && strobePhase < 0.2);
      (strobe.material as THREE.MeshBasicMaterial).color.setScalar(strobeOn ? 5.0 : 0.35);
      (navL.material as THREE.MeshBasicMaterial).color.setRGB(2.4, 0.14, 0.2);
      (navR.material as THREE.MeshBasicMaterial).color.setRGB(0.14, 2.4, 0.6);
      wheelSpin += (s.gear ?? 0) * s.speed * dt * 0.5;
      gearRig.update(s.gear ?? 0, wheelSpin);
      rig.update(dt, time, s);
    }
  };
}

/* ————————————————————— Parametric flying-wing bomber ————————————————————— */

/**
 * B-2 family flying wing (kind 'b2'). `look` drives colour, span / chord /
 * thickness, leading-edge sweep, dorsal hump size, trailing-edge notch depth,
 * 2 or 4 buried engines, foreplanes, wingtip fins and livery markings.
 */
export function createB2(lookIn?: Partial<PlaneLook> | number, accentHex?: number): JetVisual {
  const look = resolveLook(lookIn, accentHex);
  const S = clamp(look.span, 0.65, 1.45);
  const L = clamp(look.len, 0.65, 1.45);
  const G = clamp(look.girth, 0.7, 1.4);
  const SW = clamp(look.sweep, 0.65, 1.4);
  const humpK = clamp(look.hump, 0.4, 1.6);
  const saw = clamp(0.35 + 0.22 * (look.teeth - 2), 0.25, 1.15);
  const group = new THREE.Group();
  group.name = 'b2-spirit';

  // Everything wing-like is scaled (span, thickness, length); wheels, flames
  // and the vapour cone sit in `group` so they keep true size.
  const air = new THREE.Group();
  air.scale.set(S, G, L);
  group.add(air);

  const skinMat = new THREE.MeshStandardMaterial({ color: look.skin, metalness: 0.38, roughness: 0.58 });
  const panelMat = new THREE.MeshStandardMaterial({ color: look.accent, metalness: 0.45, roughness: 0.52 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: look.trim, metalness: 0.3, roughness: 0.66 });
  const accentMat = new THREE.MeshStandardMaterial({ color: look.accent, metalness: 0.35, roughness: 0.45, emissive: 0x0a0500 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0a1220, metalness: 0.85, roughness: 0.1, emissive: 0x061018 });
  const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x3d424b, metalness: 0.8, roughness: 0.36, side: THREE.DoubleSide });

  // ——— Flying wing: swept leading edge, sawtooth trailing edge ———
  // Half planform in (x, forward) space; mirrored across x = 0. `SW` pivots
  // the sweep about the nose root, `saw` deepens the trailing-edge notches.
  const rawHalf: [number, number][] = [
    [0, 5.8],
    [1.5, 4.7],
    [3.3, 3.1],
    [9.6, -0.3],
    [17.2, -3.3],
    [25.2, -5.6],
    [25.7, -6.9],
    [19.6, -5.0 - 1.5 * saw],
    [13.4, -5.2 - 2.5 * saw],
    [7.6, -4.9 - 1.4 * saw],
    [0, -6.9]
  ];
  const half: [number, number][] = rawHalf.map(([x, f]) => [x, 5.8 + (f - 5.8) * SW] as [number, number]);
  const trailF = half[half.length - 1][1]; // root trailing-edge forward coordinate
  for (const side of [-1, 1] as const) {
    put(air, liftingSurface(half.map(([x, f]) => [x * side, f] as [number, number]), 1.12, 0.3), skinMat, 0, 0.05, 0);
  }
  // Leading-edge RAM strip along the nose.
  put(air, new THREE.BoxGeometry(2.4, 0.34, 2.2), edgeMat, 0, 0.62, -3.6, 0.32, 0, 0);

  // ——— Cockpit hump + flush canopy (`look.hump` scales it) ———
  const hump = put(air, new THREE.SphereGeometry(1, 20, 12), skinMat, 0, 0.5, -3.0);
  hump.scale.set(1.5, 0.55 * humpK, 3.2 * (0.8 + 0.2 * humpK));
  const canopy = put(air, new THREE.SphereGeometry(1, 16, 10), glassMat, 0, 0.5 + 0.36 * humpK, -4.3);
  canopy.scale.set(0.78, 0.34, 1.75);

  // ——— Buried engine nacelle humps with serrated exhaust troughs (2 or 4) ———
  const engineX = look.engines >= 4 ? [-5.6, -2.2, 2.2, 5.6] : [-3.3, 3.3];
  // Exhaust troughs sit just inside the root trailing edge (body +Z is aft).
  const exhaustZ = -trailF - 0.95;
  const slabLen = exhaustZ + 4.3;
  const slabZ = (exhaustZ - 4.1) / 2;
  const flamePos: [number, number, number][] = [];
  for (const ex of engineX) {
    const side = Math.sign(ex);
    const abs = Math.abs(ex);
    const w = look.engines >= 4 ? 1.7 : 2.4;
    const panelZ = slabZ - (abs - 3.3) * 0.5;
    put(air, new THREE.BoxGeometry(w, 0.62, slabLen), panelMat, ex, 0.56, panelZ);
    put(air, new THREE.BoxGeometry(0.06, 0.5, slabLen - 1.2), edgeMat, ex + side * (w * 0.5 - 0.08), 0.56, panelZ);
    put(air, new THREE.BoxGeometry(w * 0.9, 0.34, 0.9), nozzleMat, ex, 0.22, exhaustZ - 0.2);
    const slot = new THREE.CylinderGeometry(0.44, 0.52, 1.1, 16, 1, true);
    slot.rotateX(Math.PI / 2);
    slot.scale(1.9, 0.5, 1);
    put(air, slot, nozzleMat, ex, 0.18, exhaustZ);
    flamePos.push([ex * S, 0.18 * G, exhaustZ * L + 0.5]);
  }
  const flameRig = buildFlames(group, flamePos, 0.48 * Math.min(1.25, G));

  // ——— Foreplanes (`look.canard`) ———
  if (look.canard) {
    const cq: [number, number][] = [
      [1.2, 4.6],
      [5.2, 2.9],
      [5.4, 2.2],
      [1.2, 2.4]
    ];
    for (const side of [-1, 1] as const) {
      put(air, liftingSurface(cq.map(([x, f]) => [x * side, 5.8 + (f - 5.8) * SW] as [number, number]), 0.18, 0.06), accentMat, 0, 0.3, 0);
    }
  }

  // ——— Wingtip fins (`look.winglets`) ———
  if (look.winglets) {
    for (const side of [-1, 1]) {
      put(air, new THREE.BoxGeometry(0.22, 1.5, 1.7), edgeMat, side * 24.6, 0.55, 4.9 * SW + 0.4, 0, 0, side * -0.28);
    }
  }

  // ——— Livery markings ———
  const edgeTipX = half[5][0];
  const edgeTipF = half[5][1];
  if (look.stripes === 0) {
    for (const side of [-1, 1]) put(air, new THREE.BoxGeometry(1.5, 0.04, 0.5), edgeMat, side * 13.5, 0.6, 0.2, 0, side * 0.62, 0);
  } else if (look.stripes === 1) {
    // Accent tip pods + accent nose band.
    put(air, new THREE.BoxGeometry(2.6, 0.4, 1.6), accentMat, 0, 0.66, -1.6, 0.32, 0, 0);
    for (const side of [-1, 1]) put(air, new THREE.BoxGeometry(2.6, 0.24, 2.2), accentMat, side * (edgeTipX - 2.4), 0.62, -edgeTipF + 0.6, -0.09, 0, 0);
  } else if (look.stripes === 2) {
    // Twin accent spine stripes running chordwise either side of the hump.
    for (const side of [-1, 1]) put(air, new THREE.BoxGeometry(0.6, 0.06, 9.5), accentMat, side * 1.35, 0.63, -0.6);
  } else {
    // Accent two-tone outer wing panels.
    const tipHalf: [number, number][] = [half[4], half[5], half[6], half[7], [17.2, half[4][1] + 0.6]];
    for (const side of [-1, 1] as const) {
      put(air, liftingSurface(tipHalf.map(([x, f]) => [x * side, f] as [number, number]), 0.08, 0.02), accentMat, 0, 0.64, 0);
    }
  }

  // ——— Navigation lights ———
  const navGeo = new THREE.SphereGeometry(0.13 * Math.min(1.3, S * G), 8, 6);
  const navL = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xff3044 }), -(edgeTipX + 0.3) * S, 0.0, -edgeTipF * L);
  const navR = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0x2dff8a }), (edgeTipX + 0.3) * S, 0.0, -edgeTipF * L);
  const strobe = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, (0.5 + 0.65 * humpK) * G, 2.6 * L);
  navL.renderOrder = navR.renderOrder = strobe.renderOrder = 9;

  // Retractable gear: twin-wheel nose leg + two inboard main legs.
  const wg = Math.max(0.85, G);
  const gearRig = buildGear(group, [
    { x: 0, y: -0.55 * G, z: -3.6 * L, len: 0.95, r: 0.34 * wg, w: 0.24 * wg, fold: -1.5 },
    { x: -4.6 * S, y: -0.45 * G, z: 1.2 * L, len: 1.0, r: 0.46 * wg, w: 0.3 * wg, fold: 1.5 },
    { x: 4.6 * S, y: -0.45 * G, z: 1.2 * L, len: 1.0, r: 0.46 * wg, w: 0.3 * wg, fold: 1.5 }
  ]);
  let wheelSpin = 0;

  const rig = buildVaporRig(group, {
    coneLen: 16 * L,
    coneZ: -7.8 * L,
    coneY: 0.15 * G,
    maxR: 7.6,
    ringZ0: -4.2 * L,
    ringTravel: 9.5 * L,
    ringScale0: 2.6 * S,
    ringScale1: 9.2 * S
  });

  return {
    group,
    update(dt: number, time: number, s: JetVisualState): void {
      updateFlames(flameRig, time, s, 0.2, 1.0 * L);
      const strobePhase = (time * 0.9 + 0.55) % 1;
      const strobeOn = strobePhase < 0.06 || (strobePhase > 0.14 && strobePhase < 0.2);
      (strobe.material as THREE.MeshBasicMaterial).color.setScalar(strobeOn ? 5.0 : 0.35);
      (navL.material as THREE.MeshBasicMaterial).color.setRGB(2.4, 0.14, 0.2);
      (navR.material as THREE.MeshBasicMaterial).color.setRGB(0.14, 2.4, 0.6);
      wheelSpin += (s.gear ?? 0) * s.speed * dt * 0.6;
      gearRig.update(s.gear ?? 0, wheelSpin);
      rig.update(dt, time, s);
    }
  };
}

/* ————————————————————— Parametric helicopter ————————————————————— */

function rotorBladeGeo(len: number, chord: number, thick: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(chord, thick, len);
  g.translate(0, 0, len * 0.5);
  return g;
}

/**
 * Helicopter (kind 'heli'). `look` drives colour, fuselage length and girth,
 * 2–6 main rotor blades and rotor radius, tail style (0 tail rotor, 1 T-tail,
 * 2 fenestron, 3 twin tail rotors), skids or wheels, canopy style, stub wings
 * and stripes.
 */
export function createHeli(lookIn?: Partial<PlaneLook> | number, accentHex?: number): JetVisual {
  const look = resolveLook(lookIn, accentHex);
  const L = clamp(look.len, 0.65, 1.45);
  const G = clamp(look.girth, 0.7, 1.35);
  const R = clamp(look.span, 0.7, 1.45);
  const blades = Math.max(2, Math.min(6, Math.round(look.blades || 4)));
  const tailStyle = Math.round(look.tailStyle) % 4;
  const group = new THREE.Group();
  group.name = 'ah9-wasp';

  const hull = new THREE.Group();
  hull.scale.set(G, G, L);
  group.add(hull);

  const skinMat = new THREE.MeshStandardMaterial({ color: look.skin, metalness: 0.4, roughness: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: look.trim, metalness: 0.45, roughness: 0.5 });
  const accentMat = new THREE.MeshStandardMaterial({ color: look.accent, metalness: 0.3, roughness: 0.45, emissive: 0x0a0500 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0c1a26, metalness: 0.85, roughness: 0.12 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x70767c, metalness: 0.75, roughness: 0.38 });

  // ——— Fuselage pod (nose at −Z) ———
  put(hull, new THREE.CylinderGeometry(0.82, 0.98, 3.8, 18), skinMat, 0, 0.05, -0.9, Math.PI / 2, 0, 0);
  put(hull, new THREE.SphereGeometry(0.82, 18, 12), skinMat, 0, 0.05, -2.8);
  put(hull, new THREE.SphereGeometry(0.98, 18, 12), skinMat, 0, 0.05, 1.0);
  // Canopy: 0 tandem bubble, 1 single wide glasshouse, 2 armoured stepped.
  if (look.canopy === 1) {
    put(hull, new THREE.SphereGeometry(0.7, 16, 10), glassMat, 0, 0.5, -2.1).scale.set(1.05, 0.86, 2.5);
  } else if (look.canopy === 2) {
    put(hull, new THREE.BoxGeometry(1.0, 0.62, 1.15), glassMat, 0, 0.6, -2.75, 0.35, 0, 0);
    put(hull, new THREE.BoxGeometry(0.92, 0.5, 1.0), glassMat, 0, 0.72, -1.65, 0.2, 0, 0);
  } else {
    put(hull, new THREE.SphereGeometry(0.62, 16, 10), glassMat, 0, 0.52, -2.55).scale.set(0.92, 0.78, 1.7);
    put(hull, new THREE.SphereGeometry(0.58, 16, 10), glassMat, 0, 0.62, -1.25).scale.set(0.9, 0.72, 1.35);
  }
  // Engine housing + exhausts.
  put(hull, new THREE.BoxGeometry(1.3, 0.62, 2.6), darkMat, 0, 0.98, 0.15);
  for (const side of [-1, 1]) {
    put(hull, new THREE.CylinderGeometry(0.26, 0.32, 0.9, 12, 1, true), metalMat, side * 0.55, 1.02, 1.55, Math.PI / 2, 0, 0);
  }
  // Nose sensor turret + chain gun.
  put(hull, new THREE.SphereGeometry(0.32, 12, 8), darkMat, 0, -0.52, -3.2);
  put(hull, new THREE.CylinderGeometry(0.07, 0.07, 1.5, 8), metalMat, 0, -0.72, -4.1, Math.PI / 2, 0, 0);

  // ——— Stub wings with rocket pods (accent on striped liveries) ———
  const stubMat = look.stripes === 2 ? accentMat : skinMat;
  for (const side of [-1, 1]) {
    put(hull, new THREE.BoxGeometry(2.1, 0.16, 1.05), stubMat, side * 1.85, -0.05, -0.35);
    put(hull, new THREE.CylinderGeometry(0.3, 0.3, 1.1, 12), darkMat, side * 2.55, -0.34, -0.35, Math.PI / 2, 0, 0);
    put(hull, new THREE.ConeGeometry(0.12, 0.5, 8), metalMat, side * 2.55, -0.34, -1.05, -Math.PI / 2, 0, 0);
  }

  // ——— Livery: 0 none, 1 fuselage band, 2 accent stub wings + tail flash, 3 tail boom chevrons ———
  if (look.stripes === 1) {
    put(hull, new THREE.CylinderGeometry(0.9, 1.0, 0.7, 18), accentMat, 0, 0.05, 0.1, Math.PI / 2, 0, 0);
  } else if (look.stripes === 3) {
    for (let i = 0; i < 3; i++) put(hull, new THREE.BoxGeometry(0.62, 0.66, 0.34), accentMat, 0, 0.38, 3.4 + i * 1.15, 0, 0, 0);
  }

  // ——— Tail boom, fin, stabiliser ———
  put(hull, new THREE.CylinderGeometry(0.2, 0.46, 6.4, 12), skinMat, 0, 0.38, 4.6, Math.PI / 2, 0, 0);
  if (tailStyle === 1) {
    // T-tail: taller fin + high stabiliser.
    put(hull, finShape([[0, 0], [1.7, 2.8], [2.6, 2.8], [3.3, 0]], 0.16), look.stripes === 2 ? accentMat : skinMat, 0, 0.9, 7.0);
    put(hull, new THREE.BoxGeometry(2.6, 0.08, 0.7), skinMat, 0, 3.65, 8.7);
  } else if (tailStyle === 2) {
    // Fenestron: short swept fin with a circular duct instead of a tail rotor.
    put(hull, finShape([[0, 0], [1.2, 2.4], [2.5, 2.6], [3.0, 0.2]], 0.3), look.stripes === 2 ? accentMat : skinMat, 0, 0.7, 7.0);
    put(hull, new THREE.TorusGeometry(0.56, 0.16, 10, 22), darkMat, 0, 1.4, 8.6, 0, Math.PI / 2, 0);
    put(hull, new THREE.CircleGeometry(0.42, 16), metalMat, 0, 1.4, 8.6);
  } else {
    put(hull, finShape([[0, 0], [1.5, 2.3], [2.4, 2.3], [2.9, 0]], 0.16), look.stripes === 2 ? accentMat : skinMat, 0, 0.9, 7.2);
    put(hull, new THREE.BoxGeometry(2.0, 0.08, 0.6), skinMat, 0, 0.55, 7.4);
  }

  // ——— Landing gear: skids or wheels ———
  if (look.skids) {
    const skidMat = look.stripes === 1 ? accentMat : metalMat;
    for (const side of [-1, 1]) {
      put(hull, new THREE.CylinderGeometry(0.08, 0.08, 4.4, 8), skidMat, side * 1.15, -1.45, -0.3, Math.PI / 2, 0, 0);
      put(hull, new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), metalMat, side * 0.98, -0.9, -1.5, 0, 0, side * 0.32);
      put(hull, new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), metalMat, side * 0.98, -0.9, 0.9, 0, 0, side * 0.32);
    }
  } else {
    // Fixed wheeled tricycle undercarriage (in the unscaled group so wheels stay round).
    const wg = Math.max(0.85, G);
    const gearRig = buildGear(group, [
      { x: 0, y: -0.9 * G, z: -2.3 * L, len: 0.85, r: 0.3 * wg, w: 0.2 * wg, fold: 0 },
      { x: -1.2 * G, y: -0.85 * G, z: 0.6 * L, len: 0.85, r: 0.36 * wg, w: 0.24 * wg, fold: 0 }
    ]);
    gearRig.update(1, 0);
  }

  // ——— Main rotor: mast, hub, `blades` blades + a faint blur disc ———
  const rotorR = 7.0 * R;
  put(group, new THREE.CylinderGeometry(0.16 * G, 0.22 * G, 0.85 * L, 10), darkMat, 0, 1.62 * G, 0.1 * L);
  const rotor = new THREE.Group();
  rotor.position.set(0, 2.05 * G, 0.1 * L);
  const bladeMat = new THREE.MeshStandardMaterial({ color: look.stripes === 3 ? look.accent : 0x1b1e22, metalness: 0.3, roughness: 0.65 });
  for (let i = 0; i < blades; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i * Math.PI * 2) / blades;
    put(arm, rotorBladeGeo(rotorR, 0.42 * R, 0.07), bladeMat, 0, 0, 0);
    put(arm, new THREE.BoxGeometry(0.44 * R, 0.09, 0.5), metalMat, 0, 0, rotorR + 0.1);
    rotor.add(arm);
  }
  put(rotor, new THREE.CylinderGeometry(0.34, 0.34, 0.26, 12), darkMat, 0, 0, 0);
  group.add(rotor);
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(rotorR + 0.2, 40),
    new THREE.MeshBasicMaterial({ color: 0xaeb9c4, transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide })
  );
  disc.rotation.x = -Math.PI / 2;
  disc.position.set(0, 2.1 * G, 0.1 * L);
  group.add(disc);

  // ——— Tail rotor(s): conventional, twin, none for T-tail (high stab) / fenestron ———
  const tailRotors: THREE.Group[] = [];
  const addTailRotor = (x: number, y: number, z: number): void => {
    const tr = new THREE.Group();
    tr.position.set(x, y, z);
    put(tr, new THREE.BoxGeometry(0.06, 2.1, 0.2), bladeMat, 0, 0, 0);
    put(tr, new THREE.BoxGeometry(0.06, 0.2, 2.1), bladeMat, 0, 0, 0);
    put(tr, new THREE.CylinderGeometry(0.14, 0.14, 0.3, 10), metalMat, 0, 0, 0, 0, 0, Math.PI / 2);
    group.add(tr);
    tailRotors.push(tr);
  };
  if (tailStyle === 0) addTailRotor(0.3 * G, 1.75 * G, 7.5 * L);
  else if (tailStyle === 1) addTailRotor(0.36 * G, 3.2 * G, 8.9 * L);
  else if (tailStyle === 3) {
    addTailRotor(0.42 * G, 1.9 * G, 7.5 * L);
    addTailRotor(-0.42 * G, 1.9 * G, 7.5 * L);
  }
  // (tailStyle 2 = fenestron: ducted fan, no free tail rotor.)

  // ——— Navigation lights ———
  const navGeo = new THREE.SphereGeometry(0.11, 8, 6);
  const navL = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xff3044 }), -2.9 * G, -0.05 * G, -0.3 * L);
  const navR = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0x2dff8a }), 2.9 * G, -0.05 * G, -0.3 * L);
  const strobe = put(group, navGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 2.35 * G, 6.9 * L);
  navL.renderOrder = navR.renderOrder = strobe.renderOrder = 9;
  const discMat = disc.material as THREE.MeshBasicMaterial;

  return {
    group,
    update(dt: number, time: number, s: JetVisualState): void {
      // Rotor spools with the throttle; blades turn into a soft blur at speed.
      const spin = 9 + 34 * clamp(s.throttle, 0, 1);
      rotor.rotation.y += dt * spin;
      for (const tr of tailRotors) tr.rotation.x += dt * spin * 1.7;
      discMat.opacity = 0.09 + 0.05 * clamp(s.throttle, 0, 1);
      disc.visible = s.throttle > 0.12;
      const strobePhase = (time * 0.9 + 0.15) % 1;
      const strobeOn = strobePhase < 0.06 || (strobePhase > 0.14 && strobePhase < 0.2);
      (strobe.material as THREE.MeshBasicMaterial).color.setScalar(strobeOn ? 5.0 : 0.35);
      (navL.material as THREE.MeshBasicMaterial).color.setRGB(2.4, 0.14, 0.2);
      (navR.material as THREE.MeshBasicMaterial).color.setRGB(0.14, 2.4, 0.6);
    }
  };
}

/** Build the selected airframe from the hangar catalogue (any of the 400 ids). */
export function createAircraft(id: PlaneId): JetVisual {
  const spec = PLANES[id] ?? PLANES.fighter;
  const look = spec.look;
  if (spec.kind === 'heli') return createHeli(look);
  if (spec.kind === 'b2') return createB2(look);
  if (spec.kind === 'airliner') return createAirliner(look);
  return createJet(look);
}
