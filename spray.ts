/**
 * Jet spray & wake over water.
 *
 * When the jet skims low over the sea, a rooster-tail of atomised spray kicks
 * up behind the nozzles and expanding foam rings mark the wake on the surface.
 * All meshes are pooled; nothing is allocated per frame.
 */
import * as THREE from 'three';
import { clamp, mulberry32 } from '../core/noise';

const PUFFS = 56;
const RINGS = 10;
const RING_LIFE = 2.6;
const DUST_PUFFS = 64;

interface Puff {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  size: number;
  active: boolean;
}

interface Ring {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  age: number;
  life: number;
  r0: number;
  r1: number;
  active: boolean;
}

export class WaterSpray {
  readonly group = new THREE.Group();
  private readonly puffs: Puff[] = [];
  private readonly rings: Ring[] = [];
  private puffIdx = 0;
  private ringIdx = 0;
  private spawnAcc = 0;
  private ringAcc = 0;
  private readonly rnd = mulberry32(0x5ea5ea);
  private readonly dust: Puff[] = [];
  private dustIdx = 0;
  private dustAcc = 0;
  private readonly dustRnd = mulberry32(0x5a4d00);

  constructor(scene: THREE.Scene) {
    this.group.name = 'water-spray';
    scene.add(this.group);

    const puffGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < PUFFS; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xf2f8fb, transparent: true, opacity: 0, depthWrite: false });
      const mesh = new THREE.Mesh(puffGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.puffs.push({ mesh, mat, vx: 0, vy: 0, vz: 0, age: 0, life: 1, size: 1, active: false });
    }

    const ringGeo = new THREE.RingGeometry(0.82, 1.0, 40);
    ringGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < RINGS; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xeaf6fb,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.rings.push({ mesh, mat, age: 0, life: RING_LIFE, r0: 3, r1: 26, active: false });
    }

    // Sand / dust puffs kicked up from desert ground (separate pool, warmer
    // colour, lighter gravity and a longer hang time than sea spray).
    const dustGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < DUST_PUFFS; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xdcc493, transparent: true, opacity: 0, depthWrite: false });
      const mesh = new THREE.Mesh(dustGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.dust.push({ mesh, mat, vx: 0, vy: 0, vz: 0, age: 0, life: 1, size: 1, active: false });
    }
  }

  get activeCount(): number {
    let n = 0;
    for (const p of this.puffs) if (p.active) n++;
    for (const p of this.dust) if (p.active) n++;
    return n;
  }

  /**
   * @param waterDepth  ground height at the jet (negative over the sea)
   * @param fx,fz       horizontal forward direction of the jet
   */
  update(dt: number, px: number, _py: number, pz: number, agl: number, speed: number, waterDepth: number, fx: number, fz: number, dustAmount = 0): void {
    // ——— Existing puffs ———
    for (const p of this.puffs) {
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      const k = p.age / p.life;
      // Air drag + gravity on the droplets.
      const drag = Math.exp(-dt * 1.6);
      p.vx *= drag;
      p.vz *= drag;
      p.vy -= 7.5 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.mesh.position.y < 0.15) p.mesh.position.y = 0.15;
      const s = p.size * (0.5 + k * 2.1);
      p.mesh.scale.set(s, s * 0.72, s);
      p.mat.opacity = (1 - k) * (1 - k) * 0.5;
    }

    // ——— Wake rings ———
    for (const r of this.rings) {
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.life) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const k = r.age / r.life;
      const rad = r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - k, 2.2));
      r.mesh.scale.set(rad, 1, rad);
      r.mat.opacity = Math.pow(1 - k, 1.5) * 0.55;
    }

    // ——— Existing dust puffs ———
    for (const p of this.dust) {
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      const k = p.age / p.life;
      const drag = Math.exp(-dt * 1.9);
      p.vx *= drag;
      p.vz *= drag;
      p.vy -= 2.2 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.mesh.position.y < 0.2) p.mesh.position.y = 0.2;
      const s = p.size * (0.55 + k * 2.6);
      p.mesh.scale.set(s, s * 0.66, s);
      // Dust blooms fast, hangs, then thins out.
      p.mat.opacity = Math.min(1, k * 6) * Math.pow(1 - k, 1.35) * 0.4;
    }

    // ——— Spawning while skimming water ———
    const wet = waterDepth < -1.2;
    const mask = wet ? clamp((46 - agl) / 26, 0, 1) * clamp((speed - 70) / 70, 0, 1) : 0;

    // ——— Spawning while skimming dry sand / desert floor ———
    const dMask =
      waterDepth > 0.2 ? dustAmount * clamp((62 - agl) / 30, 0, 1) * clamp((speed - 76) / 70, 0, 1) : 0;
    if (dMask > 0.002) {
      const dRate = 10 + dMask * 95;
      this.dustAcc += dt * dRate;
      while (this.dustAcc >= 1) {
        this.dustAcc -= 1;
        const p = this.dust[this.dustIdx];
        this.dustIdx = (this.dustIdx + 1) % DUST_PUFFS;
        const r = this.dustRnd;
        const side = (r() - 0.5) * 9;
        // The plume is dragged behind the jet and billows up from the ground.
        const lead = 6 + r() * 10;
        p.mesh.position.set(px - fx * lead + side * fz, Math.max(waterDepth, 0) + 0.8 + r() * 1.6, pz - fz * lead - side * fx);
        const kick = speed * (0.1 + r() * 0.16) * (0.55 + dMask * 0.65);
        p.vx = fx * kick + (r() - 0.5) * 13 + side * 1.1 * fz;
        p.vz = fz * kick + (r() - 0.5) * 13 - side * 1.1 * fx;
        p.vy = 1.5 + r() * 7 * (0.45 + dMask * 0.75);
        p.size = 1.7 + r() * 2.6 + dMask * 1.8;
        p.life = 1.0 + r() * 1.5;
        p.age = 0;
        p.active = true;
        p.mesh.visible = true;
        p.mesh.scale.set(p.size, p.size * 0.66, p.size);
        // Vary the tint between pale chalky dust and warmer ochre sand.
        const tint = 0.86 + r() * 0.2;
        p.mat.color.setRGB(0.86 * tint, 0.75 * tint, 0.55 * tint);
      }
    } else {
      this.dustAcc = 0;
    }

    if (mask <= 0.001) {
      this.spawnAcc = 0;
      this.ringAcc = 0;
      return;
    }

    const rate = 22 + mask * 120; // puffs per second
    this.spawnAcc += dt * rate;
    while (this.spawnAcc >= 1) {
      this.spawnAcc -= 1;
      const p = this.puffs[this.puffIdx];
      this.puffIdx = (this.puffIdx + 1) % PUFFS;
      const r = this.rnd;
      const side = (r() - 0.5) * 7;
      // Start just behind the jet and a little to either side, at the surface.
      p.mesh.position.set(px - fx * 4 + side * fz, 0.6 + r() * 1.2, pz - fz * 4 - side * fx);
      const kick = speed * (0.16 + r() * 0.2) * (0.6 + mask * 0.6);
      p.vx = fx * kick + (r() - 0.5) * 16 + side * 0.9 * fz;
      p.vz = fz * kick + (r() - 0.5) * 16 - side * 0.9 * fx;
      p.vy = 6 + r() * 16 * (0.5 + mask * 0.7);
      p.size = 0.9 + r() * 1.9 + mask * 1.4;
      p.life = 0.7 + r() * 1.1;
      p.age = 0;
      p.active = true;
      p.mesh.visible = true;
    }

    // Wake foam rings laid down periodically (bigger and faster at speed).
    this.ringAcc += dt;
    const ringEvery = 0.16 - mask * 0.07;
    while (this.ringAcc >= ringEvery) {
      this.ringAcc -= ringEvery;
      const rg = this.rings[this.ringIdx];
      this.ringIdx = (this.ringIdx + 1) % RINGS;
      rg.mesh.position.set(px - fx * 10, 0.22, pz - fz * 10);
      rg.r0 = 3 + speed * 0.012;
      rg.r1 = 24 + speed * 0.05 + mask * 18;
      rg.age = 0;
      rg.life = RING_LIFE * (0.7 + this.rnd() * 0.5);
      rg.active = true;
      rg.mesh.visible = true;
      rg.mesh.scale.set(rg.r0, 1, rg.r0);
      rg.mat.opacity = 0.55;
    }
  }
}
