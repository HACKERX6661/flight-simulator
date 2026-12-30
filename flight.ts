/**
 * Quaternion 6-DOF jet flight model.
 *
 * Orientation is a single unit quaternion integrated purely in body-local
 * axes:  q = q * dq,  dq = axisAngle(ω_body · dt).  No Euler angles are used
 * for integration or forces, so there is no gimbal lock: the jet can fly
 * inverted, climb straight up, hover through a knife-edge roll or roll a full
 * 360° without singularities. Euler angles only ever appear in the HUD.
 *
 * Forces: altitude-dependent density, thrust (dry + afterburner), lift from
 * angle of attack with post-stall break, induced + wave + airbrake drag and
 * gravity. Stall is a real state with hysteresis and buffet, recovered by
 * unloading the wing (pushing the nose down).
 */
import { Quaternion, Vector3 } from 'three';
import { angleDelta, clamp, smoothstep } from '../core/noise';

export interface FlightInput {
  /** +1 = pull (nose up), -1 = push (nose down). */
  pitch: number;
  /** +1 = roll right, -1 = roll left. */
  roll: number;
  /** +1 = yaw right, -1 = yaw left. */
  yaw: number;
  burner: boolean;
  brake: boolean;
  /** Throttle lever held up (W) / down (S). Optional: omitted = lever stays put. */
  thrUp?: boolean;
  thrDown?: boolean;
  /**
   * Mouse-aim steering: world-space direction the player wants to fly toward
   * (need not be normalised). When set, the model banks and pitches the nose
   * onto this direction; keyboard stick axes are ignored.
   */
  aim?: { x: number; y: number; z: number } | null;
}

export interface FlightTelemetry {
  speed: number;
  mach: number;
  aoa: number;
  sideslip: number;
  gForce: number;
  stalled: boolean;
  agl: number;
  /** Vapor-cone alpha (opacity) derived from Mach, 0 when dry. */
  vaporOpacity: number;
  /** Supersonic cone half-angle in radians (Mach cone or Prandtl-Glauert blend). */
  coneAngle: number;
  /** 0..1 burst that snaps to 1 when crossing Mach 1 upward. */
  shockBurst: number;
  /** Seconds since the last sonic boom (Infinity if none yet). */
  sinceBoom: number;
  throttle: number;
  afterburner: number;
  airbrake: number;
  /** Landing gear extension, 0 = fully retracted … 1 = locked down. */
  gear: number;
  /** True once the gear is down and locked (touchdown requires it). */
  gearDown: boolean;
  /** Body rates in rad/s: pitch (+up), yaw (+left), roll (+left). */
  bodyRates: [number, number, number];
  crashed: boolean;
  gapRoll: boolean;
}

export interface FlightWorld {
  ground(x: number, z: number): number;
  /** True when the jet's probe points intersect a structure. */
  hitsStructure(pos: Vector3): boolean;
  /**
   * Exact swept test from the previous substep position to the new one. Without
   * it a jet moving ~4 m per substep can tunnel straight through a thin wall.
   */
  segmentHitsStructure?(from: Vector3, to: Vector3): boolean;
  /**
   * Optional landing check, called at the moment of a terrain contact. Return
   * true when the contact is a landable wheels-on touchdown: the airframe is
   * then held on the ground (crashed stays false, `touchdownPending` is set)
   * so the game can take over the rollout instead of exploding.
   */
  touchdownAt?(pos: Vector3, speed: number, sink: number, fwd: Vector3, up: Vector3): boolean;
}

const MASS = 9500;
const WING_AREA = 42;
const CL0 = 0.06;
const CL_ALPHA = 3.3;
const ALPHA_STALL = 0.3; // ~17.2°
const ALPHA_EXIT = 0.2;
const CD0 = 0.045;
const CD_IND = 0.18;
const T_DRY = 92000;
const T_BURN = 220000;
const G0 = 9.81;
/** Structural / flight-control load limits (g). Lift is capped here. */
const G_LIMIT_POS = 9.5;
const G_LIMIT_NEG = 4.5;
/** Throttle lever travel per second while W / S is held. */
export const THROTTLE_RATE = 0.6;
/** Landing gear travel per second (≈2.5 s from locked up to locked down). */
export const GEAR_RATE = 0.4;

