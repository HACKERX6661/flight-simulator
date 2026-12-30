/**
 * Cinematic explosion effects: a pool of self-contained bursts, each with
 * expanding fireballs (additive), rolling smoke, ballistically flying glowing
 * debris, a ground shock ring and a short-lived point light. No textures, no
 * custom shaders — pooled meshes driven in real (cinematic) time.
 */
import * as THREE from 'three';
import { clamp, mulberry32, smoothstep } from '../core/noise';

const MAX_BURSTS = 3;
const FIRE_N = 16;
const SMOKE_N = 14;
const SPARK_N = 36;
const LIFE = 4.4;

interface Particle {
  dir: THREE.Vector3;
  speed: number;
  size: number;
  lift: number;
  spin: number;
  delay: number;
}

export class ExplosionFx {
  readonly group = new THREE.Group();
  private readonly bursts: Burst[] = [];
  private next = 0;

  constructor(scene: THREE.Scene) {
    this.group.name = 'explosions';
    scene.add(this.group);
    for (let i = 0; i < MAX_BURSTS; i++) this.bursts.push(new Burst(this.group));
  }

  get activeCount(): number {
    let n = 0;
    for (const b of this.bursts) if (b.active) n++;
    return n;
  }

  /** Fire a burst at world position `pos`. Scale 1 ≈ fighter jet; 0.55 ≈ bomb / enemy. */
  trigger(pos: THREE.Vector3, scale = 1, seed = 0x51f15e): void {
    // Prefer an idle slot; otherwise recycle the oldest-ish slot in rotation.
    let slot = this.bursts.find((b) => !b.active);
    if (!slot) {
      slot = this.bursts[this.next % MAX_BURSTS];
      this.next++;
    }
    slot.start(pos, scale, (seed ^ (this.next * 2654435761)) >>> 0);
  }

  update(dt: number): void {
    for (const b of this.bursts) if (b.active) b.update(dt);
  }
}

class Burst {
  active = false;
  private age = 0;
  private center = new THREE.Vector3();
  private scale = 1;
  private readonly fires: THREE.Mesh[] = [];
  private readonly fireMats: THREE.MeshBasicMaterial[] = [];
  private readonly smokes: THREE.Mesh[] = [];
  private readonly smokeMats: THREE.MeshStandardMaterial[] = [];
  private readonly sparks: THREE.Mesh[] = [];
  private readonly sparkMats: THREE.MeshBasicMaterial[] = [];
  private readonly fireP: Particle[] = [];
  private readonly smokeP: Particle[] = [];
  private readonly sparkP: Particle[] = [];
  private readonly ringMat: THREE.MeshBasicMaterial;
  private readonly ring: THREE.Mesh;
  private readonly light: THREE.PointLight;
  private readonly sparkPos: THREE.Vector3[] = [];
  private readonly sparkVel: THREE.Vector3[] = [];

  constructor(parent: THREE.Group) {
    const g = new THREE.Group();
    g.visible = false;
    parent.add(g);
    this.group = g;

    const fireGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < FIRE_N; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffb347,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const m = new THREE.Mesh(fireGeo, mat);
      m.visible = false;
      m.frustumCulled = false;
      g.add(m);
      this.fires.push(m);
      this.fireMats.push(mat);
      this.fireP.push({ dir: new THREE.Vector3(), speed: 0, size: 1, lift: 0, spin: 0, delay: 0 });
    }

