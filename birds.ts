/**
 * Birdlife for Machline: small flocks of gulls, macaws, eagles and ravens that
 * wheel and soar around the aircraft in whatever biome it is flying over.
 *
 * Birds are real 3D instanced meshes (body + forked tail + swept wings, vertex
 * coloured per species). Wing flapping is done on the GPU: a tiny patch to the
 * Lambert vertex shader rotates each wing about the body axis from a per-bird
 * `aFlap` attribute (phase, rate, amplitude), so all birds of a species draw in
 * one call and the CPU only moves flock centres and formation offsets.
 */
import * as THREE from 'three';
import { Biome } from './field';

const TAU = Math.PI * 2;
const RAVEN = 3;
const SPECIES_COUNT = 4;
const FLOCKS = 7;
const FLOCK_SIZE = 8;
const BIRD_COUNT = FLOCKS * FLOCK_SIZE;
/** How many flocks may be of each species at once (sums to 9 > FLOCKS). */
const FLOCK_CAP = [3, 2, 1, 3];
/** Instanced slots per species (FLOCK_CAP × FLOCK_SIZE). */
const SPECIES_CAP = [24, 16, 8, 24];
const REANCHOR_DIST = 1250;

interface Palette {
  body: number;
  belly: number;
  wing: number;
  tip: number;
  beak: number;
  tail: number;
}

interface BirdSpecies {
  name: string;
  /** Wing span in metres. */
  span: number;
  /** Cruise speed m/s. */
  speed: number;
  /** Wing-beat rate rad/s and amplitude (radians at the tip). */
  flapRate: number;
  flapAmp: number;
  /** Height band above ground for the flock centre (m). */
  altMin: number;
  altMax: number;
  /** Formation spread multiplier. */
  spread: number;
  palette: Palette;
}

const SPECIES: BirdSpecies[] = [
  {
    name: 'gull',
    span: 1.35,
    speed: 12,
    flapRate: 6.2,
    flapAmp: 0.34,
    altMin: 10,
    altMax: 70,
    spread: 1.0,
    palette: { body: 0xf2f5f8, belly: 0xffffff, wing: 0xb9c4d0, tip: 0x23272e, beak: 0xf0b02e, tail: 0xe6ebf0 }
  },
  {
    name: 'macaw',
    span: 0.95,
    speed: 11.5,
    flapRate: 13.5,
    flapAmp: 0.72,
    altMin: 8,
    altMax: 48,
    spread: 0.7,
    palette: { body: 0xe23328, belly: 0xf25a3c, wing: 0x2563d8, tip: 0xf4c430, beak: 0x16161a, tail: 0x1f4fc4 }
  },
  {
    name: 'eagle',
    span: 2.3,
    speed: 14.5,
    flapRate: 4.2,
    flapAmp: 0.2,
    altMin: 40,
    altMax: 190,
    spread: 1.35,
    palette: { body: 0x5b4026, belly: 0x7d5c37, wing: 0x49321e, tip: 0x281b10, beak: 0xf0b93a, tail: 0x6a4c2e }
  },
  {
    name: 'raven',
    span: 1.15,
    speed: 13.5,
    flapRate: 7.6,
    flapAmp: 0.44,
    altMin: 18,
    altMax: 130,
    spread: 0.95,
    palette: { body: 0x17171e, belly: 0x22222d, wing: 0x101016, tip: 0x2a2a40, beak: 0x0a0a0c, tail: 0x14141b }
  }
];

/** Shared shader clock. */
const birdTime = { value: 0 };

/**
 * One bird: an elongated octahedral body, a forked tail and two swept wings
 * (root → mid → tip) painted by vertex colour. Forward is -Z, up is +Y.
 */