const FWD = new Vector3(0, 0, -1);
const UP = new Vector3(0, 1, 0);
const RIGHT = new Vector3(1, 0, 0);
const SOUND_SPEED_0 = 340.3;

/** Speed of sound in m/s at altitude (m), standard atmosphere approximation. */
export function speedOfSound(alt: number): number {
  return clamp(SOUND_SPEED_0 - 0.0038 * alt, 295, SOUND_SPEED_0);
}

/** Air density kg/m³ (ISA troposphere exponential fit). */
export function airDensity(alt: number): number {
  return 1.225 * Math.exp(-Math.max(0, alt) / 8500);
}

/**
 * Density the flight model actually flies in. Below 20 km it is the standard
 * atmosphere; above that the exponential taper is stretched so the wing still
 * bites (and the jet stays controllable) all the way up to ~100 km, where the
 * sky has turned to space.
 */
export function effectiveDensity(alt: number): number {
  const a = Math.max(0, alt);
  if (a <= 20000) return airDensity(a);
  return airDensity(20000) * Math.exp(-(a - 20000) / 110000);
}

/**
 * Prandtl-Glauert transonic condensation factor and shock-cone half angle.
 *  - opacity: 0 below M 0.86, peaks across M 0.96–1.05, persists thinner above.
 *  - angle: asin(1/M) for supersonic flow, regularized by PG (1/√|1−M²|) below 1.
 */
export function vaporFromMach(mach: number): { opacity: number; angle: number } {
  const rise = smoothstep(0.86, 0.99, mach);
  const peak = 1 - smoothstep(1.04, 1.26, mach) * 0.55;
  const lowSide = smoothstep(0.9, 1.0, mach);
  const opacity = rise * peak * (0.55 + 0.45 * lowSide);
  // PG singularity 1/sqrt(|1 - M^2|) pushes the condensation cone angle tight
  // as M -> 1 from below; above 1 the Mach cone angle asin(1/M) takes over.
  const pg = 1 / Math.sqrt(Math.abs(1 - mach * mach) + 0.12);
  const cone = Math.asin(clamp(1 / Math.max(mach, 1), 0, 1));
  const pgAngle = Math.atan(pg * 0.72);
  const angle = mach >= 1 ? cone : pgAngle * 0.9;
  return { opacity, angle };
}

export class FlightModel {
  readonly pos = new Vector3();
  readonly quat = new Quaternion();
  readonly vel = new Vector3();
  readonly omega = new Vector3(); // body rates rad/s
  throttle = 0.86;
  abLevel = 0;
  brakeLevel = 0;
  /** Landing gear state 0 (retracted) … 1 (down and locked) and its commanded target. */
  gear = 0;
  gearCmd = false;
  stalled = false;
  gapRoll = false;
  crashed = false;
  autopilot = false;
  /**
   * Climb/dive attitude assist: when upright, nose-up authority tapers to zero
   * near ~58° and a gentle push-back keeps the jet from looping on a held pull.
   * Set false for raw stick behaviour (aerobatic loops, tests).
   */
  attitudeLimit = true;
  /** Per-aircraft tuning set by the hangar (stock fighter = 1 / 1 / 1, planes rotor 0). */
  readonly tune = { thrust: 1, agility: 1, gLimit: 1, burner: 1, rotor: 0 };
  /** Sim time (s). */
  time = 0;
  /** Sim time of the most recent Mach-1 crossing. */
  lastBoom = -Infinity;
  private machPrev = 0;
  private crashedAt = -Infinity;
  private apPhase = 0;

  readonly telemetry: FlightTelemetry = {
    speed: 0,
    mach: 0,
    aoa: 0,
    sideslip: 0,
    gForce: 1,
    stalled: false,
    agl: 0,
    vaporOpacity: 0,
    coneAngle: 0.6,
    shockBurst: 0,
    sinceBoom: Infinity,
    throttle: 0.86,
    afterburner: 0,
    airbrake: 0,
    gear: 0,
    gearDown: false,
    bodyRates: [0, 0, 0],
    crashed: false,
    gapRoll: false
  };

