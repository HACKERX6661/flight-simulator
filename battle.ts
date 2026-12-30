/**
 * Air combat: enemy patrol jets, cannon tracers and free-fall bombs.
 *
 *   • 4 enemy jets (recoloured copies of the player's airframe) orbit the
 *     action in wide finger-four style racetracks and bank in to close on the
 *     player when they are near. They are targets: they carry no guns and can
 *     never fire or hurt the player. The player is the only one who shoots.
 *   • Player guns (Space) fire pooled tracers along a lead-computed line to
 *     the nearest enemy ahead; hits are swept segment–sphere tests.
 *   • Bombs (B) fall ballistically from the fuselage, explode on terrain,
 *     water, structures or enemy proximity and damage enemies in the blast.
 *
 * Purely kinematic AI and pooled meshes: nothing here touches the flight
 * model's physics; it only reads the player's pose and velocity.
 */
import * as THREE from 'three';
import { clamp, mulberry32 } from '../core/noise';
import { createJet, type JetVisual } from '../world/aircraft';
import {
  TRACER_SPEED,
  TRACER_LIFE,
  GUN_RATE,
  ENEMY_HIT_RADIUS,
  GUN_HEAT_PER_SHOT,
  GUN_COOL_RATE,
  GUN_OVERHEAT,
  segmentSphereHit,
  leadAim
} from './weapons';

export interface BattleWorld {
  /** Terrain surface height at (x, z); sea level is handled here too (max(h, 0)). */
  surface(x: number, z: number): number;
  /** True when the point lies inside a structure AABB. */
  blocksPoint(x: number, y: number, z: number): boolean;
}

export interface BattleCallbacks {
  explosion(x: number, y: number, z: number, scale: number): void;
  enemyKilled(): void;
  gunShot(): void;
  bombDrop(): void;
}

export interface PlayerPose {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  fwd: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
}

export interface EnemyMarker {
  /** Normalised device coordinates (−1..1), y up. */
  nx: number;
  ny: number;
  front: boolean;
  onScreen: boolean;
  dist: number;
  hp: number;
}

export interface BattleSnapshot {
  kills: number;
  bombs: number;
  gunHeat: number;
  firing: boolean;
  overheated: boolean;
  markers: EnemyMarker[];
}

const ENEMY_COUNT = 4;
const ENEMY_HP = 10;
const BOMBS_MAX = 10;
const TRACERS_MAX = 140;
const BOMBS_POOL = 8;
const BOMB_BLAST = 175;
const BOMB_CD = 0.45;
/** Range (m) at which a patrol breaks off its racetrack and closes on the player. */
const ENEMY_CLOSE_RANGE = 2800;

interface Enemy {
  visual: JetVisual;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  fwd: THREE.Vector3;
  yaw: number;
  pitch: number;
  roll: number;
  speed: number;
  hp: number;
  alive: boolean;
  respawn: number;
  phase: number;
  anchorR: number;
  anchorH: number;
  seed: number;
}

interface Tracer {
  active: boolean;
  mesh: THREE.Mesh;
  px: number;
  py: number;
  pz: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

interface Bomb {
  active: boolean;
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
}

const _qYaw = new THREE.Quaternion();
const _qPitch = new THREE.Quaternion();
const _qRoll = new THREE.Quaternion();
const _q = new THREE.Quaternion();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _aim = { x: 0, y: 0, z: 0 };
const AX = new THREE.Vector3(1, 0, 0);
const AY = new THREE.Vector3(0, 1, 0);
const AZ = new THREE.Vector3(0, 0, 1);

export class Battle {
  readonly group = new THREE.Group();
  private readonly enemies: Enemy[] = [];
  private readonly tracers: Tracer[] = [];
  private readonly bombs: Bomb[] = [];
  private readonly rnd = mulberry32(0xc0ffee);
  private tracerIdx = 0;
  private bombIdx = 0;
  private time = 0;
  private kills = 0;
  private bombsLeft = BOMBS_MAX;
  private bombsMax = BOMBS_MAX;
  /** Hangar "Cannon feed" upgrade: fire-rate multiplier and heat-per-shot multiplier. */
  private rateMul = 1;
  private heatMul = 1;
  /** Stocked Gun Cooler multiplier on heat bleed (1 = stock). */
  private coolMul = 1;
  private killsThisSortie = 0;
  private heat = 0;
  private overheated = false;
  private shotAcc = 0;
  private bombCd = 0;
  private firing = false;
  private readonly markerList: EnemyMarker[] = [];

