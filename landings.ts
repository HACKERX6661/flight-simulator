/**
 * Airports — every airfield in field.ts gets a full airport, not just a strip
 * of asphalt: painted runway (canvas texture: edge lines, dashed centreline,
 * threshold piano keys, runway numbers, aiming-point blocks, yellow chevrons),
 * edge/threshold lights and PAPI, a parallel taxiway with connectors, a
 * concrete apron with stand markings, a glass-fronted terminal with jet
 * bridges, a control tower with beacon, a radar, hangars, a fuel farm, flood
 * light masts, a windsock and parked aircraft (airliners, a business jet and
 * helicopters). Terrain under the runway AND the apron court is graded flat by
 * field.ts, so the whole airport sits on a level shelf.
 */
import * as THREE from 'three';
import { LANDING_SITES, APRON_DEPTH, APRON_S1, stripLocal, type LandingSite } from './field';

export interface StripQuery {
  site: LandingSite;
  /** Along-runway coordinate (m, positive toward the take-off direction). */
  s: number;
  /** Lateral offset from the centreline (m, positive right). */
  r: number;
}

/** True while the jet is over the paved runway rectangle (plus a small shoulder). */
export function stripAt(x: number, z: number, margin = 2): StripQuery | null {
  for (const site of LANDING_SITES) {
    const { s, r } = stripLocal(site, x, z);
    if (Math.abs(s) <= site.length / 2 + margin && Math.abs(r) <= site.width / 2 + margin) return { site, s, r };
  }
  return null;
}

export function nearestSite(x: number, z: number): { site: LandingSite; dist: number } {
  let best = LANDING_SITES[0];
  let bd = Infinity;
  for (const site of LANDING_SITES) {
    const d = Math.hypot(x - site.x, z - site.z);
    if (d < bd) {
      bd = d;
      best = site;
    }
  }
  return { site: best, dist: bd };
}

/**
 * Collision boxes of every airport building, world-space AABBs packed as flat
 * [minX, minY, minZ, maxX, maxY, maxZ] sextuples (same layout as the city boxes).
 */
export const AIRPORT_BOXES: number[] = [];
/** Wrapped once so it can be handed straight to segmentHitsBoxes(). */
export const AIRPORT_BOX_LISTS: number[][] = [AIRPORT_BOXES];