  // Scratch vectors (no allocations in the hot loop).
  private readonly fwd = new Vector3();
  private readonly up = new Vector3();
  private readonly right = new Vector3();
  private readonly vdir = new Vector3();
  private readonly liftDir = new Vector3();
  private readonly force = new Vector3();
  private readonly axis = new Vector3();
  private readonly aimDir = new Vector3();
  private readonly invQ = new Quaternion();
  private readonly dq = new Quaternion();
  private readonly probeA = new Vector3();
  private readonly probeB = new Vector3();

  /**
   * Place the jet at a position, wings level, at `speed`.
   * `yaw` is a compass heading in radians: 0 = north (toward −Z), positive =
   * clockwise (toward +X / east). Matches `quatToRPY().yaw` so HUD/safe-spot
   * headings can be fed straight back in.
   */
  reset(x: number, y: number, z: number, yaw: number, speed: number, pitch = 0, gearDown = false): void {
    this.quat.setFromAxisAngle(UP, -yaw); // compass heading → rotation about +Y
    if (pitch !== 0) this.quat.multiply(this.dq.setFromAxisAngle(RIGHT, pitch));
    this.quat.normalize();
    this.pos.set(x, y, z);
    this.vel.copy(FWD).applyQuaternion(this.quat).multiplyScalar(speed);
    this.omega.set(0, 0, 0);
    this.stalled = false;
    this.crashed = false;
    this.touchdownPending = false;
    this.crashedAt = -Infinity;
    this.abLevel = 0;
    this.brakeLevel = 0;
    this.throttle = 0.86;
    this.gearCmd = gearDown;
    this.gear = gearDown ? 1 : 0;
    this.telemetry.gear = this.gear;
    this.telemetry.gearDown = gearDown;
    this.machPrev = 0;
    this.apPhase = 0;
    this.autopilot = false;
    // Keep the telemetry snapshot consistent right away: a respawn reads it
    // again in the same frame, before the next step() refreshes it.
    this.telemetry.crashed = false;
    this.telemetry.stalled = false;
    this.telemetry.vaporOpacity = 0;
    this.telemetry.gForce = 1;
  }

  /** Latest telemetry snapshot (updated every step). */
  get t(): FlightTelemetry {
    return this.telemetry;
  }

  /** Toggle the landing gear lever: wheels extend or retract over ~2.5 s. */
  toggleGear(): void {
    this.gearCmd = !this.gearCmd;
  }

  /** Command gear down (true) or up (false) directly, e.g. on touchdown or reset. */
  setGear(down: boolean): void {
    this.gearCmd = down;
  }

  /** Advance the simulation by dt seconds using fixed sub-steps ≤ 1/120 s. */
  step(dt: number, input: FlightInput, world: FlightWorld): void {
    const clampedDt = Math.min(dt, 0.05);
    const sub = Math.max(1, Math.ceil(clampedDt / (1 / 120)));
    const h = clampedDt / sub;
    this.touchdownPending = false;
    for (let i = 0; i < sub; i++) this.integrate(h, input, world);
    this.updateTelemetry(world);
  }

  /** Manual flight input that also serves the optional hands-off pre-start cruise. */
  private effectiveInput(input: FlightInput, world: FlightWorld): FlightInput {
    if (!this.autopilot) return input;
    // Gentle scenic cruise: hold ~420 m above ground, lazy S-turns, 0.8 throttle.
    const agl = this.pos.y - world.ground(this.pos.x, this.pos.z);
    this.apPhase += 0.004;
    const targetAgl = 430 + Math.sin(this.apPhase * 0.37) * 60;
    // NOTE: use the scratch vector — never rotate the FWD constant in place.
    const fwdY = this.fwd.copy(FWD).applyQuaternion(this.quat).y;
    const pitch = clamp((targetAgl - agl) * 0.006 - fwdY * 2.6 - this.vel.y * 0.025, -0.5, 0.6);
    // Bank toward wings level with a lazy sinuous wander. `bank` (atan2 of the
    // right wing's height) is negative when banked right, so the roll command
    // to level off has the same sign as `bank` (positive command = roll right).
    this.right.set(1, 0, 0).applyQuaternion(this.quat);
    this.up.set(0, 1, 0).applyQuaternion(this.quat);
    const bank = Math.atan2(this.right.y, this.up.y + 0.2);
    const roll = clamp(bank * 0.9 - Math.sin(this.apPhase * 0.21) * 0.22, -0.5, 0.5);
    return { pitch, roll, yaw: 0, burner: false, brake: false };
  }