  constructor(scene: THREE.Scene, private readonly world: BattleWorld, private readonly cb: BattleCallbacks) {
    this.group.name = 'battle';
    scene.add(this.group);

    // ——— Player tracers (warm gold) — the only shots in the sky ———
    const tGeo = new THREE.BoxGeometry(0.16, 0.16, 12);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    for (let i = 0; i < TRACERS_MAX; i++) {
      const mesh = new THREE.Mesh(tGeo, pMat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.tracers.push({ active: false, mesh, px: 0, py: 0, pz: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0 });
    }

    // ——— Bombs ———
    const bombGeo = new THREE.CylinderGeometry(0.34, 0.2, 2.6, 10);
    bombGeo.rotateX(Math.PI / 2);
    const bombMat = new THREE.MeshStandardMaterial({ color: 0x3b4238, roughness: 0.55, metalness: 0.45 });
    for (let i = 0; i < BOMBS_POOL; i++) {
      const mesh = new THREE.Mesh(bombGeo, bombMat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.group.add(mesh);
      this.bombs.push({ active: false, mesh, pos: new THREE.Vector3(), vel: new THREE.Vector3(), age: 0 });
    }

    // ——— Enemy jets ———
    for (let i = 0; i < ENEMY_COUNT; i++) {
      const visual = createJet(0x3d3038, 0xff2b3a);
      visual.group.visible = false;
      visual.group.name = `enemy-${i}`;
      this.group.add(visual.group);
      this.enemies.push({
        visual,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        fwd: new THREE.Vector3(0, 0, -1),
        yaw: 0,
        pitch: 0,
        roll: 0,
        speed: 170,
        hp: ENEMY_HP,
        alive: false,
        respawn: 0.4 + i * 0.9,
        phase: (i / ENEMY_COUNT) * Math.PI * 2,
        anchorR: 900 + i * 170,
        anchorH: -40 + (i % 2) * 150,
        seed: i * 7.13 + 2.2
      });
    }
  }

  get bombsRemaining(): number {
    return this.bombsLeft;
  }

  /** Apply the hangar loadout: gun rate / heat multipliers and bomb capacity. */
  setLoadout(cfg: { gunRate: number; gunHeat: number; bombsMax: number; coolMul?: number }): void {
    this.rateMul = clamp(cfg.gunRate, 0.2, 4);
    this.heatMul = clamp(cfg.gunHeat, 0.2, 4);
    this.coolMul = clamp(cfg.coolMul ?? 1, 0.2, 4);
    this.bombsMax = Math.max(0, Math.round(cfg.bombsMax));
    this.bombsLeft = Math.min(this.bombsLeft, this.bombsMax);
  }

  /** True when the current loadout includes at least one stock bonus (so a restock must be applied). */
  restockFor(prevMax: number, prevCool: number): void {
    if (this.bombsMax !== prevMax || this.coolMul !== prevCool) this.bombsLeft = this.bombsMax;
  }

  /** True while the player still has usable cannon rounds (armed airframe only). */
  get canFireGuns(): boolean {
    return this.rateMul > 0.2 && this.heatMul > 0.2 && this.armed;
  }

  armed = true;

  /** Re-arm bombs (respawn / after landing). */
  restock(): void {
    this.bombsLeft = this.bombsMax;
    this.killsThisSortie = 0;
  }

  /** Enemies killed since the last restock (used by the hangar payout). */
  get sortieKills(): number {
    return this.killsThisSortie;
  }

  /** Release a bomb from the current player pose (returns false while reloading). */
  dropBomb(p: PlayerPose): boolean {
    if (this.bombsLeft <= 0 || this.bombCd > 0) return false;
    const b = this.bombs[this.bombIdx];
    this.bombIdx = (this.bombIdx + 1) % BOMBS_POOL;
    this.bombCd = BOMB_CD;
    this.bombsLeft--;
    b.pos.copy(p.pos).addScaledVector(p.up, -1.8).addScaledVector(p.fwd, 1.5);
    b.vel.copy(p.vel).addScaledVector(p.fwd, 12).addScaledVector(p.up, -3);
    b.age = 0;
    b.active = true;
    b.mesh.visible = true;
    b.mesh.position.copy(b.pos);
    this.cb.bombDrop();
    return true;
  }

  private spawnTracer(x: number, y: number, z: number, vx: number, vy: number, vz: number): void {
    // Pick the next free slot in the pool.
    for (let n = 0; n < TRACERS_MAX; n++) {
      const t = this.tracers[this.tracerIdx];
      this.tracerIdx = (this.tracerIdx + 1) % TRACERS_MAX;
      if (t.active) continue;
      t.active = true;
      t.px = t.x = x;
      t.py = t.y = y;
      t.pz = t.z = z;
      t.vx = vx;
      t.vy = vy;
      t.vz = vz;
      t.life = TRACER_LIFE;
      t.mesh.visible = true;
      t.mesh.position.set(x, y, z);
      t.mesh.lookAt(x + vx, y + vy, z + vz);
      return;
    }
  }

  private spawnEnemy(e: Enemy, p: PlayerPose): void {
    const a = this.rnd() * Math.PI * 2;
    const r = 1200 + this.rnd() * 800;
    const gx = p.pos.x + Math.cos(a) * r;
    const gz = p.pos.z + Math.sin(a) * r;
    const gy = Math.max(this.world.surface(gx, gz) + 260, p.pos.y + (this.rnd() - 0.4) * 320);
    e.pos.set(gx, gy, gz);
    _v1.copy(p.pos).sub(e.pos).setY(0).normalize();
    e.vel.copy(_v1).multiplyScalar(e.speed);
    e.fwd.copy(_v1);
    e.yaw = Math.atan2(_v1.x, -_v1.z);
    e.pitch = 0;
    e.roll = 0;
    e.hp = ENEMY_HP;
    e.alive = true;
    e.anchorR = 800 + this.rnd() * 700;
    e.anchorH = (this.rnd() - 0.3) * 260;
    e.visual.group.visible = true;
    e.visual.group.position.copy(e.pos);
  }

  private killEnemy(e: Enemy, byPlayer: boolean): void {
    if (!e.alive) return;
    e.alive = false;
    e.visual.group.visible = false;
    e.respawn = 5 + this.rnd() * 4;
    this.cb.explosion(e.pos.x, e.pos.y, e.pos.z, 0.62);
    if (byPlayer) {
      this.kills++;
      this.killsThisSortie++;
      this.cb.enemyKilled();
    }
  }

  private explodeBomb(x: number, y: number, z: number): void {
    this.cb.explosion(x, y, z, 1.0);
    // Blast damage to any enemy inside the radius.
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d2 = e.pos.distanceToSquared(_v1.set(x, y, z));
      if (d2 < BOMB_BLAST * BOMB_BLAST) this.killEnemy(e, true);
    }
  }

  update(dt: number, p: PlayerPose, firing: boolean, active: boolean, camera: THREE.PerspectiveCamera): BattleSnapshot {
    this.time += dt;
    this.bombCd = Math.max(0, this.bombCd - dt);

    // ——— Heat / trigger state ———
    this.firing = firing && active && this.armed;
    if (this.firing && !this.overheated) {
      this.shotAcc += dt * GUN_RATE * this.rateMul;
      while (this.shotAcc >= 1 && !this.overheated) {
        this.shotAcc -= 1;
        this.firePlayerRound(p);
        this.heat += GUN_HEAT_PER_SHOT * this.heatMul;
        if (this.heat >= GUN_OVERHEAT) {
          this.heat = GUN_OVERHEAT;
          this.overheated = true;
        }
      }
      if (this.overheated) this.shotAcc = 0;
    } else {
      this.shotAcc = 0;
      this.heat = Math.max(0, this.heat - GUN_COOL_RATE * this.coolMul * dt);
      if (this.overheated && this.heat < 0.35) this.overheated = false;
    }

    // ——— Enemies: AI, firing, respawn ———
    for (const e of this.enemies) {
      if (!e.alive) {
        if (active) {
          e.respawn -= dt;
          if (e.respawn <= 0) this.spawnEnemy(e, p);
        }
        continue;
      }
      // ——— Flight geometry (targets only: patrols never fire) ———
      // Out of range: orbit a racetrack anchor around the player. Once in
      // range break onto the player's six so there are jets to line up and
      // shoot at; they weave, they never shoot back.
      const distP = e.pos.distanceTo(p.pos);
      const engage = active && distP < ENEMY_CLOSE_RANGE;
      let gx: number;
      let gy: number;
      let gz: number;
      if (engage) {
        const tGo = clamp(distP / Math.max(e.speed, 80), 0, 4.5) * 0.62;
        gx = p.pos.x + p.vel.x * tGo + Math.cos(e.phase) * 110;
        gy = p.pos.y + p.vel.y * tGo + Math.sin(e.phase * 1.7) * 60;
        gz = p.pos.z + p.vel.z * tGo + Math.sin(e.phase) * 110;
      } else {
        const a = e.phase + this.time * 0.21;
        gx = p.pos.x + Math.cos(a) * e.anchorR;
        gz = p.pos.z + Math.sin(a) * e.anchorR;
        gy = p.pos.y + e.anchorH + Math.sin(this.time * 0.4 + e.seed) * 70;
      }
      gy = Math.max(gy, this.world.surface(gx, gz) + 190);
      _v1.set(gx - e.pos.x, gy - e.pos.y, gz - e.pos.z);
      const gd = _v1.length();
      if (gd > 1e-3) _v1.multiplyScalar(1 / gd);
      // Match the player's speed while closing so they stay in reach to be
      // shot at; idle orbit speed otherwise.
      const speedTarget = engage ? clamp(p.vel.length() * 0.98 + 25, 175, 420) : 160;
      e.speed += (speedTarget - e.speed) * Math.min(1, dt * 0.9);

      // Bank into the turn: lateral component of the desired heading vs current.
      _v2.set(e.fwd.x, 0, e.fwd.z);
      if (_v2.lengthSq() < 1e-6) _v2.set(0, 0, -1);
      _v2.normalize();
      _v3.set(_v1.x, 0, _v1.z);
      if (_v3.lengthSq() < 1e-6) _v3.copy(_v2);
      _v3.normalize();
      const side = _v2.z * _v3.x - _v2.x * _v3.z; // + = turning right
      const turn = Math.asin(clamp(side, -1, 1));
      e.roll += (clamp(turn * 1.7, -1.15, 1.15) - e.roll) * Math.min(1, dt * 2.4);

      _v2.copy(e.fwd).lerp(_v1, 1 - Math.exp(-dt * (engage ? 1.35 : 0.85)));
      if (_v2.lengthSq() < 1e-6) _v2.copy(_v1);
      _v2.normalize();
      // Keep clear of the ground.
      const floor = this.world.surface(e.pos.x, e.pos.z) + 150;
      if (e.pos.y < floor && _v2.y < 0.12) {
        _v2.y = 0.12;
        _v2.normalize();
      }
      e.fwd.copy(_v2);
      e.pos.addScaledVector(e.fwd, e.speed * dt);
      e.vel.copy(e.fwd).multiplyScalar(e.speed);
      e.yaw = Math.atan2(e.fwd.x, -e.fwd.z);
      e.pitch = Math.asin(clamp(e.fwd.y, -1, 1));
      e.visual.group.position.copy(e.pos);
      // Patrols are unarmed: no gunnery here by design (user requirement:
      // only the player shoots).
    }

    // ——— Tracers (player rounds only): integrate, hit-test, expire ———
    for (const t of this.tracers) {
      if (!t.active) continue;
      t.px = t.x;
      t.py = t.y;
      t.pz = t.z;
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      t.z += t.vz * dt;
      t.life -= dt;
      let dead = t.life <= 0 || t.y < this.world.surface(t.x, t.z);
      if (!dead) {
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (segmentSphereHit(t.px, t.py, t.pz, t.x, t.y, t.z, e.pos.x, e.pos.y, e.pos.z, ENEMY_HIT_RADIUS)) {
            e.hp -= 1;
            dead = true;
            if (e.hp <= 0) this.killEnemy(e, true);
            break;
          }
        }
      }
      if (dead) {
        t.active = false;
        t.mesh.visible = false;
        continue;
      }
      // Draw the streak from the previous position to the new one (extended a
      // little so it never looks like a dot at 60 Hz).
      const inv = 1 / Math.max(1e-3, Math.hypot(t.vx, t.vy, t.vz));
      t.mesh.position.set(t.x - t.vx * inv * 4.5, t.y - t.vy * inv * 4.5, t.z - t.vz * inv * 4.5);
    }

    // ——— Bombs ———
    for (const b of this.bombs) {
      if (!b.active) continue;
      b.age += dt;
      b.vel.y -= 9.81 * dt;
      b.vel.multiplyScalar(1 - 0.035 * dt);
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);
      b.mesh.lookAt(b.pos.x + b.vel.x, b.pos.y + b.vel.y, b.pos.z + b.vel.z);
      let boom = b.age > 16;
      if (!boom && b.pos.y <= this.world.surface(b.pos.x, b.pos.z) + 0.6) boom = true;
      if (!boom && this.world.blocksPoint(b.pos.x, b.pos.y, b.pos.z)) boom = true;
      if (!boom) {
        for (const e of this.enemies) {
          if (e.alive && e.pos.distanceToSquared(b.pos) < 28 * 28) {
            boom = true;
            break;
          }
        }
      }
      if (boom) {
        b.active = false;
        b.mesh.visible = false;
        this.explodeBomb(b.pos.x, b.pos.y, b.pos.z);
      }
    }