    const smokeGeo = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < SMOKE_N; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x22252b,
        roughness: 1,
        metalness: 0,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const m = new THREE.Mesh(smokeGeo, mat);
      m.visible = false;
      m.frustumCulled = false;
      g.add(m);
      this.smokes.push(m);
      this.smokeMats.push(mat);
      this.smokeP.push({ dir: new THREE.Vector3(), speed: 0, size: 1, lift: 0, spin: 0, delay: 0 });
    }

    const sparkGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < SPARK_N; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffc070,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const m = new THREE.Mesh(sparkGeo, mat);
      m.visible = false;
      m.frustumCulled = false;
      g.add(m);
      this.sparks.push(m);
      this.sparkMats.push(mat);
      this.sparkP.push({ dir: new THREE.Vector3(), speed: 0, size: 0.3, lift: 0, spin: 0, delay: 0 });
      this.sparkPos.push(new THREE.Vector3());
      this.sparkVel.push(new THREE.Vector3());
    }

    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe2b8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 6, 56), this.ringMat);
    this.ring.rotation.x = Math.PI / 2;
    this.ring.visible = false;
    this.ring.frustumCulled = false;
    g.add(this.ring);

    this.light = new THREE.PointLight(0xff8a3a, 0, 950, 2);
    g.add(this.light);
  }

  private readonly group: THREE.Group;

  private seedParticle(p: Particle, rnd: () => number, mode: 'fire' | 'smoke' | 'spark'): void {
    // Random direction biased upward for the fireball, wider for debris.
    const a = rnd() * Math.PI * 2;
    const up = mode === 'spark' ? rnd() * 1.4 - 0.3 : rnd() * 0.9 - 0.1;
    const rad = Math.sqrt(Math.max(0, 1 - Math.min(1, up * up)));
    p.dir.set(Math.cos(a) * rad, up, Math.sin(a) * rad).normalize();
    if (mode === 'fire') {
      p.speed = 9 + rnd() * 17;
      p.size = 4 + rnd() * 6.5;
      p.lift = 3 + rnd() * 5;
      p.delay = rnd() * 0.09;
    } else if (mode === 'smoke') {
      p.speed = 5 + rnd() * 11;
      p.size = 5 + rnd() * 7;
      p.lift = 6 + rnd() * 8;
      p.delay = 0.05 + rnd() * 0.3;
    } else {
      p.speed = 30 + rnd() * 75;
      p.size = 0.16 + rnd() * 0.42;
      p.lift = 0;
      p.delay = 0;
    }
    p.spin = (rnd() - 0.5) * 14;
  }

  start(pos: THREE.Vector3, scale: number, seed: number): void {
    this.active = true;
    this.age = 0;
    this.center.copy(pos);
    this.scale = scale;
    this.group.position.copy(pos);
    this.group.visible = true;
    const rnd = mulberry32(seed || 1);
    for (const p of this.fireP) this.seedParticle(p, rnd, 'fire');
    for (const p of this.smokeP) this.seedParticle(p, rnd, 'smoke');
    for (const p of this.sparkP) this.seedParticle(p, rnd, 'spark');
    for (let i = 0; i < SPARK_N; i++) {
      this.sparkPos[i].set(0, 0, 0);
      this.sparkVel[i].copy(this.sparkP[i].dir).multiplyScalar(this.sparkP[i].speed * scale);
    }
    this.light.intensity = 0;
    this.ring.visible = false;
  }

  update(dt: number): void {
    this.age += dt;
    if (this.age >= LIFE) {
      this.active = false;
      this.group.visible = false;
      return;
    }
    const t = this.age;
    const sc = this.scale;

    // ——— Fireballs ———
    for (let i = 0; i < FIRE_N; i++) {
      const p = this.fireP[i];
      const m = this.fires[i];
      const mat = this.fireMats[i];
      const a = t - p.delay;
      if (a <= 0) {
        m.visible = false;
        continue;
      }
      const k = a / 1.55;
      if (k >= 1) {
        m.visible = false;
        continue;
      }
      m.visible = true;
      // Fast expansion that decelerates, with buoyant lift.
      const travel = p.speed * (1 - Math.exp(-a * 2.4)) / 2.4;
      m.position.set(p.dir.x * travel * sc, p.dir.y * travel * sc * 0.72 + p.lift * a * sc * 0.5, p.dir.z * travel * sc);
      const grow = 1 - Math.pow(1 - Math.min(1, a * 2.6), 2.2);
      const s = p.size * sc * (0.25 + grow * (1 - k * 0.35));
      m.scale.setScalar(s);
      m.rotation.set(p.spin * a, p.spin * 0.7 * a, p.spin * 0.35 * a);
      // White-hot core → orange → deep red.
      const heat = 1 - k;
      mat.color.setRGB(1.0, 0.28 + heat * 0.72, 0.05 + heat * heat * 0.62);
      mat.opacity = Math.pow(1 - k, 1.35) * (0.75 + 0.25 * heat);
    }

    // ——— Smoke ———
    for (let i = 0; i < SMOKE_N; i++) {
      const p = this.smokeP[i];
      const m = this.smokes[i];
      const mat = this.smokeMats[i];
      const a = t - p.delay;
      const k = a / 3.8;
      if (a <= 0 || k >= 1) {
        m.visible = false;
        continue;
      }
      m.visible = true;
      const travel = p.speed * (1 - Math.exp(-a * 1.4)) / 1.4;
      m.position.set(p.dir.x * travel * sc * 0.8, p.dir.y * travel * sc * 0.6 + p.lift * a * 0.45, p.dir.z * travel * sc * 0.8);
      const grow = 1 - Math.pow(1 - Math.min(1, a * 1.3), 2);
      m.scale.setScalar(p.size * sc * (0.35 + grow * 1.5));
      m.rotation.set(p.spin * 0.2 * a, p.spin * 0.15 * a, 0);
      const fadeIn = smoothstep(0, 0.12, a);
      mat.opacity = fadeIn * Math.pow(1 - k, 1.25) * 0.6;
      const shade = 0.55 + 0.45 * (1 - k);
      mat.color.setRGB(0.13 * shade, 0.14 * shade, 0.16 * shade);
    }

    // ——— Sparks / debris ———
    for (let i = 0; i < SPARK_N; i++) {
      const p = this.sparkP[i];
      const m = this.sparks[i];
      const mat = this.sparkMats[i];
      const pos = this.sparkPos[i];
      const vel = this.sparkVel[i];
      const k = t / 2.0;
      if (k >= 1) {
        m.visible = false;
        continue;
      }
      m.visible = true;
      // Light drag + gravity; sparks die as they hit the sea/ground plane.
      const drag = Math.exp(-t * 0.55);
      const dtStep = 1 / 60;
      if (pos.y > -this.center.y + 0.3) {
        vel.y -= 26 * dtStep * sc;
        vel.multiplyScalar(drag > 0.02 ? 1 - 0.6 * dtStep : 1);
        const steps = Math.max(1, Math.min(4, dt / dtStep));
        pos.addScaledVector(vel, dt / steps * steps);
      }
      m.position.copy(pos);
      const speed = vel.length();
      // Stretch each spark along its velocity so it reads as a glowing streak.
      const len = clamp(speed * 0.035, 0.3, 4.5) * sc;
      m.scale.set(p.size * sc, p.size * sc, len);
      if (speed > 0.01) {
        m.lookAt(this.center.x + pos.x + vel.x, this.center.y + pos.y + vel.y, this.center.z + pos.z + vel.z);
        m.position.addScaledVector(vel, 0.02);
      }
      mat.opacity = Math.pow(1 - k, 0.8);
      mat.color.setRGB(1.0, 0.55 + 0.35 * (1 - k), 0.22 + 0.3 * (1 - k));
    }

    // ——— Shock ring + flash light ———
    const rk = t / 0.75;
    if (rk < 1) {
      this.ring.visible = true;
      const rr = (4 + 58 * (1 - Math.pow(1 - rk, 2.6))) * sc;
      this.ring.scale.set(rr, rr, 1);
      this.ringMat.opacity = Math.pow(1 - rk, 1.6) * 0.85;
    } else {
      this.ring.visible = false;
    }
    const flash = Math.exp(-t * 4.2);
    this.light.intensity = 52000 * sc * sc * flash;
    this.light.distance = 950 * Math.max(0.6, sc);
  }
}