  private integrate(h: number, rawInput: FlightInput, world: FlightWorld): void {
    this.time += h;
    const input = this.effectiveInput(rawInput, world);
    const q = this.quat;
    const fwd = this.fwd.copy(FWD).applyQuaternion(q);
    const up = this.up.copy(UP).applyQuaternion(q);
    const right = this.right.copy(RIGHT).applyQuaternion(q);

    const speed = this.vel.length();
    const vdir = this.vdir;
    if (speed > 0.05) vdir.copy(this.vel).multiplyScalar(1 / speed);
    else vdir.copy(fwd);

    // Aerodynamic angles (atan2 of projected velocity, no Euler orientation).
    const vf = vdir.dot(fwd);
    const aoa = Math.atan2(-vdir.dot(up), Math.max(0.05, vf) * (vf < 0 ? -1 : 1));
    const sideslip = Math.atan2(vdir.dot(right), Math.max(0.05, Math.abs(vf)));

    const alt = Math.max(0, this.pos.y);
    const rho = effectiveDensity(alt);
    const a = speedOfSound(alt);
    const qbar = 0.5 * rho * speed * speed;
    const absAoa = Math.abs(aoa);
    const absBeta = Math.abs(sideslip);
    const rotor = clamp(this.tune.rotor, 0, 1);

    // ——— Stall with hysteresis (a helicopter's rotor never stalls the wing) ———
    if (rotor > 0.5) this.stalled = false;
    else if (!this.stalled && absAoa > ALPHA_STALL && speed > 12) this.stalled = true;
    else if (this.stalled && absAoa < ALPHA_EXIT) this.stalled = false;

    // ——— Actuators: afterburner & airbrake levels ———
    const abTarget = input.burner && !this.stalled ? 1 : input.burner ? 0.5 : 0;
    this.abLevel += clamp(abTarget - this.abLevel, -h * 2.2, h * 3.2);
    this.brakeLevel += clamp((input.brake ? 1 : 0) - this.brakeLevel, -h * 4, h * 4);
    // Throttle lever: W spools up, S spools down; the pre-start autopilot holds 0.8.
    if (this.autopilot) {
      this.throttle = 0.8;
    } else {
      const lever = (input.thrUp ? 1 : 0) - (input.thrDown ? 1 : 0);
      if (lever !== 0) this.throttle = clamp(this.throttle + lever * THROTTLE_RATE * h, 0, 1);
    }
    // Landing gear travel toward the commanded position.
    this.gear += clamp((this.gearCmd ? 1 : 0) - this.gear, -h * GEAR_RATE, h * GEAR_RATE);

    // ——— Body-rate control (rate command, local axes) ———
    let ctrl = clamp(speed / 85, 0.16, 1.12);
    ctrl *= 1 - 0.55 * smoothstep(ALPHA_STALL * 0.9, ALPHA_STALL * 1.6, absAoa);
    ctrl *= 1 - 0.35 * smoothstep(0.25, 0.5, absBeta);
    if (this.stalled) ctrl *= 0.5;
    if (rotor > 0) ctrl = Math.max(ctrl, 0.62 * rotor);
    const rollBoost = this.gapRoll ? 1.38 : 1.0;

    // Stick demands: keyboard axes, or the mouse-aim controller when a world
    // aim direction is supplied (it banks and pulls until the nose is on it).
    let pitchIn = clamp(input.pitch, -1, 1);
    let rollIn = clamp(input.roll, -1, 1);
    let yawIn = clamp(input.yaw, -1, 1);
    const bankAng = Math.atan2(right.y, up.y + 0.18); // + = left wing down
    const aim = input.aim;
    if (aim) {
      this.aimDir.set(aim.x, aim.y, aim.z);
      const al = this.aimDir.length();
      if (al > 1e-5) {
        this.aimDir.multiplyScalar(1 / al);
        const eF = this.aimDir.dot(fwd);
        const eR = this.aimDir.dot(right);
        const eU = this.aimDir.dot(up);
        const denom = Math.max(0.08, Math.abs(eF));
        const aimRight = Math.atan2(eR, denom); // + = target to the right of the nose
        const aimUp = Math.atan2(eU, denom); // + = target above the nose
        // Bank into the turn in proportion to the heading error.
        const wantBank = -clamp(aimRight * 1.5, -1.0, 1.0); // negative = banked right
        rollIn = clamp((bankAng - wantBank) * 2.4, -1, 1);
        // Pull toward the target; the banked wing supplies the turn.
        pitchIn = clamp(aimUp * 3.4 + Math.abs(Math.sin(bankAng)) * 0.5, -1, 1);
        // A little rudder helps the nose track the cursor at low speed.
        yawIn = clamp(aimRight * 1.3, -1, 1);
      }
    }

    // Attitude assist: a held pull (or an aim above the horizon) climbs to the
    // band edge and holds there instead of looping the jet over. A helicopter
    // gets the same treatment with a much tighter pitch band.
    const pitchNow = Math.asin(clamp(fwd.y, -1, 1));
    const climbLim = rotor > 0.5 ? 0.42 : 0.62; // ≈ 24° rotor / 36° fixed wing
    const diveLim = rotor > 0.5 ? -0.42 : -0.62;
    let pitchAssist = 0;
    if (this.attitudeLimit && !this.autopilot && up.y > 0.05) {
      // The assist has to be able to cancel a FULL stick as well as pull the
      // nose back: otherwise a held pull settles past the band edge (the old
      // 0.55 cap left it climbing at ~80°) and stalls over into a loop. With
      // the stick term included, holding ↑ or burning for the cursor gives a
      // steady 36° climb that reaches any altitude — including the cloud deck.
      if (pitchNow > climbLim) pitchAssist -= clamp((pitchNow - climbLim) * 3.2 + Math.max(pitchIn, 0), 0, 1.3);
      if (pitchNow < diveLim) pitchAssist += clamp((diveLim - pitchNow) * 3.2 + Math.max(-pitchIn, 0), 0, 1.3);
    }

    // Target body rates: +x pitches nose up, +y yaws left, +z rolls left.
    // Full pitch command is ~37°/s; the weathervane below trims the steady
    // angle of attack to ~22°, just past the stall break, so a long full pull
    // over-rotates — release to unload the wing and recover.
    const ag = this.tune.agility;
    const pitchTarget = (pitchIn * 0.65 + pitchAssist) * ctrl * ag;
    let wz = -rollIn * 2.7 * ctrl * rollBoost * ag;
    // A helicopter's tail rotor is far more responsive than a jet rudder.
    const wy = -yawIn * 0.5 * (1 + 0.8 * rotor) * ctrl * ag;
    // Helicopter: bank angle ceiling so it stays upright-ish like a real rotorcraft.
    if (rotor > 0.5 && up.y > 0) {
      const maxBank = 0.62;
      if (bankAng > maxBank) wz = Math.min(wz, -(bankAng - maxBank) * 3.5 * ctrl);
      else if (bankAng < -maxBank) wz = Math.max(wz, (-bankAng - maxBank) * 3.5 * ctrl);
    }
    // Gap Roll assist: auto-level the wings when the stick is centred.
    if (this.gapRoll && Math.abs(input.roll) < 0.06 && !this.stalled && !aim) {
      wz += clamp(-bankAng * 2.1, -1.9, 1.9) * ctrl;
    }
    // Airbrake spoils a little lift and damps pitch slightly (handled below).
    const rateGain = 1 - Math.exp(-h * (pitchIn !== 0 ? 7.5 : 4.2));
    this.omega.x += (pitchTarget - this.omega.x) * rateGain;
    this.omega.y += (wy - this.omega.y) * (1 - Math.exp(-h * 5.5));
    this.omega.z += (wz - this.omega.z) * (1 - Math.exp(-h * (Math.abs(rollIn) > 0.06 || this.gapRoll ? 9.5 : 6)));
    // Hard safety caps on body rates.
    this.omega.x = clamp(this.omega.x, -1.7, 1.7);
    this.omega.y = clamp(this.omega.y, -0.8, 0.8);
    this.omega.z = clamp(this.omega.z, -4.4, 4.4);

    // Stall buffet: random-looking oscillation (deterministic sin blend, no RNG state).
    if (this.stalled) {
      const t = this.time;
      this.omega.x += Math.sin(t * 23.0) * 0.22 * h * 30;
      this.omega.z += Math.sin(t * 17.3 + 1.2) * 0.3 * h * 30;
    }

    // ——— Local-axis quaternion integration: q = q * dq ———
    const wlen = this.omega.length();
    if (wlen > 1e-8) {
      this.axis.copy(this.omega).multiplyScalar(1 / wlen);
      this.dq.setFromAxisAngle(this.axis, wlen * h);
      q.multiply(this.dq);
      q.normalize();
    }

    // Recompute axes after rotation for force application.
    fwd.copy(FWD).applyQuaternion(q);
    up.copy(UP).applyQuaternion(q);

    // ——— Aerodynamics ———
    const stallLoss = smoothstep(ALPHA_STALL, ALPHA_STALL + 0.24, absAoa);
    const clBase = CL0 + CL_ALPHA * Math.max(-0.32, Math.min(0.42, aoa));
    let cl = clBase * (1 - stallLoss * 0.62);
    cl = clamp(cl, -1.1, 1.35);
    const liftScale = this.stalled ? 0.6 : 1;

    // Lift acts perpendicular to velocity in the aircraft's symmetry plane.
    const liftDir = this.liftDir.copy(up).addScaledVector(vdir, -up.dot(vdir));
    const ll = liftDir.length();
    if (ll > 1e-4) liftDir.multiplyScalar(1 / ll);
    else liftDir.copy(up);
    // The wing can only be loaded up to the structural g limit (+9.5 / −4.5 g).
    const gCap = this.tune.gLimit;
    const wingLift = clamp(qbar * WING_AREA * cl * liftScale, -G_LIMIT_NEG * gCap * MASS * G0, G_LIMIT_POS * gCap * MASS * G0);
    // A rotorcraft gets its lift from the rotor, not the stub wing.
    const lift = wingLift * (1 - rotor);

    // Drag: zero-lift + induced + transonic wave drag + post-stall + airbrake + sideslip.
    const mach = speed / a;
    const wave = 0.034 * smoothstep(0.86, 1.04, mach) + 0.03 * Math.max(0, mach - 1);
    // Extended landing gear adds a real drag penalty (wheels, struts and doors).
    const cd = CD0 + CD_IND * cl * cl + wave + stallLoss * 0.3 + this.brakeLevel * 0.85 + this.gear * 0.06 + Math.abs(sideslip) * 0.35;
    const drag = qbar * WING_AREA * cd;

    // Thrust along the nose: dry throttle + afterburner reheat.
    const thrust = (T_DRY * this.throttle + T_BURN * this.abLevel * this.tune.burner) * this.tune.thrust;

    // Specific force (m/s²) excluding gravity, then add gravity.
    const f = this.force.set(0, 0, 0);
    f.addScaledVector(fwd, thrust / MASS);
    f.addScaledVector(liftDir, (lift / MASS) * (1 - this.brakeLevel * 0.35));
    // Helicopter rotor: thrust along the body's up axis, driven by the throttle
    // lever (hover sits just under 0.9). Tilting the disc with pitch/roll banks
    // the craft and the rotor thrust carries it sideways and forward.
    if (rotor > 0) f.addScaledVector(up, (0.2 + 0.92 * this.throttle) * rotor * G0 * 1.06);
    f.addScaledVector(vdir, -drag / MASS);
    f.y -= G0;

    this.vel.addScaledVector(f, h);
    // Terminal sanity clamp (never exceed ~470 m/s; rotorcraft top out ~155 m/s).
    const sp = this.vel.length();
    const vMax = rotor > 0.5 ? 155 : 470;
    if (sp > vMax) this.vel.multiplyScalar(vMax / sp);

    // Weathervane stability: nudge the nose toward the flight path so the jet
    // naturally tracks its velocity and recovers from slips (weaker in a stall).
    if (speed > 25) {
      const dotF = clamp(fwd.dot(vdir), -1, 1);
      const angle = Math.acos(dotF);
      if (angle > 0.004) {
        this.axis.crossVectors(fwd, vdir);
        const al = this.axis.length();
        if (al > 1e-5) {
          this.axis.multiplyScalar(1 / al);
          this.invQ.copy(q).invert();
          this.axis.applyQuaternion(this.invQ).normalize();
          const gain = this.stalled ? 0.35 : 1.7;
          const step = angle * (1 - Math.exp(-h * gain));
          this.dq.setFromAxisAngle(this.axis, step);
          q.multiply(this.dq).normalize();
        }
      }
    }

    const prevX = this.pos.x;
    const prevY = this.pos.y;
    const prevZ = this.pos.z;
    this.pos.addScaledVector(this.vel, h);

    // ——— Sonic boom edge detection (upward crossing of Mach 1) ———
    if (mach >= 1 && this.machPrev < 1 && this.time - this.lastBoom > 1.5) this.lastBoom = this.time;
    this.machPrev = mach;

    // ——— Swept ground & structure collision ———
    if (!this.crashed) {
      const gy = world.ground(this.pos.x, this.pos.z);
      let groundHit = this.pos.y <= gy + 1.7;
      // Terrain can rise sharply between two substep samples: probe along the path.
      if (!groundHit && this.pos.y - prevY > -6) {
        for (let k = 1; k <= 3 && !groundHit; k++) {
          const f = k / 4;
          const sx = prevX + (this.pos.x - prevX) * f;
          const sz = prevZ + (this.pos.z - prevZ) * f;
          const sy = prevY + (this.pos.y - prevY) * f;
          if (sy <= world.ground(sx, sz) + 1.7) groundHit = true;
        }
      }
      // Endpoint probe, then an exact swept segment against the structure AABBs.
      let hit = false;
      if (!groundHit) {
        hit = world.hitsStructure(this.pos);
        if (!hit && world.segmentHitsStructure) {
          const ddx = this.pos.x - prevX;
          const ddy = this.pos.y - prevY;
          const ddz = this.pos.z - prevZ;
          if (ddx * ddx + ddy * ddy + ddz * ddz > 0.02) {
            this.probeA.set(prevX, prevY, prevZ);
            this.probeB.copy(this.pos);
            hit = world.segmentHitsStructure(this.probeA, this.probeB);
          }
        }
      }
      if (groundHit && !hit && world.touchdownAt && world.touchdownAt(this.pos, this.vel.length(), -this.vel.y, fwd, up)) {
        // Landable wheels-on contact: hold the airframe on the deck with its
        // forward speed intact; the game turns this into a runway rollout.
        this.touchdownPending = true;
        this.pos.y = gy + 1.7;
        if (this.vel.y < 0) this.vel.y = 0;
      } else if (groundHit || hit) {
        this.crashed = true;
        this.crashedAt = this.time;
        this.vel.multiplyScalar(0.15);
        this.crashedPos = this.crashedPos ?? new Vector3();
        this.crashedPos.copy(this.pos);
      }
    }
  }