function buildBirdGeometry(p: Palette): THREE.BufferGeometry {
  const pos: number[] = [];
  const col: number[] = [];
  const cBody = new THREE.Color(p.body);
  const cBelly = new THREE.Color(p.belly);
  const cWing = new THREE.Color(p.wing);
  const cTip = new THREE.Color(p.tip);
  const cBeak = new THREE.Color(p.beak);
  const cTail = new THREE.Color(p.tail);
  const tri = (a: number[], ca: THREE.Color, b: number[], cb: THREE.Color, c: number[], cc: THREE.Color): void => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
  };

  // Body.
  const nose = [0, 0, -0.64];
  const tailP = [0, 0.028, 0.5];
  const top = [0, 0.125, -0.02];
  const bot = [0, -0.105, 0];
  const rgt = [0.09, 0.012, 0.02];
  const lft = [-0.09, 0.012, 0.02];
  tri(nose, cBeak, top, cBody, rgt, cBody);
  tri(nose, cBeak, rgt, cBody, bot, cBelly);
  tri(nose, cBeak, bot, cBelly, lft, cBody);
  tri(nose, cBeak, lft, cBody, top, cBody);
  tri(tailP, cTail, rgt, cBody, top, cBody);
  tri(tailP, cTail, bot, cBelly, rgt, cBody);
  tri(tailP, cTail, lft, cBody, bot, cBelly);
  tri(tailP, cTail, top, cBody, lft, cBody);

  // Forked tail fan.
  const tailRoot = [0, 0.03, 0.44];
  const notch = [0, 0.03, 0.78];
  const tailL = [-0.2, 0.035, 0.93];
  const tailR = [0.2, 0.035, 0.93];
  tri(tailRoot, cTail, tailL, cTip, notch, cTail);
  tri(tailRoot, cTail, notch, cTail, tailR, cTip);

  // Wings: inner panel (shoulder → mid) and outer panel (mid → tip), slightly swept.
  for (const sd of [1, -1]) {
    const R0 = [sd * 0.05, 0.022, -0.25];
    const R1 = [sd * 0.045, 0.0, 0.24];
    const M0 = [sd * 0.58, 0.045, -0.21];
    const M1 = [sd * 0.53, 0.0, 0.2];
    const T0 = [sd * 1.07, 0.02, 0.03];
    const T1 = [sd * 0.85, 0.0, 0.27];
    tri(R0, cBody, M0, cWing, M1, cWing);
    tri(R0, cBody, M1, cWing, R1, cBody);
    tri(M0, cWing, T0, cTip, T1, cTip);
    tri(M0, cWing, T1, cTip, M1, cWing);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Vertex-coloured Lambert material with a GPU wing-beat driven by `aFlap`. */
function makeBirdMaterial(): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x0c0c0c });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBirdTime = birdTime;
    shader.vertexShader =
      'uniform float uBirdTime;\nattribute vec3 aFlap;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float birdWing = smoothstep(0.05, 0.34, abs(transformed.x));
        float birdAng = sin(uBirdTime * aFlap.y + aFlap.x) * aFlap.z * birdWing;
        float birdX = abs(transformed.x);
        transformed.x *= cos(birdAng);
        transformed.y += birdX * sin(birdAng);`
      );
  };
  mat.customProgramCacheKey = () => 'machline-bird-flap';
  return mat;
}

interface FlockState {
  /** -1 until the first anchor. */
  species: number;
  cx: number;
  cy: number;
  cz: number;
  heading: number;
  speed: number;
  /** Circling rate and the phase of its slow wobble. */
  turnBase: number;
  turnPhase: number;
  turnWobble: number;
  baseAlt: number;
  spread: number;
  seed: number;
  t: number;
}

interface BirdState {
  flock: number;
  /** Formation offset in the flock frame: x right, y up, z back (metres). */
  ox: number;
  oy: number;
  oz: number;
  bobPhase: number;
  bobRate: number;
  bobAmp: number;
  size: number;
  species: number;
  slot: number;
  px: number;
  py: number;
  pz: number;
  fresh: boolean;
}

export class BirdFlock {
  readonly group = new THREE.Group();
  private readonly heightAt: (x: number, z: number) => number;
  private readonly meshes: THREE.InstancedMesh[] = [];
  private readonly flaps: THREE.InstancedBufferAttribute[] = [];
  /** slotOwner[s][slot] = bird index, or -1 when the slot is free. */
  private readonly slotOwner: number[][] = [];
  private readonly usedFlocks: number[] = [0, 0, 0, 0];
  private readonly flocks: FlockState[] = [];
  private readonly birds: BirdState[] = [];
  private rngState = 0x51ed270b;

  constructor(heightAt: (x: number, z: number) => number) {
    this.heightAt = heightAt;
    this.group.name = 'birds';
    const mat = makeBirdMaterial();
    for (let s = 0; s < SPECIES_COUNT; s++) {
      const geo = buildBirdGeometry(SPECIES[s].palette);
      const flap = new Float32Array(SPECIES_CAP[s] * 3);
      const attr = new THREE.InstancedBufferAttribute(flap, 3);
      attr.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('aFlap', attr);
      this.flaps.push(attr);
      const mesh = new THREE.InstancedMesh(geo, mat, SPECIES_CAP[s]);
      mesh.name = `birds-${SPECIES[s].name}`;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.matrixAutoUpdate = false;
      this.meshes.push(mesh);
      this.group.add(mesh);
      this.slotOwner.push(new Array<number>(SPECIES_CAP[s]).fill(-1));
    }

    for (let f = 0; f < FLOCKS; f++) {
      this.flocks.push({
        species: -1,
        cx: 0,
        cy: 0,
        cz: 0,
        heading: this.rand() * TAU,
        speed: 12,
        turnBase: 0.1 + this.rand() * 0.08,
        turnPhase: this.rand() * TAU,
        turnWobble: 0.3 + this.rand() * 0.25,
        baseAlt: 40,
        spread: 1,
        seed: this.rand() * 10,
        t: this.rand() * 20
      });
      // V formation: pairs of birds step out to either side and fall back.
      for (let j = 0; j < FLOCK_SIZE; j++) {
        const row = Math.floor(j / 2) + 1;
        const side = j % 2 === 0 ? -1 : 1;
        const ox = j === 0 ? 0 : side * (1.1 + row * 1.45 + (this.rand() - 0.5) * 0.9);
        const oz = j === 0 ? 0 : row * 1.9 + (this.rand() - 0.5) * 0.8;
        const oy = (this.rand() - 0.5) * 1.8;
        this.birds.push({
          flock: f,
          ox,
          oy,
          oz,
          bobPhase: this.rand() * TAU,
          bobRate: 0.6 + this.rand() * 0.5,
          bobAmp: 0.25 + this.rand() * 0.45,
          size: 0.86 + this.rand() * 0.3,
          species: -1,
          slot: -1,
          px: 0,
          py: 0,
          pz: 0,
          fresh: true
        });
      }
    }
  }

  get birdCount(): number {
    return BIRD_COUNT;
  }

  /** Number of live flocks per species (for diagnostics / checks). */
  get speciesSummary(): string {
    const counts = [0, 0, 0, 0];
    for (const f of this.flocks) if (f.species >= 0) counts[f.species]++;
    return SPECIES.map((s, i) => `${s.name}×${counts[i]}`).join(' ');
  }

  private rand(): number {
    // xorshift32 → [0, 1)
    let s = this.rngState;
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    this.rngState = s >>> 0;
    return this.rngState / 4294967296;
  }

  /** Move a flock to a fresh patch of sky near the camera and pick its species from the biome mix. */
  private anchor(f: number, camX: number, camY: number, camZ: number, weights: Float32Array): void {
    const fl = this.flocks[f];
    // Release the flock's old slots.
    if (fl.species >= 0) {
      for (let j = 0; j < FLOCK_SIZE; j++) {
        const b = this.birds[f * FLOCK_SIZE + j];
        if (b.slot >= 0) this.slotOwner[b.species][b.slot] = -1;
        b.slot = -1;
        b.species = -1;
      }
      this.usedFlocks[fl.species]--;
      fl.species = -1;
    }
    // Species weights from the biome mix under the aircraft, respecting flock quotas.
    const wCoast = weights[Biome.Coast] ?? 0;
    const wJungle = weights[Biome.Jungle] ?? 0;
    const wAlpine = weights[Biome.Alpine] ?? 0;
    const wCold = (weights[Biome.Glacier] ?? 0) + (weights[Biome.Arctic] ?? 0);
    const wDry = (weights[Biome.Canyon] ?? 0) + (weights[Biome.Volcanic] ?? 0);
    const wCity = weights[Biome.City] ?? 0;
    const wDunes = weights[Biome.Dunes] ?? 0;
    const want = [
      0.08 + wCoast * 1.0 + wCold * 0.3,
      0.02 + wJungle * 1.3,
      0.05 + wAlpine * 0.9 + wDry * 0.2 + wCold * 0.1,
      0.1 + wAlpine * 0.35 + wCity * 0.4 + wDry * 0.45 + wDunes * 0.25 + wCold * 0.25
    ];
    let total = 0;
    for (let s = 0; s < SPECIES_COUNT; s++) {
      if (this.usedFlocks[s] >= FLOCK_CAP[s]) want[s] = 0;
      total += want[s];
    }
    let pick = RAVEN;
    let roll = this.rand() * total;
    for (let s = 0; s < SPECIES_COUNT; s++) {
      if (want[s] <= 0) continue;
      pick = s;
      if (roll < want[s]) break;
      roll -= want[s];
    }
    if (this.usedFlocks[pick] >= FLOCK_CAP[pick]) {
      // Safety net: any species with room.
      for (let s = 0; s < SPECIES_COUNT; s++) if (this.usedFlocks[s] < FLOCK_CAP[s]) { pick = s; break; }
    }
    fl.species = pick;
    this.usedFlocks[pick]++;
    const sp = SPECIES[pick];
    // Allocate slots in the species mesh.
    let cursor = 0;
    for (let j = 0; j < FLOCK_SIZE; j++) {
      const b = this.birds[f * FLOCK_SIZE + j];
      let slot = -1;
      while (cursor < SPECIES_CAP[pick]) {
        const c = cursor++;
        if (this.slotOwner[pick][c] < 0) {
          slot = c;
          break;
        }
      }
      if (slot < 0) slot = 0; // unreachable: FLOCK_CAP × FLOCK_SIZE === SPECIES_CAP
      this.slotOwner[pick][slot] = f * FLOCK_SIZE + j;
      b.species = pick;
      b.slot = slot;
      b.fresh = true;
      b.size = 0.86 + this.rand() * 0.3;
      // Per-bird wing beat: a little phase and rate jitter so the flock is not robotic.
      const a = this.flaps[pick];
      a.setXYZ(slot, this.rand() * TAU, sp.flapRate * (0.88 + this.rand() * 0.24), sp.flapAmp * (0.82 + this.rand() * 0.36));
    }
    this.flaps[pick].needsUpdate = true;

    // Place the flock 450–900 m from the camera, at a height the species likes.
    const ang = this.rand() * TAU;
    const dist = 460 + this.rand() * 440;
    fl.cx = camX + Math.sin(ang) * dist;
    fl.cz = camZ + Math.cos(ang) * dist;
    fl.baseAlt = sp.altMin + this.rand() * (sp.altMax - sp.altMin);
    // If the aircraft is high up, lift the band so birds are not specks far below.
    const ground = this.heightAt(fl.cx, fl.cz);
    const camAgl = camY - this.heightAt(camX, camZ);
    if (camAgl > 60) fl.baseAlt = Math.max(fl.baseAlt, Math.min(camAgl * 0.55, 420) * (0.6 + this.rand() * 0.6));
    fl.cy = Math.max(ground, 0) + fl.baseAlt;
    fl.heading = ang + Math.PI + (this.rand() - 0.5) * 1.6;
    fl.speed = sp.speed * (0.9 + this.rand() * 0.22);
    fl.spread = sp.spread * (0.9 + this.rand() * 0.35);
    fl.t = 0;
  }

  /** Advance every flock and bird. Call once per frame with the camera position and biome weights. */
  update(dt: number, camX: number, camY: number, camZ: number, weights: Float32Array): void {
    birdTime.value += dt;
    const step = Math.min(dt, 0.05);
    for (let f = 0; f < FLOCKS; f++) {
      const fl = this.flocks[f];
      const dx0 = fl.cx - camX;
      const dz0 = fl.cz - camZ;
      if (fl.species < 0 || dx0 * dx0 + dz0 * dz0 > REANCHOR_DIST * REANCHOR_DIST) {
        this.anchor(f, camX, camY, camZ, weights);
      }
      fl.t += step;
      // Lazy meandering thermal circle.
      const turn = fl.turnBase + Math.sin(fl.t * 0.21 + fl.turnPhase) * fl.turnWobble * 0.45;
      fl.heading += turn * step;
      const fx = Math.sin(fl.heading);
      const fz = -Math.cos(fl.heading);
      fl.cx += fx * fl.speed * step;
      fl.cz += fz * fl.speed * step;
      const ground = Math.max(this.heightAt(fl.cx, fl.cz), 0);
      const alt = fl.baseAlt * (1 + 0.16 * Math.sin(fl.t * 0.19 + fl.seed));
      fl.cy += (ground + alt - fl.cy) * Math.min(1, step * 0.8);

      // Formation basis: right = (cos h, 0, sin h), back = (-sin h, 0, cos h).
      const rx = Math.cos(fl.heading);
      const rz = Math.sin(fl.heading);
      const bx = -fx;
      const bz = -fz;
      const bank = Math.max(-0.55, Math.min(0.55, -turn * 1.6));
      for (let j = 0; j < FLOCK_SIZE; j++) {
        const b = this.birds[f * FLOCK_SIZE + j];
        const br = 1 + 0.1 * Math.sin(fl.t * 0.37 + b.bobPhase);
        const lx = b.ox * fl.spread * br;
        const lz = b.oz * fl.spread * br;
        const x = fl.cx + rx * lx + bx * lz;
        const z = fl.cz + rz * lx + bz * lz;
        const y = fl.cy + b.oy + Math.sin(fl.t * b.bobRate + b.bobPhase) * b.bobAmp;
        // Velocity from the previous position (flock teleports reset it).
        let vx = fx;
        let vy = 0;
        let vz = fz;
        if (!b.fresh && step > 1e-4) {
          const ddx = x - b.px;
          const ddy = y - b.py;
          const ddz = z - b.pz;
          const l = Math.hypot(ddx, ddy, ddz);
          if (l > 1e-4 && l < 20) {
            vx = ddx / l;
            vy = ddy / l;
            vz = ddz / l;
          }
        }
        b.px = x;
        b.py = y;
        b.pz = z;
        b.fresh = false;
        _eye.set(x, y, z);
        _target.set(x + vx, y + vy, z + vz);
        _m.lookAt(_eye, _target, _up);
        _q.setFromRotationMatrix(_m);
        _q.multiply(_roll.setFromAxisAngle(_zAxis, bank + Math.sin(fl.t * 0.8 + b.bobPhase) * 0.08));
        _v.set(x, y, z);
        _sc.setScalar(b.size * SPECIES[b.species].span * 0.5);
        _m.compose(_v, _q, _sc);
        this.meshes[b.species].setMatrixAt(b.slot, _m);
      }
    }

    // Hide unused slots (zero scale) and upload.
    for (let s = 0; s < SPECIES_COUNT; s++) {
      const mesh = this.meshes[s];
      const owner = this.slotOwner[s];
      for (let i = 0; i < SPECIES_CAP[s]; i++) {
        if (owner[i] < 0) mesh.setMatrixAt(i, _zero);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  }

  /** Rough distance from a point to the nearest flock (for ambient bird calls). */
  nearestDistance(x: number, y: number, z: number): number {
    let best = Infinity;
    for (const fl of this.flocks) {
      if (fl.species < 0) continue;
      const d = Math.hypot(fl.cx - x, fl.cy - y, fl.cz - z);
      if (d < best) best = d;
    }
    return best;
  }
}

const _eye = new THREE.Vector3();
const _target = new THREE.Vector3();
const _v = new THREE.Vector3();
const _sc = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _roll = new THREE.Quaternion();
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);