    // ——— Markers for the HUD ———
    this.markerList.length = 0;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      _v1.copy(e.pos).project(camera);
      _v2.copy(e.pos).sub(camera.position);
      camera.getWorldDirection(_v3);
      const front = _v2.dot(_v3) > 0;
      this.markerList.push({
        nx: _v1.x,
        ny: _v1.y,
        front,
        onScreen: front && Math.abs(_v1.x) < 1.08 && Math.abs(_v1.y) < 1.08,
        dist: e.pos.distanceTo(p.pos),
        hp: clamp(e.hp / ENEMY_HP, 0, 1)
      });
    }

    return {
      kills: this.kills,
      bombs: this.bombsLeft,
      gunHeat: this.heat,
      firing: this.firing && !this.overheated,
      overheated: this.overheated,
      markers: this.markerList
    };
  }

  private firePlayerRound(p: PlayerPose): void {
    // Choose the closest living enemy ahead of the nose; otherwise fire straight.
    let best: Enemy | null = null;
    let bestDot = 0.35;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      _v1.copy(e.pos).sub(p.pos);
      const d = _v1.length();
      if (d > 2800 || d < 1) continue;
      _v1.multiplyScalar(1 / d);
      const dot = _v1.dot(p.fwd);
      if (dot > bestDot) {
        bestDot = dot;
        best = e;
      }
    }
    if (best) {
      leadAim(p.pos.x, p.pos.y, p.pos.z, best.pos.x, best.pos.y, best.pos.z, best.vel.x, best.vel.y, best.vel.z, TRACER_SPEED, _aim);
      _v1.set(_aim.x - p.pos.x, _aim.y - p.pos.y, _aim.z - p.pos.z).normalize();
    } else {
      _v1.copy(p.fwd);
    }
    const side = this.rnd() < 0.5 ? -1 : 1;
    const spread = 0.0035;
    _v1.x += (this.rnd() - 0.5) * spread * 2;
    _v1.y += (this.rnd() - 0.5) * spread * 2;
    _v1.z += (this.rnd() - 0.5) * spread * 2;
    _v1.normalize();
    _v2.copy(p.pos).addScaledVector(p.fwd, 7.5).addScaledVector(p.right, side * 2.1).addScaledVector(p.up, -0.35);
    _v3.copy(_v1).multiplyScalar(TRACER_SPEED).add(p.vel);
    this.spawnTracer(_v2.x, _v2.y, _v2.z, _v3.x, _v3.y, _v3.z);
    this.cb.gunShot();
  }

  /** Animate enemy airframes (flames, nav lights) using their own small time base. */
  updateVisuals(dt: number, time: number): void {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      // Compose orientation: yaw (compass) * pitch (about right) * roll (about forward).
      _qYaw.setFromAxisAngle(AY, -e.yaw);
      _qPitch.setFromAxisAngle(AX, e.pitch);
      _qRoll.setFromAxisAngle(AZ, e.roll);
      _q.copy(_qYaw).multiply(_qPitch).multiply(_qRoll);
      e.visual.group.quaternion.copy(_q);
      e.visual.update(dt, time + e.seed, {
        vaporOpacity: 0,
        coneAngle: 0.6,
        shockBurst: 0,
        afterburner: 0.55,
        throttle: 0.92,
        speed: e.speed,
        stalled: false
      });
    }
  }

  /** Scale for the HUD / logic: total enemies currently alive. */
  get aliveCount(): number {
    let n = 0;
    for (const e of this.enemies) if (e.alive) n++;
    return n;
  }
}