  crashedPos: Vector3 | null = null;
  /** Set for one step() when the terrain contact was an accepted touchdown. */
  touchdownPending = false;

  get timeSinceCrash(): number {
    return this.time - this.crashedAt;
  }

  private updateTelemetry(world: FlightWorld): void {
    const t = this.telemetry;
    const q = this.quat;
    const speed = this.vel.length();
    const fwd = this.fwd.copy(FWD).applyQuaternion(q);
    const up = this.up.copy(UP).applyQuaternion(q);
    const alt = Math.max(0, this.pos.y);
    const a = speedOfSound(alt);
    const mach = speed / a;
    const vdir = this.vdir;
    if (speed > 0.05) vdir.copy(this.vel).multiplyScalar(1 / speed);
    else vdir.copy(fwd);
    const vf = vdir.dot(fwd);
    const aoa = Math.atan2(-vdir.dot(up), Math.max(0.05, Math.abs(vf)) * (vf < 0 ? -1 : 1));
    const right = this.right.copy(RIGHT).applyQuaternion(q);
    const sideslip = Math.atan2(vdir.dot(right), Math.max(0.05, Math.abs(vf)));

    // G-load: specific force along body up (1 g in level flight).
    const rho = effectiveDensity(alt);
    const qbar = 0.5 * rho * speed * speed;
    const absAoa = Math.abs(aoa);
    const stallLoss = smoothstep(ALPHA_STALL, ALPHA_STALL + 0.24, absAoa);
    const clBase = CL0 + CL_ALPHA * Math.max(-0.32, Math.min(0.42, aoa));
    const cl = clamp(clBase * (1 - stallLoss * 0.62), -1.1, 1.35);
    const lift = clamp(qbar * WING_AREA * cl * (this.stalled ? 0.6 : 1), -G_LIMIT_NEG * MASS * G0, G_LIMIT_POS * MASS * G0);
    const gLoad = (lift * (1 - this.brakeLevel * 0.35)) / (MASS * G0);

    const vapor = vaporFromMach(mach);
    // Afterburner at high subsonic speed thickens the transonic condensation
    // collar before the Mach-1 snap: reheat raises the local pressure drop, so
    // the vapour cone visibly builds while the burner is lit.
    const transonic = smoothstep(0.8, 0.94, mach) * (1 - smoothstep(1.15, 1.45, mach));
    const abCollar = this.abLevel * transonic * (1 - vapor.opacity) * 0.7;
    t.speed = speed;
    t.mach = mach;
    t.aoa = aoa;
    t.sideslip = sideslip;
    t.gForce = this.crashed ? 0 : gLoad;
    t.stalled = this.stalled;
    t.agl = this.pos.y - world.ground(this.pos.x, this.pos.z);
    t.vaporOpacity = this.crashed ? 0 : clamp(vapor.opacity + abCollar, 0, 1);
    t.coneAngle = vapor.angle;
    t.shockBurst = clamp(1 - (this.time - this.lastBoom) / 0.9, 0, 1);
    t.sinceBoom = this.time - this.lastBoom;
    t.throttle = this.throttle;
    t.afterburner = this.abLevel;
    t.airbrake = this.brakeLevel;
    t.gear = this.gear;
    t.gearDown = this.gear > 0.9;
    t.bodyRates[0] = this.omega.x;
    t.bodyRates[1] = this.omega.y;
    t.bodyRates[2] = this.omega.z;
    t.crashed = this.crashed;
    t.gapRoll = this.gapRoll;
  }
}

