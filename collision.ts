/**
 * Swept collision math shared by the flight model and the weapons.
 * Pure functions, no allocations, no three.js dependency.
 */

/**
 * Segment p→q against an axis-aligned box (slab method). Returns true when any
 * part of the segment lies inside the box, including both endpoints.
 */
export function segmentAABB(
  px: number,
  py: number,
  pz: number,
  qx: number,
  qy: number,
  qz: number,
  minX: number,
  minY: number,
  minZ: number,
  maxX: number,
  maxY: number,
  maxZ: number
): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = qx - px;
  const dy = qy - py;
  const dz = qz - pz;

  // X slab
  if (Math.abs(dx) < 1e-9) {
    if (px < minX || px > maxX) return false;
  } else {
    let a = (minX - px) / dx;
    let b = (maxX - px) / dx;
    if (a > b) {
      const s = a;
      a = b;
      b = s;
    }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t0 > t1) return false;
  }
  // Y slab
  if (Math.abs(dy) < 1e-9) {
    if (py < minY || py > maxY) return false;
  } else {
    let a = (minY - py) / dy;
    let b = (maxY - py) / dy;
    if (a > b) {
      const s = a;
      a = b;
      b = s;
    }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t0 > t1) return false;
  }
  // Z slab
  if (Math.abs(dz) < 1e-9) {
    if (pz < minZ || pz > maxZ) return false;
  } else {
    let a = (minZ - pz) / dz;
    let b = (maxZ - pz) / dz;
    if (a > b) {
      const s = a;
      a = b;
      b = s;
    }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t0 > t1) return false;
  }
  return true;
}

/**
 * Swept test of a segment against flat box lists ([minx,miny,minz,maxx,maxy,maxz]*k),
 * with the boxes expanded by padXZ / padY to approximate the moving body's radius.
 */
export function segmentHitsBoxes(
  px: number,
  py: number,
  pz: number,
  qx: number,
  qy: number,
  qz: number,
  lists: readonly number[][],
  padXZ: number,
  padY: number
): boolean {
  for (let l = 0; l < lists.length; l++) {
    const list = lists[l];
    for (let i = 0; i + 5 < list.length; i += 6) {
      if (
        segmentAABB(
          px,
          py,
          pz,
          qx,
          qy,
          qz,
          list[i] - padXZ,
          list[i + 1] - padY,
          list[i + 2] - padXZ,
          list[i + 3] + padXZ,
          list[i + 4] + padY,
          list[i + 5] + padXZ
        )
      ) {
        return true;
      }
    }
  }
  return false;
}
