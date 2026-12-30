/**
 * Pure weapon math shared by the battle manager and the logic checks.
 * No three.js dependency, no allocations.
 */

/** Muzzle velocity of cannon tracers (m/s, relative to the aircraft). */
export const TRACER_SPEED = 950;
/** Tracer lifetime (s). */
export const TRACER_LIFE = 1.7;
/** Rounds per second while the trigger is held. */
export const GUN_RATE = 14;
/** Enemies are hit inside this radius (m) around their centre. */
export const ENEMY_HIT_RADIUS = 15;
/** Tracers from enemies count as a hit on the player inside this radius (m). */
export const PLAYER_HIT_RADIUS = 6.5;
/** Heat units gained per shot (0..1 scale). */
export const GUN_HEAT_PER_SHOT = 0.028;
/** Cooling per second. */
export const GUN_COOL_RATE = 0.32;
/** Auto-cannons jam (refuse to fire) above this heat. */
export const GUN_OVERHEAT = 1;

/**
 * Does segment p→q pass within `r` of sphere centre c? Closest-point test,
 * allocation-free.
 */
export function segmentSphereHit(
  px: number,
  py: number,
  pz: number,
  qx: number,
  qy: number,
  qz: number,
  cx: number,
  cy: number,
  cz: number,
  r: number
): boolean {
  const dx = qx - px;
  const dy = qy - py;
  const dz = qz - pz;
  const fx = cx - px;
  const fy = cy - py;
  const fz = cz - pz;
  const len2 = dx * dx + dy * dy + dz * dz;
  let t = len2 > 1e-9 ? (fx * dx + fy * dy + fz * dz) / len2 : 0;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const ex = px + dx * t - cx;
  const ey = py + dy * t - cy;
  const ez = pz + dz * t - cz;
  return ex * ex + ey * ey + ez * ez <= r * r;
}

/**
 * Lead-pursuit aim point: where to point a projectile of speed `projSpeed`
 * fired from S so it meets a target at T moving at V. Writes into `out`.
 * Falls back to the current target position when no intercept exists.
 */
export function leadAim(
  sx: number,
  sy: number,
  sz: number,
  tx: number,
  ty: number,
  tz: number,
  tvx: number,
  tvy: number,
  tvz: number,
  projSpeed: number,
  out: { x: number; y: number; z: number }
): void {
  const rx = tx - sx;
  const ry = ty - sy;
  const rz = tz - sz;
  const a = tvx * tvx + tvy * tvy + tvz * tvz - projSpeed * projSpeed;
  const b = 2 * (rx * tvx + ry * tvy + rz * tvz);
  const c = rx * rx + ry * ry + rz * rz;
  let t = -1;
  if (Math.abs(a) < 1e-6) {
    if (Math.abs(b) > 1e-9) t = -c / b;
  } else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      const t1 = (-b - sq) / (2 * a);
      const t2 = (-b + sq) / (2 * a);
      // Prefer the smaller positive root.
      if (t1 > 0 && t2 > 0) t = Math.min(t1, t2);
      else if (t1 > 0) t = t1;
      else if (t2 > 0) t = t2;
    }
  }
  if (t < 0 || t > 8) t = 0;
  out.x = tx + tvx * t;
  out.y = ty + tvy * t;
  out.z = tz + tvz * t;
}