/**
 * Display-only decomposition of a quaternion into roll / pitch / yaw angles
 * (radians). NEVER used by physics — kept here so the HUD and tests share one
 * well-defined reference.
 */
const RP_FWD = new Vector3();
const RP_RIGHT = new Vector3();
const RP_UP = new Vector3();

/**
 * Display-only decomposition of a quaternion into HUD angles (radians):
 *   yaw   compass heading: 0 = north (−Z), positive clockwise (toward +X/east)
 *   pitch nose above the horizon, positive up, in [−π/2, π/2]
 *   roll  bank angle: positive = right wing down (banked right), in (−π, π]
 *
 * Derived geometrically from the rotated body axes rather than Euler
 * formulas, so it stays well conditioned right through the vertical and
 * inverted; when the nose points exactly at the zenith/nadir the bank is
 * undefined and reported as 0.
 */
export function quatToRPY(q: Quaternion): { roll: number; pitch: number; yaw: number } {
  const fwd = RP_FWD.set(0, 0, -1).applyQuaternion(q);
  const right = RP_RIGHT.set(1, 0, 0).applyQuaternion(q);
  const up = RP_UP.set(0, 1, 0).applyQuaternion(q);
  const pitch = Math.asin(clamp(fwd.y, -1, 1));
  const yaw = Math.atan2(fwd.x, -fwd.z);
  // right.y = −sin(roll)·cos(pitch), up.y = cos(roll)·cos(pitch); the common
  // cos(pitch) factor flips sign past vertical, so undo that flip.
  let roll = Math.atan2(-right.y, up.y);
  if (Math.cos(pitch) < 0) roll -= Math.PI;
  roll = angleDelta(0, roll);
  return { roll, pitch, yaw };
}