/** Point test against the airport colliders (with the aircraft's padding). */
export function airportHits(x: number, y: number, z: number, padXZ: number, padY: number): boolean {
  const list = AIRPORT_BOXES;
  for (let i = 0; i + 5 < list.length; i += 6) {
    if (
      x > list[i] - padXZ &&
      x < list[i + 3] + padXZ &&
      y > list[i + 1] - padY &&
      y < list[i + 4] + padY &&
      z > list[i + 2] - padXZ &&
      z < list[i + 5] + padXZ
    ) {
      return true;
    }
  }
  return false;
}

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Painted runway surface: 256 × 2048 canvas, top = north end (s = −half). */
function runwayTexture(site: LandingSite): THREE.CanvasTexture {
  const W = 256;
  const H = 2048;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  const rnd = rng(0x5a17 + Math.round(site.x * 13 + site.z * 7 + site.yaw * 100));
  if (g) {
    // Asphalt base with subtle patchwork and speckle.
    g.fillStyle = '#2b2e33';
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) {
      const v = 34 + Math.floor(rnd() * 26);
      g.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.18 + rnd() * 0.2})`;
      const w = 4 + rnd() * 26;
      const h = 6 + rnd() * 46;
      g.fillRect(rnd() * W, rnd() * H, w, h);
    }
    // Long tyre-rubber streaks in the touchdown zone.
    for (let i = 0; i < 26; i++) {
      const x = 62 + rnd() * (W - 124);
      const y = rnd() < 0.5 ? 150 + rnd() * 420 : H - 570 + rnd() * 420;
      g.fillStyle = `rgba(10,10,12,${0.12 + rnd() * 0.16})`;
      g.fillRect(x, y, 8 + rnd() * 12, 60 + rnd() * 140);
    }
    // Slight edge darkening + shoulders.
    const edge = g.createLinearGradient(0, 0, W, 0);
    edge.addColorStop(0, 'rgba(8,9,11,0.55)');
    edge.addColorStop(0.045, 'rgba(8,9,11,0)');
    edge.addColorStop(0.955, 'rgba(8,9,11,0)');
    edge.addColorStop(1, 'rgba(8,9,11,0.55)');
    g.fillStyle = edge;
    g.fillRect(0, 0, W, H);

    const paint = (a: number): string => `rgba(236,238,240,${a})`;
    // Side stripes.
    g.fillStyle = paint(0.92);
    g.fillRect(14, 34, 9, H - 68);
    g.fillRect(W - 23, 34, 9, H - 68);
    // Dashed centreline (every other dash skipped in the threshold zones).
    for (let y = 250; y < H - 280; y += 84) {
      g.fillRect(W / 2 - 4, y, 8, 46);
    }
    // Threshold piano keys at both ends.
    const endZone = (top: boolean): void => {
      const y0 = top ? 46 : H - 46 - 64;
      for (let i = 0; i < 8; i++) {
        const x = 38 + i * ((W - 76) / 8) + 4;
        if (Math.abs(x + 9 - W / 2) < 16) continue;
        g.fillRect(x, y0, 18, 64);
      }
    };
    endZone(true);
    endZone(false);
    // Runway designators (strip has no crosswind strip here → "36"/"18" style).
    g.save();
    g.fillStyle = paint(0.94);
    g.font = 'bold 62px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.translate(W / 2, 168);
    g.fillText('36', 0, 0);
    g.restore();
    g.save();
    g.fillStyle = paint(0.94);
    g.font = 'bold 62px Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.translate(W / 2, H - 168);
    g.rotate(Math.PI);
    g.fillText('18', 0, 0);
    g.restore();
    // Aiming-point blocks + touchdown-zone bars (both ends).
    const tdz = (top: boolean): void => {
      const dir = top ? 1 : -1;
      const base = top ? 0 : H;
      g.fillStyle = paint(0.9);
      g.fillRect(W / 2 - 46, base + dir * 520 - (top ? 0 : 44), 24, 44);
      g.fillRect(W / 2 + 22, base + dir * 520 - (top ? 0 : 44), 24, 44);
      for (const off of [300, 380]) {
        for (const side of [-1, 1]) {
          const x = W / 2 + side * 54 + (side > 0 ? 8 : -8);
          g.fillRect(x - 4, base + dir * off - (top ? 0 : 26), 8, 26);
        }
      }
    };
    tdz(true);
    tdz(false);
    // Yellow displaced-threshold chevrons near each end.
    g.fillStyle = 'rgba(240,200,60,0.88)';
    for (const top of [true, false]) {
      const y0 = top ? 120 : H - 120;
      const dir = top ? 1 : -1;
      for (const dx of [-58, -30, -2, 26]) {
        g.save();
        g.translate(W / 2 + dx, y0);
        g.beginPath();
        g.moveTo(0, -16 * dir);
        g.lineTo(14, 0);
        g.lineTo(0, 16 * dir);
        g.lineTo(0, 6 * dir);
        g.lineTo(5, 0);
        g.lineTo(0, -6 * dir);
        g.closePath();
        g.fill();
        g.restore();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/* ————————————————————— Airport kit: shared geometry + materials ————————————————————— */

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_SPHERE = new THREE.SphereGeometry(1, 10, 8);

const M = {
  asphalt: new THREE.MeshStandardMaterial({ color: 0x33373e, roughness: 0.94, metalness: 0.02 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x676d76, roughness: 0.9, metalness: 0.03 }),
  pad: new THREE.MeshStandardMaterial({ color: 0x4b515b, roughness: 0.92, metalness: 0.04 }),
  wall: new THREE.MeshStandardMaterial({ color: 0xcdd2d9, roughness: 0.68, metalness: 0.1 }),
  wallWarm: new THREE.MeshStandardMaterial({ color: 0xd9d3c5, roughness: 0.75, metalness: 0.06 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x46505f, roughness: 0.58, metalness: 0.32 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x8a929c, roughness: 0.52, metalness: 0.38 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x163450, roughness: 0.14, metalness: 0.72, emissive: 0x1e5286, emissiveIntensity: 0.5 }),
  stripe: new THREE.MeshStandardMaterial({ color: 0xf0c23c, roughness: 0.72, metalness: 0.05 }),
  door: new THREE.MeshStandardMaterial({ color: 0x1b2129, roughness: 0.82, metalness: 0.12 }),
  tank: new THREE.MeshStandardMaterial({ color: 0xe6e8eb, roughness: 0.48, metalness: 0.26 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xff7a2a, roughness: 0.72, side: THREE.DoubleSide }),
  lamp: new THREE.MeshBasicMaterial({ color: 0xfff3d2, toneMapped: false }),
  beacon: new THREE.MeshBasicMaterial({ color: 0xff3d2e, toneMapped: false })
};

function box(
  parent: THREE.Object3D,
  mat: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number
): THREE.Mesh {
  const m = new THREE.Mesh(UNIT_BOX, mat);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

function cyl(
  parent: THREE.Object3D,
  mat: THREE.Material,
  rt: number,
  rb: number,
  h: number,
  x: number,
  y: number,
  z: number,
  seg = 14
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/** Solid half-tube arch lying along Z, bulging upward (height = radius × squash). */
function archRoof(radius: number, length: number, squash: number): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(radius, radius, length, 18, 1, false, 0, Math.PI);
  geo.rotateX(Math.PI / 2);
  geo.rotateZ(Math.PI / 2);
  geo.scale(1, squash, 1);
  return geo;
}

/** Static parked airliner (nose points toward −Z before the caller rotates it). ~35 m long. */
function parkedAirliner(bodyHex: number, accentHex: number): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.4, metalness: 0.35 });
  const accent = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.45, metalness: 0.25 });
  // Fuselage along Z, nose at −Z.
  const fuse = cyl(g, body, 2.2, 2.2, 30, 0, 3.2, 0, 16);
  fuse.rotation.x = Math.PI / 2;
  const nose = cyl(g, body, 0.45, 2.2, 5.6, 0, 3.2, -17.8, 16);
  nose.rotation.x = -Math.PI / 2;
  const tail = cyl(g, body, 2.2, 0.6, 6, 0, 3.35, 18, 16);
  tail.rotation.x = Math.PI / 2;
  // Cockpit + cabin window bands.
  box(g, M.glass, 2.6, 0.9, 1.6, 0, 4.3, -15.4);
  box(g, M.door, 4.46, 0.55, 25, 0, 4.1, 0.5);
  // Wings with accent winglets.
  box(g, body, 36, 0.55, 5.6, 0, 2.95, 3.6);
  box(g, accent, 0.5, 2.4, 3.2, -18, 4.2, 4.6);
  box(g, accent, 0.5, 2.4, 3.2, 18, 4.2, 4.6);
  // Engines under the wings.
  for (const sx of [-8, 8]) {
    const eng = cyl(g, M.metal, 1.1, 1.15, 4.4, sx, 1.95, 1.2, 12);
    eng.rotation.x = Math.PI / 2;
    box(g, M.door, 1.6, 1.5, 0.3, sx, 1.95, -1.05);
  }
  // Tail fin + stabiliser.
  box(g, accent, 0.55, 8.6, 5.4, 0, 8.9, 19.4);
  box(g, body, 13, 0.45, 2.8, 0, 4.7, 20.2);
  // Landing gear (wheels touch y = 0).
  for (const [gx, gz] of [[-3.7, 4.4], [3.7, 4.4], [0, -13.2]] as const) {
    cyl(g, M.metal, 0.2, 0.2, 1.5, gx, 0.85, gz, 6);
    const wheel = cyl(g, M.door, 0.55, 0.55, 0.42, gx, 0.55, gz, 10);
    wheel.rotation.z = Math.PI / 2;
  }
  return g;
}

/** Static parked business jet (nose toward −Z before rotation). ~17 m long. */
function parkedBizjet(bodyHex: number, accentHex: number): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.35, metalness: 0.45 });
  const accent = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.4, metalness: 0.3 });
  const fuse = cyl(g, body, 1.25, 1.25, 10, 0, 1.75, 0, 14);
  fuse.rotation.x = Math.PI / 2;
  const nose = cyl(g, body, 0.3, 1.25, 2.8, 0, 1.75, -6.4, 14);
  nose.rotation.x = -Math.PI / 2;
  const tail = cyl(g, body, 1.25, 0.4, 3.4, 0, 1.95, 6.7, 14);
  tail.rotation.x = Math.PI / 2;
  box(g, M.glass, 1.5, 0.55, 1.2, 0, 2.4, -4.4);
  box(g, M.door, 2.54, 0.32, 7.6, 0, 2.3, 0.2);
  // Swept-ish wings + winglets.
  box(g, body, 15.5, 0.36, 3.1, 0, 1.55, 2.2);
  box(g, accent, 0.32, 1.5, 2.0, -7.75, 2.35, 2.9);
  box(g, accent, 0.32, 1.5, 2.0, 7.75, 2.35, 2.9);
  // Rear-mounted engines.
  for (const sx of [-1.8, 1.8]) {
    const eng = cyl(g, M.metal, 0.6, 0.62, 2.4, sx, 2.2, 6.2, 12);
    eng.rotation.x = Math.PI / 2;
  }
  // T-tail.
  box(g, accent, 0.38, 4.4, 2.2, 0, 5.2, 7.9);
  box(g, body, 6.6, 0.3, 1.5, 0, 7.4, 8.1);
  // Gear.
  for (const [gx, gz] of [[-1.7, 2.4], [1.7, 2.4], [0, -4.6]] as const) {
    cyl(g, M.metal, 0.12, 0.12, 0.9, gx, 0.5, gz, 6);
    const wheel = cyl(g, M.door, 0.34, 0.34, 0.26, gx, 0.34, gz, 10);
    wheel.rotation.z = Math.PI / 2;
  }
  return g;
}

/** Static parked helicopter resting on its skids (nose toward −Z before rotation). */
function parkedHeli(bodyHex: number, accentHex: number): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: bodyHex, roughness: 0.45, metalness: 0.3 });
  const accent = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.5, metalness: 0.2 });
  // Cabin pod.
  const pod = new THREE.Mesh(UNIT_SPHERE, body);
  pod.scale.set(1.35, 1.35, 2.5);
  pod.position.set(0, 2.25, -2.4);
  g.add(pod);
  // Cockpit glass.
  box(g, M.glass, 2.1, 1.0, 0.7, 0, 2.75, -4.55);
  // Tail boom + fin + stabiliser.
  const boom = cyl(g, body, 0.3, 0.55, 6.6, 0, 2.5, 3.4, 10);
  boom.rotation.x = Math.PI / 2;
  box(g, accent, 0.28, 2.1, 1.5, 0, 3.7, 6.5);
  box(g, accent, 2.8, 0.2, 1.0, 0, 2.6, 6.0);
  // Rotor mast + two-blade rotor (parked, blades aligned with the boom).
  cyl(g, M.metal, 0.16, 0.22, 0.9, 0, 3.85, -2.2, 8);
  box(g, accent, 15, 0.12, 0.7, 0, 4.32, -2.2);
  box(g, M.metal, 11, 0.1, 0.32, 0, 4.45, -2.2);
  // Tail rotor.
  box(g, M.metal, 0.14, 2.0, 0.34, 0.38, 3.9, 6.75);
  // Skids + struts.
  for (const sx of [-1.15, 1.15]) {
    box(g, M.metal, 0.16, 0.16, 5.8, sx, 0.12, -1.9);
    box(g, M.metal, 0.1, 1.2, 0.1, sx, 0.75, -3.4);
    box(g, M.metal, 0.1, 1.2, 0.1, sx, 0.75, -0.4);
  }
  return g;
}

function buildStrip(site: LandingSite, index: number): THREE.Group {
  const g = new THREE.Group();
  g.name = `runway-${site.id}`;
  g.position.set(site.x, site.elevation, site.z);
  g.rotation.y = -site.yaw;

  const hw = site.width / 2;
  const hb = site.length / 2;
  const rnd = rng(0x51a7 + index * 977 + Math.round(site.x * 3 + site.z * 5));

  // Runway deck: plane's +Y (length) maps to −Z = runway forward at yaw 0.
  const deckGeo = new THREE.PlaneGeometry(site.width, site.length, 1, 1);
  deckGeo.rotateX(-Math.PI / 2);
  const deckMat = new THREE.MeshStandardMaterial({
    map: runwayTexture(site),
    roughness: 0.86,
    metalness: 0.04,
    color: 0xffffff
  });
  const deck = new THREE.Mesh(deckGeo, deckMat);
  deck.position.y = 0.2;
  deck.receiveShadow = true;
  deck.renderOrder = 1;
  g.add(deck);

  // Graded gravel shoulder skirt around the pavement.
  const skirtGeo = new THREE.PlaneGeometry(site.width + 22, site.length + 46, 1, 1);
  skirtGeo.rotateX(-Math.PI / 2);
  const skirt = new THREE.Mesh(
    skirtGeo,
    new THREE.MeshStandardMaterial({ color: 0x6f6a5c, roughness: 1, metalness: 0 })
  );
  skirt.position.y = 0.07;
  skirt.receiveShadow = true;
  g.add(skirt);

  // Low-profile end barriers (red/white blocks) so the strip reads from afar.
  const blockMat = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.6, metalness: 0.2 });
  const blockGeo = new THREE.BoxGeometry(site.width + 6, 1.1, 1.4);
  for (const sgn of [-1, 1]) {
    const b = new THREE.Mesh(blockGeo, blockMat);
    b.position.set(0, 0.55, sgn * (site.length / 2 + 3));
    g.add(b);
  }

  // Edge lights: every 44 m along both sides, plus threshold bars.
  const lights: [number, number, number][] = [];
  for (let s = -site.length / 2 + 10; s <= site.length / 2 - 10; s += 44) {
    lights.push([-site.width / 2 - 2.4, 0.9, -s]);
    lights.push([site.width / 2 + 2.4, 0.9, -s]);
  }
  for (let r = -site.width / 2; r <= site.width / 2 + 0.1; r += site.width / 8) {
    lights.push([r, 0.9, site.length / 2 + 1.4]);
    lights.push([r, 0.9, -(site.length / 2 + 1.4)]);
  }
  const lightGeo = new THREE.SphereGeometry(0.42, 8, 6);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xfff0c4, toneMapped: false });
  const edge = new THREE.InstancedMesh(lightGeo, lightMat, lights.length);
  const m = new THREE.Matrix4();
  lights.forEach((p, i) => {
    m.makeTranslation(p[0], p[1], p[2]);
    edge.setMatrixAt(i, m);
  });
  edge.instanceMatrix.needsUpdate = true;
  edge.frustumCulled = false;
  g.add(edge);

  // Green threshold lights at the approach end, red at the far end.
  const threshold = (z: number, color: number): void => {
    const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false });
    const bar = new THREE.InstancedMesh(lightGeo, mat, 11);
    for (let i = 0; i < 11; i++) {
      m.makeTranslation(-site.width / 2 + (i / 10) * site.width, 0.5, z);
      bar.setMatrixAt(i, m);
    }
    bar.instanceMatrix.needsUpdate = true;
    bar.frustumCulled = false;
    g.add(bar);
  };
  threshold(-(site.length / 2 + 2.6), 0x3dff8a);
  threshold(site.length / 2 + 2.6, 0xff4a4a);

  // PAPI: four lights left of the touchdown zone (two white, two red).
  const papi: [number, number][] = [
    [-site.width / 2 - 12, 0xff4a3a],
    [-site.width / 2 - 16, 0xff4a3a],
    [-site.width / 2 - 20, 0xfff6e0],
    [-site.width / 2 - 24, 0xfff6e0]
  ];
  for (const [px, col] of papi) {
    const p = new THREE.Mesh(lightGeo, new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
    p.position.set(px, 1.1, -site.length / 2 + 110);
    p.scale.setScalar(1.3);
    g.add(p);
  }

  /* ————————————————————— Apron court (all on the graded flat shelf) ————————————————————— */

  const apronX0 = hw + 36;
  const apronX1 = hw + APRON_DEPTH - 8;
  const apronMid = (apronX0 + apronX1) / 2;
  const apronW = apronX1 - apronX0;
  const apronZ = APRON_S1 - 6;

  // World-space collider registration for a building at local (lx, lz).
  const cY = Math.cos(site.yaw);
  const sY = Math.sin(site.yaw);
  const collider = (lx: number, ly: number, lz: number, hx: number, hy: number, hz: number): void => {
    const wx = site.x + lx * cY - lz * sY;
    const wz = site.z + lx * sY + lz * cY;
    const ex = Math.abs(hx * cY) + Math.abs(hz * sY);
    const ez = Math.abs(hx * sY) + Math.abs(hz * cY);
    AIRPORT_BOXES.push(wx - ex, site.elevation + ly - hy, wz - ez, wx + ex, site.elevation + ly + hy, wz + ez);
  };

  // Parallel taxiway + connectors from the runway edge to the apron.
  box(g, M.asphalt, 26, 0.18, (hb - 40) * 2, hw + 23, 0.2, 0);
  box(g, M.stripe, 0.55, 0.03, (hb - 70) * 2, hw + 23, 0.31, 0);
  for (const cz of [-225, 0, 225]) {
    box(g, M.asphalt, 22, 0.18, 26, hw + 4, 0.21, cz);
    box(g, M.stripe, 12, 0.03, 1.5, hw + 12, 0.32, cz - 16);
  }

  // Concrete apron slab + painted stand lead-in lines.
  const apron = box(g, M.concrete, apronW, 0.3, apronZ * 2, apronMid, 0.16, 0);
  apron.receiveShadow = true;
  for (const [sx, sz, len] of [
    [apronMid - 24, -48, 46],
    [apronMid - 24, 48, 46],
    [apronMid - 22, 150, 30],
    [hw + 64, -268, 22],
    [hw + 62, 282, 22]
  ] as const) {
    box(g, M.stripe, len, 0.03, 0.6, sx, 0.33, sz);
    box(g, M.stripe, 7, 0.03, 0.6, sx - len / 2 + 3.5, 0.33, sz);
  }

  // Helipads.
  for (const [px, pz] of [[hw + 64, -268], [hw + 62, 282]] as const) {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 0.08, 24), M.pad);
    pad.position.set(px, 0.33, pz);
    g.add(pad);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.28, 6, 28), M.stripe);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(px, 0.39, pz);
    g.add(ring);
  }

  /* ——— Terminal + jet bridges ——— */
  const tx = hw + 142;
  const term = box(g, M.wall, 30, 12, 152, tx, 6.2, 0);
  term.castShadow = true;
  box(g, M.glass, 30.8, 5.4, 144, tx, 6.8, 0);
  box(g, M.roof, 34, 1.2, 160, tx, 12.8, 0);
  box(g, M.roof, 8, 0.5, 60, tx - 19, 5.2, 0);
  for (const bz of [-48, 0, 48]) {
    box(g, M.metal, 24, 2.8, 4.4, tx - 26, 4.6, bz);
    cyl(g, M.metal, 0.45, 0.65, 4.6, tx - 32, 2.3, bz, 8);
  }
  // Rooftop sign bar.
  box(g, M.stripe, 2.2, 1.4, 34, tx - 15, 14.0, 0);
  collider(tx, 6, 0, 16, 6.6, 80);

  /* ——— Control tower ——— */
  const twx = hw + 150;
  const twz = -170;
  box(g, M.wall, 13, 9, 13, twx, 4.5, twz);
  cyl(g, M.metal, 3.0, 4.1, 36, twx, 27, twz, 14);
  cyl(g, M.roof, 8.6, 6.0, 1.6, twx, 45.6, twz, 14);
  cyl(g, M.glass, 7.6, 5.6, 5.2, twx, 49.0, twz, 14);
  cyl(g, M.roof, 8.9, 8.1, 1.2, twx, 52.2, twz, 14);
  cyl(g, M.metal, 0.22, 0.34, 12, twx, 58.6, twz, 6);
  const beacon = new THREE.Mesh(UNIT_SPHERE, M.beacon);
  beacon.scale.setScalar(0.75);
  beacon.position.set(twx, 65, twz);
  g.add(beacon);
  collider(twx, 26, twz, 8.2, 26, 8.2);

  /* ——— Radar ——— */
  const rdx = hw + 150;
  const rdz = -228;
  cyl(g, M.metal, 1.5, 2.4, 6, rdx, 3, rdz, 10);
  box(g, M.metal, 1.2, 3, 1.2, rdx, 7, rdz);
  const dish = cyl(g, M.tank, 5.4, 5.4, 0.8, rdx, 10.2, rdz, 18);
  dish.rotation.x = 1.05;
  box(g, M.door, 0.5, 0.5, 3.4, rdx, 11.6, rdz - 1.4);
  collider(rdx, 5, rdz, 4.5, 5, 4.5);

  /* ——— Hangars ——— */
  const hangar = (cx: number, cz: number, w: number, len: number, wallH: number, doorW: number): void => {
    const walls = box(g, M.metal, w, wallH, len, cx, wallH / 2, cz);
    walls.castShadow = true;
    const roof = new THREE.Mesh(archRoof(w / 2, len + 2, 0.5), M.roof);
    roof.position.set(cx, wallH, cz);
    roof.castShadow = true;
    g.add(roof);
    box(g, M.door, 0.6, wallH - 1.4, doorW, cx - w / 2 - 0.25, (wallH - 1.4) / 2, cz);
    box(g, M.stripe, 0.7, 0.9, doorW + 3, cx - w / 2 - 0.3, wallH - 0.7, cz);
  };
  hangar(hw + 121, 150, 46, 74, 7, 34);
  hangar(hw + 126, 255, 38, 56, 7, 26);
  collider(hw + 121, 9, 150, 23.5, 9.2, 38);
  collider(hw + 126, 8.6, 255, 19.5, 8.8, 29);

  /* ——— Fuel farm ——— */
  for (const fz of [-310, -288, -266]) {
    cyl(g, M.tank, 5.4, 5.4, 9, hw + 150, 4.5, fz, 18);
    cyl(g, M.roof, 5.5, 5.5, 0.7, hw + 150, 7.6, fz, 18);
    cyl(g, M.tank, 0.9, 5.5, 1.4, hw + 150, 9.7, fz, 18);
    collider(hw + 150, 4.5, fz, 5.6, 5.2, 5.6);
  }

  /* ——— Flood light masts ——— */
  for (const [mx, mz] of [[hw + 40, -318], [hw + 40, -108], [hw + 40, 108], [hw + 40, 318], [hw + 168, -138], [hw + 168, 205]] as const) {
    cyl(g, M.metal, 0.26, 0.42, 20, mx, 10, mz, 6);
    box(g, M.roof, 0.55, 0.95, 3.5, mx, 20.3, mz);
    box(g, M.lamp, 0.66, 0.5, 3.1, mx, 19.72, mz);
  }

  /* ——— Windsock ——— */
  {
    const wx = hw + 3.2;
    const wz = -(hb - 120);
    cyl(g, M.metal, 0.12, 0.2, 8, wx, 4, wz, 6);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.72, 3.4, 10, 1, true), M.orange);
    sock.rotation.z = -Math.PI / 2 - 0.18;
    sock.position.set(wx + 1.8, 7.55, wz);
    g.add(sock);
  }

  /* ——— Parked aircraft on the apron ——— */
  const liveries: [number, number][] = [
    [0xf2f4f7, 0x1f5fd0],
    [0xe9ecef, 0xc8202c],
    [0xf3efe6, 0x0f8a6c],
    [0xdde3ea, 0xe07b18],
    [0xe8eef5, 0x4b3bb8]
  ];
  const [bodyA, accentA] = liveries[index % liveries.length];
  const [bodyB, accentB] = liveries[(index + 2) % liveries.length];
  const jb = index % 2 === 0 ? 0x1d2a3a : 0x3a2a1d;

  // Aircraft rest on the apron slab (top at y ≈ 0.31).
  const airA = parkedAirliner(bodyA, accentA);
  airA.position.set(hw + 88, 0.31, -48);
  airA.rotation.y = -Math.PI / 2;
  g.add(airA);
  collider(hw + 88, 4.8, -48, 18.5, 4.8, 18.2);

  const airB = parkedAirliner(bodyB, accentB);
  airB.position.set(hw + 88, 0.31, 48);
  airB.rotation.y = -Math.PI / 2;
  g.add(airB);
  collider(hw + 88, 4.8, 48, 18.5, 4.8, 18.2);

  const biz = parkedBizjet(bodyA, jb);
  biz.position.set(hw + 84, 0.31, 150);
  biz.rotation.y = -Math.PI / 2;
  g.add(biz);
  collider(hw + 84, 2.8, 150, 9.5, 3.2, 8.2);

  const heliA = parkedHeli(0x3d4a3a, accentA);
  heliA.position.set(hw + 64, 0.3, -268);
  heliA.rotation.y = 0.6 + rnd() * 0.5;
  g.add(heliA);
  collider(hw + 64, 2.5, -268, 4.5, 2.6, 4.5);

  const heliB = parkedHeli(0x4a3f36, accentB);
  heliB.position.set(hw + 62, 0.3, 282);
  heliB.rotation.y = -0.4 - rnd() * 0.5;
  g.add(heliB);
  collider(hw + 62, 2.5, 282, 4.5, 2.6, 4.5);

  return g;
}

export function createLandingVisuals(): THREE.Group {
  const root = new THREE.Group();
  root.name = 'landing-areas';
  AIRPORT_BOXES.length = 0;
  LANDING_SITES.forEach((site, i) => root.add(buildStrip(site, i)));
  return root;
}
