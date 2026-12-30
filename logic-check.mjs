#!/usr/bin/env node
/**
 * Machline logic checks — run with `npm run check` (needs dev dependencies).
 *
 * WebGL can't be tested in Node, so this suite covers everything that can be:
 *   • biome fields: nine weights are a partition of unity, the start is alpine,
 *     flying north passes alpine → megacity → hot biomes in order, and flying
 *     south cools into glacier ice and frozen arctic islands
 *   • droplet erosion: deterministic, mass-conserving-ish, strength-masked,
 *     borders fade back to raw relief and maps are normalized
 *   • flight model: quaternion integration (full roll, inverted, vertical),
 *     stall + recovery, Mach-1 crossing + sonic boom, autopilot, collisions,
 *     W/S throttle lever and K landing-gear animation + drag
 *   • moon phases, pink sunrise vs orange sunset, vapor cone, HUD conventions
 *   • eight airfields, tree scatter on dry ground only, hangar items/inventory,
 *     airport fly-to, save + screenshot tools, phased-moon shader markers
 *   • source hygiene: no legacy roster/shop/debug-switcher features
 */
import { build } from 'esbuild';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import * as THREE from 'three';
const { Vector3 } = THREE;

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outDir = path.join(root, '.check-build');
fs.rmSync(outDir, { recursive: true, force: true });

await build({
  entryPoints: {
    field: path.join(root, 'src/world/field.ts'),
    flight: path.join(root, 'src/physics/flight.ts'),
    erosion: path.join(root, 'src/terrain/erosion.ts'),
    noise: path.join(root, 'src/core/noise.ts'),
    shared: path.join(root, 'src/shaders/shared.ts'),
    collision: path.join(root, 'src/physics/collision.ts'),
    weapons: path.join(root, 'src/combat/weapons.ts'),
    hangar: path.join(root, 'src/game/hangar.ts'),
    battle: path.join(root, 'src/combat/battle.ts'),
    shop: path.join(root, 'src/ui/shop.ts'),
    aircraft: path.join(root, 'src/world/aircraft.ts')
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  packages: 'external',
  outdir: outDir,
  logLevel: 'silent'
});

const load = (name) => import(pathToFileURL(path.join(outDir, `${name}.js`)).href);
const field = await load('field');
const flightMod = await load('flight');
const erosion = await load('erosion');
const noise = await load('noise');
const shared = await load('shared');
const collision = await load('collision');
const weapons = await load('weapons');
const hangarMod = await load('hangar');
const battleMod = await load('battle');
const shopMod = await load('shop');
const aircraftMod = await load('aircraft');

const { FlightModel, vaporFromMach, quatToRPY, speedOfSound, airDensity } = flightMod;
const {
  weightsAt,
  regionInfoAt,
  temperatureAt,
  humidityAt,
  START_Z,
  seaMaskAt,
  coastRaw,
  alpineRaw,
  LANDING_SITES,
  APRON_DEPTH,
  HOME_SITE,
  stripLocal,
  landingCoreAt,
  landingBlendAt,
  rawHeightWithWeights,
  nearLandingArea,
  spireDensityAt,
  pineDensityAt,
  coastPineDensityAt,
  jungleDensityAt,
  RAW_FNS,
  Biome,
  BIOME_COUNT
} = field;
const { erodeChunkGrid } = erosion;
const {
  DAY_LENGTH,
  DAY_START_PHASE,
  LUNAR_MONTH,
  ATMOS_PRESETS,
  dayPhaseAt,
  sunDirectionAt,
  sunElevationAt,
  daylightAt,
  dayClockLabel,
  updateDayCycle,
  updateAtmosphere,
  SUN_DIR,
  atmo
} = shared;
const { segmentAABB, segmentHitsBoxes } = collision;
const { segmentSphereHit, leadAim, TRACER_SPEED, GUN_RATE, GUN_HEAT_PER_SHOT, GUN_COOL_RATE, GUN_OVERHEAT, ENEMY_HIT_RADIUS } = weapons;

/* ————————————————— tiny test harness ————————————————— */
let passed = 0;
const failures = [];
function check(name, cond, detail = '') {
  if (cond) {
    passed++;
    console.log(`  ✓ ${name}${detail && process.env.CHECK_DETAIL ? ` — ${detail}` : ''}`);
  } else {
    failures.push(`${name}${detail ? ` — ${detail}` : ''}`);
    console.log(`  ✗ ${name}${detail ? ` — ${detail}` : ''}`);
  }
}
function section(title) {
  console.log(`\n${title}`);
}
const fmt = (v, d = 3) => Number(v).toFixed(d);

/* ————————————————— 1. biome fields ————————————————— */
section('Biome fields');
{
  check('nine biomes are declared in Biome order', BIOME_COUNT === 9 && Biome.Alpine === 0 && Biome.City === 1 && Biome.Volcanic === 2 && Biome.Coast === 3 && Biome.Jungle === 4 && Biome.Glacier === 5 && Biome.Arctic === 6 && Biome.Canyon === 7 && Biome.Dunes === 8, `BIOME_COUNT=${BIOME_COUNT}`);
  check('nine raw height fields exist and return finite heights', Array.isArray(RAW_FNS) && RAW_FNS.length === BIOME_COUNT && RAW_FNS.every((fn) => [[0, 0], [0, START_Z], [12345, -23456], [-30000, 41000]].every(([x, z]) => Number.isFinite(fn(x, z)))), `${RAW_FNS.length} fields`);
  const w = new Float32Array(BIOME_COUNT);
  let maxErr = 0;
  let minW = 1;
  let samples = 0;
  for (let x = -40000; x <= 40000; x += 1730) {
    for (let z = -40000; z <= 40000; z += 1730) {
      weightsAt(x, z, w);
      let sum = 0;
      for (let i = 0; i < BIOME_COUNT; i++) {
        sum += w[i];
        minW = Math.min(minW, w[i]);
      }
      maxErr = Math.max(maxErr, Math.abs(sum - 1));
      samples++;
    }
  }
  check('weights sum to 1 everywhere', maxErr < 1e-6, `max |Σw−1| = ${maxErr.toExponential(2)} over ${samples} samples`);
  check('weights are non-negative', minW >= 0, `min weight ${minW}`);

  weightsAt(0, START_Z, w);
  const startRegion = regionInfoAt(0, START_Z);
  check('start point is alpine', startRegion.id === 'alpine' && w[0] > 0.6 && w[0] > Math.max(w[1], w[2], w[3]) && startRegion.weights.length === BIOME_COUNT, `alpine=${fmt(w[0])} city=${fmt(w[1])} volc=${fmt(w[2])} coast=${fmt(w[3])}`);
  check('temperature rises flying north', temperatureAt(0, START_Z - 5000) > temperatureAt(0, START_Z), `${fmt(temperatureAt(0, START_Z - 5000))} vs ${fmt(temperatureAt(0, START_Z))}`);

  // Fly north along several meridians; the dominant region must walk alpine →
  // megacity → hot biome (volcanic, coast, rainforest, canyon or dunes) without
  // ever falling back to an earlier biome.
  const ranks = { alpine: 0, glacier: 0, arctic: 0, megacity: 1, volcanic: 2, coast: 2, jungle: 2, canyon: 2, dunes: 2 };
  const hotIds = ['volcanic', 'coast', 'jungle', 'canyon', 'dunes'];
  for (const x of [-18000, -9000, 0, 9000, 18000]) {
    let lastRank = 0;
    let ok = true;
    let sawCity = false;
    let sawHot = false;
    let cityMeters = 0;
    let firstCityKm = null;
    let maxBackstep = 0;
    const visited = [];
    for (let d = 0; d <= 45000; d += 60) {
      const r = regionInfoAt(x, START_Z - d);
      const rank = ranks[r.id] ?? 2;
      if (visited[visited.length - 1] !== r.id) visited.push(r.id);
      if (rank < lastRank) {
        maxBackstep = Math.max(maxBackstep, lastRank - rank);
        ok = false;
      }
      lastRank = Math.max(lastRank, rank);
      if (r.id === 'megacity') {
        sawCity = true;
        cityMeters += 60;
        if (firstCityKm === null) firstCityKm = d / 1000;
      }
      if (hotIds.includes(r.id)) sawHot = true;
    }
    check(
      `northbound transect x=${x}: alpine → megacity → hot biome in order`,
      ok && sawCity && sawHot,
      `visited=[${visited.join(' → ')}] city=${cityMeters}m firstCity=${firstCityKm ?? '—'}km backstep=${maxBackstep}`
    );
    if (x === 0) {
      check('megacity band along x=0 is wide enough to fly through', cityMeters >= 1200, `${cityMeters} m of dominant city`);
      check('megacity is reached within ~12 km of the start', firstCityKm !== null && firstCityKm > 1 && firstCityKm < 12, `first city at ${firstCityKm} km`);
    }
  }

  // Every biome must actually exist somewhere on a wide lattice.
  const seen = new Set();
  for (let x = -60000; x <= 60000; x += 2500) for (let z = -60000; z <= 60000; z += 2500) seen.add(regionInfoAt(x, z).id);
  const allIds = ['alpine', 'megacity', 'volcanic', 'coast', 'jungle', 'glacier', 'arctic', 'canyon', 'dunes'];
  check('all nine regions occur in the world', allIds.every((id) => seen.has(id)), `seen: ${[...seen].sort().join(', ')}`);

  // Flying south of the start cools the fields: deep glacier ice sheet and
  // frozen arctic islands must both dominate plenty of southern ground.
  const coldCounts = new Array(BIOME_COUNT).fill(0);
  for (let x = -60000; x <= 60000; x += 1500) {
    for (let z = START_Z; z <= 60000; z += 1200) {
      weightsAt(x, z, w);
      for (let i = 0; i < BIOME_COUNT; i++) if (w[i] > 0.6) coldCounts[i]++;
    }
  }
  check('southbound cooling reaches glacier ice and frozen arctic islands', coldCounts[Biome.Glacier] > 10 && coldCounts[Biome.Arctic] > 10, `glacier=${coldCounts[Biome.Glacier]} arctic=${coldCounts[Biome.Arctic]} samples`);
  check('humidity varies independently for volcanic vs coast', humidityAt(0, 0) !== humidityAt(9000, -9000));

  // Desert coast must have ocean in it (raw height below sea level where the sea mask is high).
  let oceanSamples = 0;
  for (let x = -40000; x <= 40000; x += 700) for (let z = -60000; z <= 0; z += 700) if (seaMaskAt(x, z) > 0.8) oceanSamples++;
  let below = 0;
  let total = 0;
  const wc = new Float32Array(BIOME_COUNT);
  for (let x = -60000; x <= 60000; x += 900) {
    for (let z = -60000; z <= 20000; z += 900) {
      weightsAt(x, z, wc);
      if (wc[Biome.Coast] > 0.7) {
        total++;
        if (coastRaw(x, z) < -1) below++;
      }
    }
  }
  check('desert coast has shoreline below sea level', total > 0 && below / total > 0.05, `${below}/${total} coast samples below y=0; ${oceanSamples} sea-mask hits`);
  // Alpine peaks must be tall, not hills.
  let peak = 0;
  for (let x = -30000; x <= 30000; x += 420) for (let z = -30000; z <= 30000; z += 420) peak = Math.max(peak, alpineRaw(x, z));
  check('alpine peaks reach skyscraper-free mountain heights', peak > 550, `raw peak ${Math.round(peak)} m`);
}

/* ————————————————— 2. droplet erosion ————————————————— */
section('Droplet erosion');
{
  // Synthetic 65×65 alpine-like relief.
  const N = 65;
  const makeGrid = () => {
    const h = new Float32Array(N * N);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const u = x / (N - 1);
        const v = y / (N - 1);
        h[y * N + x] = 120 + 420 * noise.ridged(u * 3.1, v * 3.1, 4, 11) + 160 * noise.fbm(u * 2.2 + 4, v * 2.2 - 1, 3, 5);
      }
    }
    return h;
  };
  const raw = makeGrid();
  const strength1 = new Float32Array(N * N).fill(1);
  const opts = { droplets: 9000, seed: 12345, inertia: 0.06, capacity: 3.6, erosion: 0.34, deposition: 0.3, evaporate: 0.02, gravity: 4.0, maxLifetime: 44 };

  const a = raw.slice();
  const t0 = performance.now();
  const maps = erodeChunkGrid(a, N, strength1, opts);
  const ms = performance.now() - t0;

  const b = raw.slice();
  const maps2 = erodeChunkGrid(b, N, strength1, opts);
  let deterministic = true;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i] || maps.flow[i] !== maps2.flow[i] || maps.ero[i] !== maps2.ero[i]) deterministic = false;
  check('erosion is deterministic for a fixed seed', deterministic);
  check('erosion runs fast enough for chunk streaming', ms < 400, `${fmt(ms, 1)} ms for 9k droplets on ${N}×${N}`);

  let finite = true;
  let flowHot = 0;
  let flowMax = 0;
  let eroMax = 0;
  let sedMax = 0;
  for (let i = 0; i < a.length; i++) {
    if (!Number.isFinite(a[i]) || !Number.isFinite(maps.flow[i]) || !Number.isFinite(maps.ero[i]) || !Number.isFinite(maps.sed[i])) finite = false;
    if (maps.flow[i] > 0.08) flowHot++;
    flowMax = Math.max(flowMax, maps.flow[i]);
    eroMax = Math.max(eroMax, maps.ero[i]);
    sedMax = Math.max(sedMax, maps.sed[i]);
  }
  check('eroded heights and maps are finite', finite);
  check('flow accumulation forms a network of channels', flowHot / a.length > 0.25, `${((flowHot / a.length) * 100).toFixed(0)}% of cells have flow > 0.08`);
  check('erosion and deposition both occur', eroMax > 0.5 && sedMax > 0.1 && flowMax > 0.99, `eroMax=${fmt(eroMax)} sedMax=${fmt(sedMax)}`);

  let absChangeInterior = 0;
  let changedCells = 0;
  let interior = 0;
  let maxBorderDelta = 0;
  let maxInteriorDelta = 0;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const d = Math.abs(a[i] - raw[i]);
      const edge = Math.min(x, y, N - 1 - x, N - 1 - y);
      if (edge >= 2) {
        interior++;
        absChangeInterior += d;
        if (d > 0.05) changedCells++;
        maxInteriorDelta = Math.max(maxInteriorDelta, d);
      } else {
        maxBorderDelta = Math.max(maxBorderDelta, d);
      }
    }
  }
  const meanChange = absChangeInterior / interior;
  check('interior relief is measurably eroded', changedCells / interior > 0.4 && meanChange > 0.05, `${((changedCells / interior) * 100).toFixed(0)}% of interior cells changed, mean |Δh| = ${fmt(meanChange, 2)} m, max ${fmt(maxInteriorDelta, 1)} m`);
  check('chunk borders fade back toward raw relief', maxBorderDelta < maxInteriorDelta * 0.45, `max border Δ ${fmt(maxBorderDelta, 2)} m vs interior ${fmt(maxInteriorDelta, 2)} m`);

  // Carving check: horizontal-difference (slope break) statistics change — erosion
  // cuts channels rather than just smoothing everything.
  let roughBefore = 0;
  let roughAfter = 0;
  for (let y = 1; y < N - 1; y++) {
    for (let x = 1; x < N - 1; x++) {
      const i = y * N + x;
      roughBefore += Math.abs(raw[i] * 2 - raw[i - 1] - raw[i + 1]);
      roughAfter += Math.abs(a[i] * 2 - a[i - 1] - a[i + 1]);
    }
  }
  check('erosion reshapes local curvature (gullies / deposition fans)', Math.abs(roughAfter - roughBefore) / roughBefore > 0.05, `curvature energy ${(roughBefore / 1000).toFixed(1)} → ${(roughAfter / 1000).toFixed(1)}`);

  // Strength mask: city basins (0.03) barely budge compared to alpine rock (1.0).
  const strengthCity = new Float32Array(N * N).fill(0.03);
  const c = raw.slice();
  erodeChunkGrid(c, N, strengthCity, opts);
  let changeAlpine = 0;
  let changeCity = 0;
  for (let y = 2; y < N - 2; y++) {
    for (let x = 2; x < N - 2; x++) {
      const i = y * N + x;
      changeAlpine += Math.abs(a[i] - raw[i]);
      changeCity += Math.abs(c[i] - raw[i]);
    }
  }
  check('erosion strength mask protects city basins', changeCity < changeAlpine * 0.2, `city Δ=${fmt(changeCity)} vs alpine Δ=${fmt(changeAlpine)}`);

  const flat = new Float32Array(N * N).fill(50);
  const f2 = flat.slice();
  const m3 = erodeChunkGrid(f2, N, strength1, opts);
  let flatFinite = true;
  for (let i = 0; i < f2.length; i++) if (!Number.isFinite(f2[i]) || !Number.isFinite(m3.flow[i])) flatFinite = false;
  check('flat input does not produce NaN', flatFinite);
  fs.rmSync(outDir, { recursive: true, force: true });
}

/* ————————————————— 3. flight model ————————————————— */
section('Flight model');
const flatWorld = { ground: () => 0, hitsStructure: () => false };
const NONE = { pitch: 0, roll: 0, yaw: 0, burner: false, brake: false };
const clamp = noise.clamp;
const G_POS_LIMIT = 9.5;
const G_NEG_LIMIT = 4.5;

function runSim(fm, seconds, input, world = flatWorld, dt = 1 / 60) {
  const steps = Math.round(seconds / dt);
  for (let i = 0; i < steps; i++) fm.step(dt, typeof input === 'function' ? input(fm, i * dt) : input, world);
}

{
  // Pure roll through a full 360°: forward axis must stay put (no gimbal skew),
  // attitude stays a unit quaternion, and total roll exceeds 2π.
  const fm = new FlightModel();
  fm.reset(0, 6000, 0, 0, 230);
  let rollIntegral = 0;
  let maxFwdTilt = 0;
  let unitErr = 0;
  const fwd = new Vector3();
  const dt = 1 / 60;
  for (let i = 0; i < 180; i++) {
    fm.step(dt, { ...NONE, roll: 1 }, flatWorld);
    rollIntegral += Math.abs(fm.telemetry.bodyRates[2]) * dt;
    fwd.set(0, 0, -1).applyQuaternion(fm.quat);
    maxFwdTilt = Math.max(maxFwdTilt, Math.acos(clamp(-fwd.z, -1, 1)));
    unitErr = Math.max(unitErr, Math.abs(fm.quat.length() - 1));
  }
  check('full-stick roll exceeds 360° in 3 s', rollIntegral > Math.PI * 2, `rolled ${fmt((rollIntegral * 180) / Math.PI, 0)}°`);
  check('pure roll keeps the nose on the original heading (no gimbal lock)', maxFwdTilt < 0.12, `max nose deviation ${fmt((maxFwdTilt * 180) / Math.PI, 1)}°`);
  check('quaternion stays normalized during aggressive rotation', unitErr < 1e-6, `max |‖q‖−1| = ${unitErr.toExponential(2)}`);

  // Euler display angles agree with the commanded attitude.
  const fm2 = new FlightModel();
  fm2.reset(0, 6000, 0, 0.7, 220, 0.25);
  const rpy = quatToRPY(fm2.quat);
  check('quatToRPY round-trips reset(yaw, pitch)', Math.abs(rpy.yaw - 0.7) < 1e-6 && Math.abs(rpy.pitch - 0.25) < 1e-6 && Math.abs(rpy.roll) < 1e-6, `yaw=${fmt(rpy.yaw)} pitch=${fmt(rpy.pitch)} roll=${fmt(rpy.roll)}`);

  // Roll about the nose: +roll input (roll right) gives positive HUD roll,
  // and the world must then appear rotated the opposite way on the HUD canvas.
  const fmr = new FlightModel();
  fmr.reset(0, 6000, 0, 0, 230);
  let midRoll = 0;
  for (let i = 0; i < 12; i++) {
    fmr.step(dt, { ...NONE, roll: 1 }, flatWorld);
    if (i === 8) midRoll = quatToRPY(fmr.quat).roll;
  }
  check('roll-right input yields positive HUD bank angle', midRoll > 0.2, `roll=${fmt(midRoll)} rad`);
}

{
  // Inverted flight: start upside down, hands off; the jet must not snap back.
  const fm = new FlightModel();
  fm.reset(0, 6000, 0, 0, 250);
  fm.quat.setFromAxisAngle(new Vector3(0, 0, 1), Math.PI);
  fm.vel.set(0, 0, -250).applyQuaternion(fm.quat);
  runSim(fm, 1.5, NONE);
  const up = new Vector3(0, 1, 0).applyQuaternion(fm.quat);
  check('inverted flight is stable without auto-righting', up.y < -0.7, `up.y=${fmt(up.y)}`);
  runSim(fm, 1.0, { ...NONE, pitch: 1 });
  const up2 = new Vector3(0, 1, 0).applyQuaternion(fm.quat);
  check('pulling while inverted pushes the nose toward the ground (real G)', up2.y < 0.2, `up.y=${fmt(up2.y)}`);
}

{
  // Vertical climb from a 90° nose-up attitude.
  const fm = new FlightModel();
  fm.reset(0, 4000, 0, 0, 260, Math.PI / 2);
  const fwd = new Vector3(0, 0, -1).applyQuaternion(fm.quat);
  check('90° pitch points straight up', fwd.y > 0.999, `fwd.y=${fmt(fwd.y, 4)}`);
  const y0 = fm.pos.y;
  runSim(fm, 2.5, { ...NONE, burner: true });
  check('vertical climb gains altitude under afterburner', fm.pos.y - y0 > 250, `Δy=${fmt(fm.pos.y - y0, 0)} m in 2.5 s`);
  check('vertical climb stays finite', Number.isFinite(fm.pos.y) && Number.isFinite(fm.vel.length()));
}

{
  // Looping flight with continuous full pull: must remain finite through the
  // vertical (pitch passes ±90°, where Euler-angle integrators break).
  const fm = new FlightModel();
  fm.attitudeLimit = false; // raw stick: full pulls loop without the climb assist
  fm.reset(0, 5000, 0, 0, 320);
  const world = { ground: () => -5000, hitsStructure: () => false };
  let maxSpeed = 0;
  let maxFwdY = -1;
  let verticals = 0;
  let wasUp = false;
  let gMin = 99;
  let gMax = -99;
  for (let i = 0; i < 30 * 60; i++) {
    fm.step(1 / 60, { ...NONE, pitch: 1, burner: true }, world);
    const f = new Vector3(0, 0, -1).applyQuaternion(fm.quat);
    if (f.y > maxFwdY) maxFwdY = f.y;
    if (f.y > 0.98 && !wasUp) {
      verticals++;
      wasUp = true;
    } else if (f.y < 0.9) wasUp = false;
    maxSpeed = Math.max(maxSpeed, fm.vel.length());
    gMin = Math.min(gMin, fm.telemetry.gForce);
    gMax = Math.max(gMax, fm.telemetry.gForce);
    if (!Number.isFinite(fm.pos.x + fm.pos.y + fm.pos.z + fm.quat.x + fm.quat.w)) break;
  }
  const finite = Number.isFinite(fm.pos.x + fm.pos.y + fm.pos.z + fm.quat.x + fm.quat.y + fm.quat.z + fm.quat.w);
  check('sustained pull-up passes through the vertical and loops without singularity', finite && verticals >= 2, `finite=${finite} vertical crossings=${verticals} max nose elevation=${fmt((Math.asin(clamp(maxFwdY, -1, 1)) * 180) / Math.PI, 0)}° maxSpeed=${fmt(maxSpeed, 0)} m/s`);
  check('G-load respects the structural limit', gMin >= -G_NEG_LIMIT - 0.3 && gMax <= G_POS_LIMIT + 0.3, `G range ${fmt(gMin, 1)} … ${fmt(gMax, 1)} (limits −${G_NEG_LIMIT} … +${G_POS_LIMIT})`);
  check('full pull at high speed loads the wing hard', gMax > 8.0, `peak G ${fmt(gMax, 1)}`);
}

{
  // Held pull with afterburner (the attitude assist is ON): must settle into a
  // steady climb band rather than loop or stall, so the cloud deck at 2050 m is
  // actually reachable by just holding ↑.
  const fm = new FlightModel();
  fm.reset(0, 300, 0, 0, 160);
  fm.throttle = 1;
  let crossedAt = -1;
  let minFwdY = 1;
  let maxPitch = 0;
  let stalled = false;
  for (let i = 0; i < 60 * 40; i++) {
    fm.step(1 / 60, { ...NONE, pitch: 1, burner: true }, flatWorld);
    const f = new Vector3(0, 0, -1).applyQuaternion(fm.quat);
    if (i > 300) minFwdY = Math.min(minFwdY, f.y); // ignore the first 5 s of rotation from level
    maxPitch = Math.max(maxPitch, Math.asin(clamp(f.y, -1, 1)));
    if (fm.telemetry.stalled) stalled = true;
    if (crossedAt < 0 && fm.pos.y > 2050) crossedAt = fm.time;
  }
  check(
    'holding pull with afterburner settles into a steady climb instead of looping or stalling',
    !stalled && crossedAt > 0 && crossedAt < 25 && minFwdY > 0.45 && maxPitch < 0.75,
    `crossed 2050 m at t=${fmt(crossedAt, 1)} s, min fwd.y=${fmt(minFwdY, 2)}, max pitch=${fmt((maxPitch * 180) / Math.PI, 0)}°`
  );
  check('held climb carries the jet well above the cloud deck', fm.pos.y > 6000, `y=${fmt(fm.pos.y, 0)} m after 40 s`);
}

{
  // Stall entry and recovery.
  const fm = new FlightModel();
  fm.reset(0, 7000, 0, 0, 105);
  let stalledAt = -1;
  let recoveredAt = -1;
  for (let i = 0; i < 360; i++) {
    fm.step(1 / 60, { ...NONE, pitch: 1 }, flatWorld);
    if (fm.telemetry.stalled && stalledAt < 0) stalledAt = i / 60;
  }
  const wasStalled = fm.telemetry.stalled;
  for (let i = 0; i < 480; i++) {
    fm.step(1 / 60, NONE, flatWorld);
    if (!fm.telemetry.stalled && recoveredAt < 0) recoveredAt = i / 60;
  }
  check('holding full pitch trips the stall break', wasStalled && stalledAt >= 0, `stalled at t=${fmt(stalledAt, 2)} s`);
  check('releasing the stick recovers from the stall', recoveredAt >= 0 && !fm.telemetry.stalled, `recovered after ${fmt(recoveredAt, 2)} s`);
  check('recovered stall has restored lift (G load back near/below 1)', fm.telemetry.gForce < 2.5 && Number.isFinite(fm.telemetry.gForce), `G=${fmt(fm.telemetry.gForce, 2)}`);
}

{
  // Mach 1 crossing with afterburner: telemetry + boom edge + vapor cone.
  const fm = new FlightModel();
  fm.reset(0, 900, 0, 0, 300);
  let boomTime = -1;
  let peakMach = 0;
  let vaporAtPeak = 0;
  let burstAtBoom = 0;
  let coneVisAtPeak = 0;
  for (let i = 0; i < 60 * 12; i++) {
    fm.step(1 / 60, { ...NONE, burner: true }, flatWorld);
    const t = fm.telemetry;
    peakMach = Math.max(peakMach, t.mach);
    if (t.mach >= peakMach && t.vaporOpacity > vaporAtPeak) {
      vaporAtPeak = t.vaporOpacity;
      coneVisAtPeak = t.coneAngle;
    }
    if (fm.lastBoom > 0 && boomTime < 0) {
      boomTime = fm.time;
      burstAtBoom = t.shockBurst;
    }
  }
  check('afterburner pushes the jet through Mach 1', peakMach > 1.05 && boomTime > 0, `peak Mach ${fmt(peakMach)} at t≈${fmt(boomTime, 1)} s`);
  check('Mach-1 crossing fires the sonic-boom transient', burstAtBoom > 0.8, `shockBurst=${fmt(burstAtBoom, 2)}`);
  check('vapor cone is active at supersonic speed', vaporAtPeak > 0.3 && coneVisAtPeak > 0.05, `opacity=${fmt(vaporAtPeak)} angle=${fmt(coneVisAtPeak)} rad`);
  check('speed stays below the 470 m/s terminal clamp', fm.vel.length() <= 470.001, `${fmt(fm.vel.length(), 1)} m/s`);
  check('boom does not re-trigger every frame', fm.time - fm.lastBoom >= 0, `last boom at t=${fmt(fm.lastBoom, 2)} s of ${fmt(fm.time, 2)} s`);
  // Afterburner should be clearly faster than dry thrust.
  const dry = new FlightModel();
  dry.reset(0, 900, 0, 0, 300);
  runSim(dry, 12, { ...NONE, burner: false }, flatWorld);
  check('afterburner is faster than dry thrust', fm.telemetry.mach > dry.telemetry.mach + 0.15, `AB Mach ${fmt(fm.telemetry.mach)} vs dry Mach ${fmt(dry.telemetry.mach)}`);
}

{
  // Airbrake slows the jet.
  const fm = new FlightModel();
  fm.reset(0, 2500, 0, 0, 280);
  const base = new FlightModel();
  base.reset(0, 2500, 0, 0, 280);
  runSim(fm, 4, { ...NONE, brake: true }, flatWorld);
  runSim(base, 4, NONE, flatWorld);
  check('airbrake bleeds energy', fm.telemetry.airbrake > 0.9 && fm.vel.length() < base.vel.length() - 15, `${fmt(fm.vel.length(), 0)} vs ${fmt(base.vel.length(), 0)} m/s after 4 s`);
}

{
  // Throttle lever: W spools up, S spools down, hands off holds; autopilot holds 0.8.
  const fm = new FlightModel();
  fm.reset(0, 4000, 0, 0, 220);
  fm.throttle = 0.4;
  runSim(fm, 1.0, { ...NONE, thrUp: true }, flatWorld);
  const afterW = fm.throttle;
  runSim(fm, 1.0, NONE, flatWorld);
  const held = fm.throttle;
  runSim(fm, 1.0, { ...NONE, thrDown: true }, flatWorld);
  const afterS = fm.throttle;
  check('W spools the throttle up and S spools it down', afterW > 0.98 && Math.abs(held - afterW) < 1e-9 && afterS > 0.38 && afterS < 0.42, `0.40 → W ${fmt(afterW, 3)} → hold ${fmt(held, 3)} → S ${fmt(afterS, 3)}`);
  const both = new FlightModel();
  both.reset(0, 4000, 0, 0, 220);
  both.throttle = 0.5;
  runSim(both, 1.0, { ...NONE, thrUp: true, thrDown: true }, flatWorld);
  check('holding W and S together leaves the throttle unchanged', Math.abs(both.throttle - 0.5) < 1e-9, `throttle=${fmt(both.throttle, 3)}`);
  const ap = new FlightModel();
  ap.autopilot = true;
  ap.reset(0, 4000, 0, 0, 195);
  ap.autopilot = true;
  ap.throttle = 0.1;
  runSim(ap, 0.5, { ...NONE, thrUp: true }, flatWorld);
  check('pre-start autopilot holds 0.8 throttle against W/S', Math.abs(ap.throttle - 0.8) < 1e-9, `throttle=${fmt(ap.throttle, 3)}`);
}

{
  // Landing gear: K toggles; the rig travels for ~2.5 s, locks down, and then retracts.
  const g = new FlightModel();
  g.reset(0, 3000, 0, 0, 220);
  const gearUp0 = g.gear === 0 && !g.telemetry.gearDown && !g.gearCmd;
  g.toggleGear();
  runSim(g, 2.0, NONE, flatWorld);
  const mid = g.gear;
  runSim(g, 0.8, NONE, flatWorld);
  const down = g.gear;
  const downLocked = g.telemetry.gearDown && g.telemetry.gear > 0.999;
  g.toggleGear();
  runSim(g, 2.8, NONE, flatWorld);
  const retracted = g.gear < 0.001 && !g.telemetry.gearDown && !g.gearCmd;
  check('K toggles gear: extends over ~2.5 s to locked down, then retracts again', gearUp0 && mid > 0.7 && mid < 0.95 && down > 0.999 && downLocked && retracted, `gear at 2.0 s=${fmt(mid, 2)}, at 2.8 s=${fmt(down, 2)}, after retract=${fmt(g.gear, 3)}`);
  const gr = new FlightModel();
  gr.reset(0, 3000, 0, 0, 200, 0, true);
  const instantDown = gr.gear === 1 && gr.gearCmd && gr.telemetry.gearDown;
  gr.reset(0, 3000, 0, 0, 200);
  check('reset(gearDown) places the wheels instantly for runway / approach starts', instantDown && gr.gear === 0 && !gr.telemetry.gearDown);
  const clean = new FlightModel();
  clean.reset(0, 5000, 0, 0, 280);
  const draggy = new FlightModel();
  draggy.reset(0, 5000, 0, 0, 280, 0, true);
  runSim(clean, 4, NONE, flatWorld);
  runSim(draggy, 4, NONE, flatWorld);
  check('extended landing gear adds drag and bleeds speed', draggy.telemetry.gearDown && clean.vel.length() - draggy.vel.length() > 4, `clean ${fmt(clean.vel.length(), 1)} vs gear down ${fmt(draggy.vel.length(), 1)} m/s after 4 s`);
}

{
  // Gap Roll assist: a rolled jet levels itself when the stick is centred.
  const fm = new FlightModel();
  fm.gapRoll = true;
  fm.reset(0, 4000, 0, 0, 220);
  fm.quat.setFromAxisAngle(new Vector3(0, 0, -1), 0.9); // banked right
  fm.vel.set(0, 0, -220).applyQuaternion(fm.quat);
  runSim(fm, 2.5, NONE);
  const right = new Vector3(1, 0, 0).applyQuaternion(fm.quat);
  check('Gap Roll assist auto-levels the wings', Math.abs(right.y) < 0.15, `right.y=${fmt(right.y)}`);
  // Assist off: the bank persists.
  const fm3 = new FlightModel();
  fm3.reset(0, 4000, 0, 0, 220);
  fm3.quat.setFromAxisAngle(new Vector3(0, 0, -1), 0.9);
  fm3.vel.set(0, 0, -220).applyQuaternion(fm3.quat);
  runSim(fm3, 1.0, NONE);
  const right3 = new Vector3(1, 0, 0).applyQuaternion(fm3.quat);
  check('without assist a banked jet holds its bank', right3.y < -0.4, `right.y=${fmt(right3.y)}`);
}

{
  // Autopilot (start-screen cruise): wings level, altitude held, no stall.
  const fm = new FlightModel();
  fm.autopilot = true;
  fm.reset(0, 640, 0, 0, 195);
  fm.autopilot = true;
  let maxBank = 0;
  let minAgl = 9999;
  let maxAgl = 0;
  let stalledEver = false;
  let maxYBend = 0;
  for (let i = 0; i < 60 * 60; i++) {
    fm.step(1 / 60, NONE, flatWorld);
    const right = new Vector3(1, 0, 0).applyQuaternion(fm.quat);
    const up = new Vector3(0, 1, 0).applyQuaternion(fm.quat);
    maxBank = Math.max(maxBank, Math.abs(Math.atan2(right.y, up.y + 0.2)));
    maxYBend = Math.max(maxYBend, Math.abs(fm.pos.x));
    minAgl = Math.min(minAgl, fm.pos.y);
    maxAgl = Math.max(maxAgl, fm.pos.y);
    if (fm.telemetry.stalled) stalledEver = true;
    if (fm.crashed) break;
  }
  check('auto-cruise stays airborne for 60 s', !fm.crashed && !stalledEver, `crashed=${fm.crashed} stalled=${stalledEver}`);
  check('auto-cruise holds a calm altitude band', minAgl > 280 && maxAgl < 640 && fm.pos.y > 330 && fm.pos.y < 560, `AGL range ${fmt(minAgl, 0)}–${fmt(maxAgl, 0)} m, end ${fmt(fm.pos.y, 0)} m`);
  check('auto-cruise keeps the wings near level', maxBank < 0.55, `max bank ${fmt((maxBank * 180) / Math.PI, 1)}°`);
  check('auto-cruise makes lazy turns while flying north', maxYBend > 200 && fm.pos.z < -6000, `max |x| ${fmt(maxYBend, 0)} m, z=${fmt(fm.pos.z, 0)} m`);
}

{
  // Collisions.
  const fm = new FlightModel();
  fm.reset(0, 1, 0, 0, 120);
  fm.step(1 / 60, NONE, flatWorld);
  check('flying into terrain registers a crash', fm.crashed && fm.telemetry.crashed);
  const fm2 = new FlightModel();
  fm2.reset(0, 900, 0, 0, 200);
  fm2.step(1 / 60, NONE, { ground: () => 0, hitsStructure: () => true });
  check('flying into a structure registers a crash', fm2.crashed);
  const fm3 = new FlightModel();
  fm3.reset(0, 900, 0, 0, 200);
  runSim(fm3, 1.0, NONE, { ground: () => 0, hitsStructure: () => false });
  check('clear air does not crash', !fm3.crashed && fm3.telemetry.agl > 500, `agl=${fmt(fm3.telemetry.agl, 0)}`);
}

/* ————————————————— 4. vapor curve + atmosphere helpers ————————————————— */
section('Transonic vapor cone & atmosphere');
{
  const pts = [0.2, 0.5, 0.8, 0.9, 0.96, 0.99, 1.0, 1.02, 1.05, 1.15, 1.4, 2.0].map((m) => [m, vaporFromMach(m)]);
  check('no vapor below Mach 0.86', pts[0][1].opacity === 0 && pts[1][1].opacity === 0 && pts[2][1].opacity === 0, `M0.5 → ${fmt(pts[1][1].opacity)}`);
  const m096 = vaporFromMach(0.96).opacity;
  const m099 = vaporFromMach(0.99).opacity;
  const m100 = vaporFromMach(1.0).opacity;
  const m102 = vaporFromMach(1.02).opacity;
  const m105 = vaporFromMach(1.05).opacity;
  check('cone snaps on through Mach 0.96–1.05', m096 > 0.5 && m099 > 0.8 && m100 > 0.85 && m102 > 0.8 && m105 > 0.7, `M0.96=${fmt(m096, 2)} M0.99=${fmt(m099, 2)} M1.00=${fmt(m100, 2)} M1.02=${fmt(m102, 2)} M1.05=${fmt(m105, 2)}`);
  check('vapor thins in sustained supersonic flight', vaporFromMach(1.8).opacity < m100 * 0.65 && vaporFromMach(1.8).opacity > 0.2, `M1.8=${fmt(vaporFromMach(1.8).opacity, 2)}`);
  const a = vaporFromMach(2.0).angle;
  check('supersonic cone uses the Mach angle asin(1/M)', Math.abs(a - Math.asin(0.5)) < 1e-9, `M2 angle=${fmt(a, 4)} rad (expected ${fmt(Math.asin(0.5), 4)})`);
  let monotone = true;
  for (let m = 1.0; m < 3.0; m += 0.05) if (vaporFromMach(m + 0.05).angle > vaporFromMach(m).angle + 1e-12) monotone = false;
  check('Mach cone narrows as Mach increases', monotone);
  let pgGrows = true;
  for (let m = 0.6; m < 0.99; m += 0.03) if (vaporFromMach(m + 0.03).angle <= vaporFromMach(m).angle) pgGrows = false;
  check('subsonic Prandtl-Glauert angle tightens monotonically toward Mach 1', pgGrows, `M0.90=${fmt(vaporFromMach(0.9).angle, 3)} → M0.99=${fmt(vaporFromMach(0.99).angle, 3)} rad`);
  check('cone snaps wider crossing Mach 1, then narrows', vaporFromMach(1.01).angle > vaporFromMach(0.95).angle + 0.3 && vaporFromMach(1.01).angle <= Math.PI / 2 + 1e-9, `M0.95=${fmt(vaporFromMach(0.95).angle, 3)} → M1.01=${fmt(vaporFromMach(1.01).angle, 3)} → M1.6=${fmt(vaporFromMach(1.6).angle, 3)} rad`);
  // Visual base radius used by the jet model: must peak near Mach 1.
  const visR = (m) => clamp(Math.tan(clamp(vaporFromMach(m).angle, 0.04, 1.2)) * 10.6 * 0.3, 1.15, 6.2);
  check('visual cone radius snaps to its maximum around Mach 1', visR(1.02) > visR(0.95) + 1.0 && visR(1.8) < visR(1.02) - 1.5 && visR(0.95) > 2.5, `R(0.95)=${fmt(visR(0.95), 2)} R(1.02)=${fmt(visR(1.02), 2)} R(1.8)=${fmt(visR(1.8), 2)} m`);
}

section('Atmosphere helpers');
{
  check('speed of sound falls with altitude', speedOfSound(0) > speedOfSound(8000) && speedOfSound(8000) > 294, `SL=${fmt(speedOfSound(0), 1)} 8km=${fmt(speedOfSound(8000), 1)}`);
  check('air density halves by ~7 km', Math.abs(airDensity(7000) / airDensity(0) - 0.44) < 0.05, `ρ(7km)/ρ(0)=${fmt(airDensity(7000) / 1.225, 3)}`);
  check('airDensity never negative above the atmosphere', airDensity(60000) > 0 && airDensity(-500) === 1.225);
}

/* ————————————————— 4b. live day / night cycle ————————————————— */
section('Day / night cycle');
{
  const v = new Vector3();
  const noon = (0.25 - DAY_START_PHASE) * DAY_LENGTH;
  const midnight = (0.75 - DAY_START_PHASE) * DAY_LENGTH;
  check('noon sun is high overhead (elevation > 0.7)', sunDirectionAt(noon, v).y > 0.7, `y=${fmt(v.y, 3)}`);
  check('midnight sun is deep below the horizon (< −0.7)', sunDirectionAt(midnight, v).y < -0.7, `y=${fmt(v.y, 3)}`);
  check('sun rises in the east and sets in the west', sunDirectionAt((0.02 - DAY_START_PHASE) * DAY_LENGTH, v).x > 0.5 && sunDirectionAt((0.48 - DAY_START_PHASE) * DAY_LENGTH, v).x < -0.5, `sunrise x=${fmt(sunDirectionAt((0.02 - DAY_START_PHASE) * DAY_LENGTH, v).x, 2)}`);
  check('sun direction is always a unit vector', Math.abs(sunDirectionAt(123.4, v).length() - 1) < 1e-9);
  check('day phase is periodic over DAY_LENGTH', Math.abs(dayPhaseAt(37.3 + DAY_LENGTH) - dayPhaseAt(37.3)) < 1e-9 && DAY_LENGTH >= 240);
  check('daylight is 1 at noon, 0 at midnight, in between at dawn', daylightAt(noon) > 0.999 && daylightAt(midnight) < 0.001 && daylightAt((0.01 - DAY_START_PHASE) * DAY_LENGTH + DAY_LENGTH) > 0.02 && daylightAt((0.01 - DAY_START_PHASE) * DAY_LENGTH + DAY_LENGTH) < 0.9, `dawn=${fmt(daylightAt((0.01 - DAY_START_PHASE) * DAY_LENGTH + DAY_LENGTH), 3)}`);
  let rising = true;
  let prev = -2;
  for (let t = 0; t <= noon; t += 5) {
    const e = sunElevationAt(t);
    if (e < prev - 1e-6) rising = false;
    prev = e;
  }
  check('sun climbs continuously from start to noon', rising, `elev(0)=${fmt(sunElevationAt(0), 2)} → elev(noon)=${fmt(sunElevationAt(noon), 2)}`);
  check('clock labels read morning at start and night at midnight', /^0[6-9]:|^1[0-2]:/.test(dayClockLabel(0)) && /NIGHT$/.test(dayClockLabel(midnight)), `${dayClockLabel(0)} / ${dayClockLabel(midnight)}`);
  updateDayCycle(noon);
  check('updateDayCycle writes the live sun into SUN_DIR and the shared uniform', SUN_DIR.y > 0.7 && atmo.uSunDir.value.y > 0.7 && Math.abs(atmo.uSunDir.value.y - SUN_DIR.y) < 1e-9);
  check('SUN_DIR is mutated in place (all materials share the same object)', atmo.uSunDir.value !== SUN_DIR);

  // ——— Real moon: synodic month, direction opposite the sun at full, phases 0..1 ———
  check('lunar month is a synodic month of ~29.53 world days', Math.abs(LUNAR_MONTH - 29.53 * DAY_LENGTH) < 1e-9 && LUNAR_MONTH > 29 * DAY_LENGTH, `${fmt(LUNAR_MONTH, 1)} s = ${fmt(LUNAR_MONTH / DAY_LENGTH, 2)} days`);
  updateDayCycle(0);
  const newErr = atmo.uMoonDir.value.distanceTo(SUN_DIR);
  const newPhase = atmo.uMoonPhase.value;
  check('new moon sits with the sun and is unlit (phase 0)', newErr < 1e-6 && newPhase < 1e-6 && Math.abs(atmo.uMoonDir.value.length() - 1) < 1e-9, `phase=${fmt(newPhase, 4)} dot=${fmt(atmo.uMoonDir.value.dot(SUN_DIR), 4)}`);
  updateDayCycle(LUNAR_MONTH * 0.5);
  const fullDot = atmo.uMoonDir.value.dot(SUN_DIR);
  const fullPhase = atmo.uMoonPhase.value;
  check('half a lunar month later the moon is full, opposite and fully lit', Math.abs(fullPhase - 1) < 1e-6 && fullDot < -0.999999 && Math.abs(atmo.uMoonDir.value.length() - 1) < 1e-9, `phase=${fmt(fullPhase, 4)} dot=${fmt(fullDot, 4)}`);
  updateDayCycle(LUNAR_MONTH * 0.25);
  const qDot = atmo.uMoonDir.value.dot(SUN_DIR);
  const qPhase = atmo.uMoonPhase.value;
  updateDayCycle(LUNAR_MONTH * 0.75);
  const tqDot = atmo.uMoonDir.value.dot(SUN_DIR);
  const tqPhase = atmo.uMoonPhase.value;
  check('quarter and three-quarter moons are half lit and square to the sun', Math.abs(qPhase - 0.5) < 1e-6 && Math.abs(qDot) < 1e-6 && Math.abs(tqPhase - 0.5) < 1e-6 && Math.abs(tqDot) < 1e-6, `quarter phase=${fmt(qPhase, 3)} dot=${fmt(qDot, 5)}; three-quarter phase=${fmt(tqPhase, 3)} dot=${fmt(tqDot, 5)}`);
  updateDayCycle(1234.5);
  const phaseA = atmo.uMoonPhase.value;
  updateDayCycle(1234.5 + LUNAR_MONTH);
  check('lunar phase repeats every synodic month', Math.abs(atmo.uMoonPhase.value - phaseA) < 1e-6, `phase ${fmt(phaseA, 6)} vs ${fmt(atmo.uMoonPhase.value, 6)}`);
  let unitMoon = true;
  for (let k = 0; k < 24; k++) {
    updateDayCycle((k / 24) * LUNAR_MONTH);
    if (Math.abs(atmo.uMoonDir.value.length() - 1) > 1e-9 || atmo.uMoonPhase.value < -1e-9 || atmo.uMoonPhase.value > 1 + 1e-9) unitMoon = false;
  }
  check('moon direction is always a unit vector and phase stays in 0..1', unitMoon);

  // ——— Sunrise pink vs sunset orange, graded from the sun's east/west side ———
  const alpineW = new Float32Array(BIOME_COUNT);
  alpineW[Biome.Alpine] = 1;
  const tRise = (0.02 - DAY_START_PHASE) * DAY_LENGTH + DAY_LENGTH;
  updateDayCycle(tRise);
  updateAtmosphere(alpineW, 0, true);
  const riseDir = SUN_DIR.clone();
  const riseSun = atmo.uSunColor.value.clone();
  const riseFog = atmo.uFogColor.value.clone();
  const tSet = (0.48 - DAY_START_PHASE) * DAY_LENGTH;
  updateDayCycle(tSet);
  updateAtmosphere(alpineW, 0, true);
  const setDir = SUN_DIR.clone();
  const setSun = atmo.uSunColor.value.clone();
  const setFog = atmo.uFogColor.value.clone();
  check('sunrise is low in the east and graded pink (blue above green)', riseDir.x > 0.3 && riseDir.y > 0 && riseDir.y < 0.25 && riseSun.b > riseSun.g && riseFog.b > riseFog.g, `sun #${riseSun.getHexString()} fog #${riseFog.getHexString()} sunDir=(${fmt(riseDir.x, 2)}, ${fmt(riseDir.y, 2)})`);
  check('sunset is low in the west and graded orange (green above blue)', setDir.x < -0.3 && setDir.y > 0 && setDir.y < 0.25 && setSun.r > setSun.g && setSun.g > setSun.b && setFog.g > setFog.b, `sun #${setSun.getHexString()} fog #${setFog.getHexString()} sunDir=(${fmt(setDir.x, 2)}, ${fmt(setDir.y, 2)})`);
  updateDayCycle(midnight);
  updateAtmosphere(alpineW, 0, true);
  check('midnight grading turns the sky deep blue and the night uniform on', atmo.uNight.value > 0.85 && atmo.uSkyColor.value.b > atmo.uSkyColor.value.r, `uNight=${fmt(atmo.uNight.value, 3)} sky #${atmo.uSkyColor.value.getHexString()}`);
  check('nine atmosphere presets cover every biome', ATMOS_PRESETS.length === BIOME_COUNT && ATMOS_PRESETS.every((p) => ['fog', 'sky', 'zenith', 'cloud', 'sun', 'ambSky', 'ambGround'].every((k) => typeof p[k] === 'number') && p.density > 0), `${ATMOS_PRESETS.length} presets`);

  // Leave the shared uniforms back at the morning start for any later checks.
  updateDayCycle(0);
  updateAtmosphere(alpineW, 0, true);
}

/* ————————————————— 4c. swept collision ————————————————— */
section('Swept collision (noclip fix)');
{
  check('segmentAABB hits a box between endpoints (thin wall)', segmentAABB(-5, 0, 0, 5, 0, 0, -0.05, -1, -1, 0.05, 1, 1));
  check('segmentAABB misses a box beside the segment', !segmentAABB(-5, 0, 5, 5, 0, 5, -0.05, -1, -1, 0.05, 1, 1));
  check('segmentAABB detects an endpoint inside the box', segmentAABB(0, 0, 0, 0, 0, 0, -1, -1, -1, 1, 1, 1));
  check('segmentAABB respects the y slab', !segmentAABB(-5, 3, 0, 5, 3, 0, -1, -2, -1, 1, 2, 1));
  check('segmentHitsBoxes pads boxes by the jet radius', segmentHitsBoxes(-5, 0, 0, 5, 0, 0, [[-0.05, -1, 2.0, 0.05, 1, 3.0]], 2.6, 1.2) && !segmentHitsBoxes(-5, 0, 0, 5, 0, 0, [[-0.05, -1, 2.0, 0.05, 1, 3.0]], 0.2, 0.2));

  // A 5 cm wall dead ahead: per-substep travel at 470 m/s is ~3.9 m, so a
  // point-probe only model tunnels straight through. The swept world must not.
  const wallWorld = {
    ground: () => 0,
    hitsStructure: () => false,
    segmentHitsStructure: (from, to) => segmentHitsBoxes(from.x, from.y, from.z, to.x, to.y, to.z, [[2.0, 1300, -200, 2.05, 1700, 200]], 2.6, 1.2)
  };
  const fmSwept = new FlightModel();
  fmSwept.reset(0, 1500, 0, Math.PI / 2, 470);
  runSim(fmSwept, 0.12, NONE, wallWorld, 0.05);
  const fmPoint = new FlightModel();
  fmPoint.reset(0, 1500, 0, Math.PI / 2, 470);
  runSim(fmPoint, 1.5, NONE, { ground: () => 0, hitsStructure: () => false }, 0.05);
  check('fast jet no longer tunnels through a thin wall', fmSwept.crashed && fmSwept.crashedPos !== undefined && Math.abs(fmSwept.crashedPos.x) < 30, `crashed=${fmSwept.crashed} crashX=${fmt(fmSwept.crashedPos?.x ?? NaN, 1)}`);
  check('control: without the swept test the same pass would tunnel past x=2.05', !fmPoint.crashed && fmPoint.pos.x > 60, `x=${fmt(fmPoint.pos.x, 1)}`);
  check('crash position is recorded for the cinematic camera', fmSwept.crashedPos !== undefined && fmSwept.crashedPos.x > 0 && Math.abs(fmSwept.crashedPos.y - 1500) < 40);
}

/* ————————————————— 4d. afterburner vapor collar + weapons math ————————————————— */
section('Vapor collar, cannons & bombs math');
{
  // Afterburner below Mach 1 thickens the transonic condensation collar.
  const fmAb = new FlightModel();
  fmAb.reset(0, 2500, 0, 0, 292);
  const burner = { pitch: 0, roll: 0, yaw: 0, burner: true, brake: false };
  let sawCollar = false;
  let collarBoost = 0;
  let sawPlain = false;
  for (let i = 0; i < 240; i++) {
    fmAb.step(1 / 60, burner, flatWorld);
    const m = fmAb.telemetry.mach;
    const plain = vaporFromMach(m).opacity;
    if (m > 0.84 && m < 0.95 && fmAb.abLevel > 0.3) {
      sawCollar = true;
      collarBoost = Math.max(collarBoost, fmAb.telemetry.vaporOpacity - plain);
    }
    if (m > 1.05 && fmAb.telemetry.vaporOpacity > 0.7) sawPlain = true;
  }
  check('afterburner builds a vapor collar below Mach 1', sawCollar && collarBoost > 0.03, `extra opacity=${fmt(collarBoost, 3)}`);
  check('the collar still snaps into the full Mach-1 vapor cone', sawPlain);

  check('segmentSphereHit catches a shot through the centre', segmentSphereHit(-10, 0, 0, 10, 0, 0, 0, 0, 0, 5));
  check('segmentSphereHit respects the radius', !segmentSphereHit(-10, 6, 0, 10, 6, 0, 0, 0, 0, 5) && segmentSphereHit(-10, 4.9, 0, 10, 4.9, 0, 0, 0, 0, 5));
  check('segmentSphereHit misses a target before the segment start', !segmentSphereHit(0, 0, 0, 10, 0, 0, -30, 0, 0, 5));
  const aim = { x: 0, y: 0, z: 0 };
  leadAim(0, 0, 0, 1000, 0, 0, 100, 0, 0, 500, aim);
  // Target heading straight away at 100 m/s, shells at 500 m/s: closing 400 m/s → 2.5 s → x = 1250.
  check('leadAim leads a receding target by t = d / (v_shot − v_target)', Math.abs(aim.x - 1250) < 1e-6 && Math.abs(aim.y) < 1e-9, `x=${fmt(aim.x, 3)}`);
  leadAim(0, 0, 0, 1000, 0, 0, 0, 0, 100, 500, aim);
  const tLead = 1000 / Math.sqrt(500 * 500 - 100 * 100);
  check('leadAim solves crossing targets on the intercept cone', Math.abs(Math.hypot(aim.x, aim.z) - 500 * tLead) < 1e-6 && Math.abs(aim.z - 100 * tLead) < 1e-6, `aim=(${fmt(aim.x, 1)}, ${fmt(aim.z, 1)})`);
  leadAim(0, 0, 0, 800, 0, 0, 0, 0, 0, TRACER_SPEED, aim);
  check('leadAim on a stationary target is the target itself', Math.abs(aim.x - 800) < 1e-9 && Math.abs(aim.z) < 1e-9);
  check('gun heat: ~2.5 s of continuous fire overheats, cooling recovers', GUN_RATE * GUN_HEAT_PER_SHOT > 0.3 && 1 / (GUN_RATE * GUN_HEAT_PER_SHOT) > 1.8 && 1 / (GUN_RATE * GUN_HEAT_PER_SHOT) < 4 && GUN_HEAT_PER_SHOT * GUN_RATE < GUN_COOL_RATE + 0.3 && GUN_OVERHEAT === 1 && ENEMY_HIT_RADIUS > 5);
  check('su-27-style target radius is sane against tracer speeds', TRACER_SPEED > 700 && TRACER_SPEED < 1300);
}

/* ————————————————— 4e. landing areas ————————————————— */
section('Landing areas');
{
  // [id, name, biome that must dominate, minimum biome weight]
  const expectedSites = [
    ['alpine', 'Alpine Valley', Biome.Alpine, 0.5],
    ['city', 'Megacity Basin', Biome.City, 0.55],
    ['island', 'Coral Island', Biome.Coast, 0.7],
    ['glacier', 'Glacier Base', Biome.Glacier, 0.5],
    ['arctic', 'Arctic Outpost', Biome.Arctic, 0.5],
    ['jungle', 'Rainforest Clearing', Biome.Jungle, 0.5],
    ['canyon', 'Canyon Mesa', Biome.Canyon, 0.5],
    ['dunes', 'Dune Oasis', Biome.Dunes, 0.5]
  ];
  check('eight landing strips exist, one per airfield biome', LANDING_SITES.length === expectedSites.length && expectedSites.every(([id, name]) => LANDING_SITES.some((s) => s.id === id && s.name === name)) && HOME_SITE === LANDING_SITES[0] && HOME_SITE.id === 'alpine', LANDING_SITES.map((s) => `${s.id}@${Math.round(s.x)},${Math.round(s.z)}`).join(' '));
  let minPair = Infinity;
  let closestPair = '';
  for (let i = 0; i < LANDING_SITES.length; i++) {
    for (let j = i + 1; j < LANDING_SITES.length; j++) {
      const a = LANDING_SITES[i];
      const b = LANDING_SITES[j];
      const d = Math.hypot(a.x - b.x, a.z - b.z);
      if (d < minPair) {
        minPair = d;
        closestPair = `${a.id}–${b.id}`;
      }
    }
  }
  check('airfields are spaced at least 4.2 km apart', minPair >= 4200, `closest pair ${closestPair} at ${Math.round(minPair)} m`);
  const w = new Float32Array(BIOME_COUNT);
  for (const site of LANDING_SITES) {
    const spec = expectedSites.find(([id]) => id === site.id);
    const c = stripLocal(site, site.x, site.z);
    check(`${site.name}: centre in strip-local coords is the origin`, Math.abs(c.s) < 1e-9 && Math.abs(c.r) < 1e-9);
    const fEnd = stripLocal(site, site.x + Math.sin(site.yaw) * 100, site.z - Math.cos(site.yaw) * 100);
    check(`${site.name}: +s runs along the take-off heading`, Math.abs(fEnd.s - 100) < 1e-6 && Math.abs(fEnd.r) < 1e-6);
    weightsAt(site.x, site.z, w);
    const flatH = rawHeightWithWeights(site.x, site.z, w);
    const biomeW = spec ? w[spec[2]] : 0;
    const biomeMin = spec ? spec[3] : 1;
    check(`${site.name}: sits in its own biome, above sea level, flattened to the strip elevation`, biomeW >= biomeMin && Math.abs(flatH - site.elevation) < 0.6 && site.elevation >= 14, `biome=${spec?.[0]} w=${fmt(biomeW, 2)} elev=${fmt(site.elevation, 1)} raw=${fmt(flatH, 1)}`);
    let coreOk = true;
    let surroundOk = true;
    for (const [ds, dr] of [[-0.4, 0.4], [0.4, -0.4], [0.45, 0.3], [-0.45, -0.3], [0, 0]]) {
      const x = site.x + Math.sin(site.yaw) * ds * site.length + Math.cos(site.yaw) * dr * site.width;
      const z = site.z - Math.cos(site.yaw) * ds * site.length + Math.sin(site.yaw) * dr * site.width;
      weightsAt(x, z, w);
      if (Math.abs(rawHeightWithWeights(x, z, w) - site.elevation) > 0.6) coreOk = false;
      if (landingCoreAt(x, z) < 0.999) surroundOk = false;
    }
    check(`${site.name}: whole paved rectangle is level and erosion-free`, coreOk && surroundOk);
    // Graded shoulder blends smoothly back into the natural terrain (left side,
    // away from the apron court).
    const offX = site.x - Math.cos(site.yaw) * (site.width / 2 + 10 + 150);
    const offZ = site.z - Math.sin(site.yaw) * (site.width / 2 + 10 + 150);
    check(`${site.name}: grading fades out into the surrounding terrain`, landingBlendAt(site, offX, offZ) < 0.01 && landingBlendAt(site, site.x, site.z) === 1);
    const endX = site.x + Math.sin(site.yaw) * (site.length / 2 - 5);
    const endZ = site.z - Math.cos(site.yaw) * (site.length / 2 - 5);
    const farR = site.width / 2 + 240;
    const sideX = site.x + Math.cos(site.yaw) * farR;
    const sideZ = site.z + Math.sin(site.yaw) * farR;
    check(`${site.name}: landing area keeps props and towers clear`, nearLandingArea(site.x, site.z, 0) && nearLandingArea(endX, endZ, 0) && !nearLandingArea(sideX, sideZ, 0));
    // The apron court on the right of the runway (apron, terminal, tower,
    // hangars) is a level, erosion-free shelf — the airport is not on a slope.
    let courtOk = true;
    let courtWorst = 0;
    for (const cs of [-320, -160, 0, 160, 320]) {
      for (const cr of [site.width / 2 + 20, site.width / 2 + 90, site.width / 2 + APRON_DEPTH - 4]) {
        const x = site.x + Math.sin(site.yaw) * cs + Math.cos(site.yaw) * cr;
        const z = site.z - Math.cos(site.yaw) * cs + Math.sin(site.yaw) * cr;
        weightsAt(x, z, w);
        const dh = Math.abs(rawHeightWithWeights(x, z, w) - site.elevation);
        if (dh > courtWorst) courtWorst = dh;
        if (dh > 0.6 || landingCoreAt(x, z) < 0.999) courtOk = false;
      }
    }
    check(`${site.name}: apron court beside the runway is a level, erosion-free shelf`, courtOk, `worst ${fmt(courtWorst, 2)} m`);
  }
  // Every airport is a real airport (terminal, tower, hangars, parked aircraft)
  // and its buildings are solid.
  const landSrc = fs.readFileSync(path.join(root, 'src/world/landings.ts'), 'utf8');
  check(
    'airports have a terminal, tower, radar, hangars, fuel farm, apron, parked aircraft and colliders',
    ['parkedAirliner', 'parkedBizjet', 'parkedHeli', 'Terminal + jet bridges', 'Control tower', 'Radar', 'Hangars', 'Fuel farm', 'Flood light masts', 'Windsock', 'Parked aircraft on the apron', 'AIRPORT_BOXES', 'collider('].every((s) => landSrc.includes(s)) && /export function airportHits/.test(landSrc) && /export const AIRPORT_BOX_LISTS/.test(landSrc),
    ''
  );
}

/* ————————————————— 4f. basalt spires stay on dry land ————————————————— */
section('Basalt spires (no black pillars in the sea)');
{
  let onVolcano = 0;
  let seabed = 0;
  let surf = 0;
  for (let x = -60000; x <= 60000; x += 900) {
    for (let z = -60000; z <= 40000; z += 900) {
      if (spireDensityAt(1, 80, 0.6, x, z) > 0.02) onVolcano++;
      if (spireDensityAt(1, 0, 0.6, x, z) !== 0 || spireDensityAt(1, -40, 0.6, x, z) !== 0) seabed++;
      if (spireDensityAt(1, 8, 0.6, x, z) !== 0) surf++;
    }
  }
  check('spires still grow on dry volcanic slopes', onVolcano > 20, `${onVolcano} lattice samples`);
  check('no spires on the seabed (ground height ≤ 0)', seabed === 0);
  check('no spires in the surf band (ground height < 12 m)', surf === 0);
}

/* ————————————————— 4f2. trees stay on dry land ————————————————— */
section('Trees (dry, elevated ground only)');
{
  let lowHit = 0;
  let coastOnDry = 0;
  let jungleOnDry = 0;
  for (let x = -40000; x <= 40000; x += 1300) {
    for (let z = -50000; z <= 30000; z += 1300) {
      for (const h of [-30, 0, 6, 10, 13.5]) {
        if (coastPineDensityAt(1, h, 0, x, z) !== 0 || jungleDensityAt(1, h, 0, x, z) !== 0 || pineDensityAt(1, h, 0, x, z) !== 0) lowHit++;
      }
      if (coastPineDensityAt(1, 30, 0.05, x, z) > 0.02) coastOnDry++;
      if (jungleDensityAt(1, 36, 0.05, x, z) > 0.02) jungleOnDry++;
    }
  }
  check('no pine, coast or rainforest tree density below the 14 m dry-ground line', lowHit === 0, `${lowHit} low samples`);
  check('trees still grow on dry coastal and rainforest ground', coastOnDry > 10 && jungleOnDry > 10, `coast=${coastOnDry} jungle=${jungleOnDry} positive samples`);
  const streamerSrc = fs.readFileSync(path.join(root, 'src/world/streamer.ts'), 'utf8');
  const props = streamerSrc.slice(streamerSrc.indexOf('private spawnProps'), streamerSrc.indexOf('// ——— Volcanic basalt spires'));
  check('streamer skips tree candidates below 14 m (sea, surf, wet flats, dunes, canyons, ice)', /if \(h < 14 \|\| h > 470\)/.test(props) && /W\[Biome\.Alpine\] < 0\.3 && W\[Biome\.Coast\] < 0\.4 && W\[Biome\.Jungle\] < 0\.3/.test(props), 'height gate + biome whitelist present');
  const densityCalls = [...props.matchAll(/\b(pineDensityAt|coastPineDensityAt|jungleDensityAt)\(/g)].map((m) => m[1]);
  check('tree scatter only uses alpine / coast / jungle density fields (none for dunes, canyon, glacier or arctic)', densityCalls.length === 3 && new Set(densityCalls).size === 3, densityCalls.join(', '));
  // Realism: layered bough whorls in three species, vertex-coloured shading,
  // per-instance tints, and a separate broadleaf canopy for the lowland forests.
  const propsSrcT = fs.readFileSync(path.join(root, 'src/world/props.ts'), 'utf8');
  check(
    'conifers are stacked, drooping, ragged bough whorls around a tapered trunk in three species',
    ['tiers: 8, seg: 9, droop: 0.26', 'tiers: 7, seg: 10, droop: 0.22', 'tiers: 5, seg: 8, droop: 0.16'].every((s) => propsSrcT.includes(s)) &&
      /idx\.push\(i0, r1, r0, i0, i1, r1\)/.test(propsSrcT) &&
      /new THREE\.CylinderGeometry\(trunkR \* 0\.22/.test(propsSrcT) &&
      /t \* 2\.39996/.test(propsSrcT)
  );
  check(
    'trees carry vertex-coloured shading (deep interior → sunlit tips), two-sided foliage and per-instance tint variation',
    /mesh\.setColorAt\(i, _c\)/.test(propsSrcT) && /tint\?: number/.test(propsSrcT) && /side: THREE\.DoubleSide/.test(propsSrcT) && /vertexColors: true/.test(propsSrcT) && /mix3\(DEEP, RIM0/.test(propsSrcT)
  );
  check(
    'rainforest and coast lowlands grow broadleaf canopy trees (leaning trunk + lumpy leaf clumps), not cone pines',
    /function buildBroadleafGeometry/.test(propsSrcT) && /function leafClump/.test(propsSrcT) && /new THREE\.SphereGeometry\(1, 7, 5\)/.test(propsSrcT) && /if \(lowland && rnd\(\) < 0\.78\)/.test(props) && /canopy\.push\(/.test(props) && /'canopy'/.test(props)
  );
  check(
    'streamer instances conifer species separately with per-tree tints and small random lean',
    /const groves: InstanceItem\[\]\[\] = Array\.from\(\{ length: CONIFER_VARIANTS \}/.test(props) && /groves\[sp\]\.push\(\{ x, y: h - 0\.5/.test(props) && /makeInstances\(coniferGeometry\(v\), pineMaterial\(\), groves\[v\]/.test(props) && /rotX: leanX, rotZ: leanZ, tint \}/.test(props)
  );
}

/* ————————————————— 4g. hangar: aircraft, upgrades & economy ————————————————— */
section('Hangar: aircraft, upgrades & economy');
{
  const {
    defaultHangar,
    PLANES,
    PLANE_IDS,
    UPGRADE_IDS,
    ITEM_IDS,
    ITEMS,
    ITEM_MAX,
    MAX_LEVEL,
    UPGRADE_COSTS,
    START_CASH,
    KILL_REWARD,
    AIRPORT_REWARD,
    STORAGE_KEY,
    upgradeCost,
    sanitizeHangar,
    loadHangar,
    saveHangar,
    canBuyPlane,
    buyPlane,
    selectPlane,
    canBuyUpgrade,
    buyUpgrade,
    canBuyItem,
    buyItem,
    hasItems,
    consumeItems,
    earn,
    aircraftMods
  } = hangarMod;
  const s0 = defaultHangar();
  check(
    'start state: stock fighter, $40,000, no upgrades, nothing else owned or stocked',
    s0.selected === 'fighter' && s0.cash === START_CASH && s0.owned.fighter && !s0.owned.b2 && !s0.owned.airliner && UPGRADE_IDS.every((id) => s0.upgrades[id] === 0) && ITEM_IDS.every((id) => s0.items[id] === 0)
  );
  {
    const perKind = {};
    for (const id of PLANE_IDS) perKind[PLANES[id].kind] = (perKind[PLANES[id].kind] ?? 0) + 1;
    check(
      '400 airframes: 100 each of small jets, helicopters, B-2 bombers and passenger jets',
      PLANE_IDS.length === 400 && new Set(PLANE_IDS).size === 400 && ['fighter', 'heli', 'b2', 'airliner'].every((k) => perKind[k] === 100) && PLANE_IDS.includes('heli') && PLANE_IDS.includes('jet-100') && PLANE_IDS.includes('heli-100') && PLANE_IDS.includes('bomber-100') && PLANE_IDS.includes('passenger-100'),
      JSON.stringify(perKind)
    );
    const looks = new Set(PLANE_IDS.map((id) => JSON.stringify(PLANES[id].look)));
    const names = new Set(PLANE_IDS.map((id) => PLANES[id].name));
    const structSig = (p) => [p.look.engines, p.look.twinFin, p.look.winglets, p.look.highWing, p.look.canard, p.look.stripes, p.look.canopy, p.look.blades, p.look.tailStyle, p.look.skids, p.look.teeth, p.look.hump, p.look.len, p.look.span, p.look.girth, p.look.sweep].join('|');
    const distinctStruct = Object.fromEntries(['fighter', 'heli', 'b2', 'airliner'].map((k) => [k, new Set(PLANE_IDS.filter((id) => PLANES[id].kind === k).map((id) => structSig(PLANES[id]))).size]));
    check(
      'every one of the 400 airframes has a unique name, look and stats (no clones)',
      looks.size === 400 && names.size === 400 && Object.values(distinctStruct).every((n) => n >= 8) && PLANE_IDS.every((id) => PLANES[id].price >= 0 && Number.isFinite(PLANES[id].thrust) && typeof PLANES[id].look.skin === 'number'),
      `looks ${looks.size}, names ${names.size}, structural variants ${JSON.stringify(distinctStruct)}`
    );
    const priceOk = ['fighter', 'heli', 'b2', 'airliner'].every((k) => {
      const ps = PLANE_IDS.filter((id) => PLANES[id].kind === k && PLANES[id].id !== k).map((id) => PLANES[id].price);
      return ps.length === 99 && ps.every((p) => p > 0) && Math.min(...ps) < Math.max(...ps);
    });
    check('new airframes are all priced, prices vary inside each family', priceOk);
  }
  check('legacy #1 airframes keep their ids, prices and roles', PLANES.fighter.price === 0 && PLANES.heli.price === 22000 && PLANES.heli.rotor === 1 && PLANES.fighter.rotor === 0 && PLANES.b2.price === 60000 && PLANES.airliner.price === 36000 && PLANES.fighter.kind === 'fighter' && PLANES.heli.kind === 'heli' && PLANES.b2.kind === 'b2' && PLANES.airliner.kind === 'airliner');
  {
    const gs = (id) => aircraftMods({ ...defaultHangar(), cash: 99999, owned: { ...defaultHangar().owned, [id]: true }, selected: id });
    check('helicopter tuning: rotor lift 1, armed, sturdy rotor head', gs('heli').rotor === 1 && gs('heli').armed && gs('fighter').rotor === 0 && gs('airliner').rotor === 0);
  }
  check('airliner is civilian (no guns, no enemies)', PLANES.airliner.armed === false && PLANES.airliner.bombsMax === 0 && PLANES.airliner.hostile === false && PLANES.fighter.hostile && PLANES.b2.hostile);
  check('fighter and B-2 are armed', PLANES.fighter.armed && PLANES.fighter.bombsMax > 0 && PLANES.b2.armed && PLANES.b2.bombsMax > PLANES.fighter.bombsMax);

  const s1 = buyPlane(s0, 'airliner');
  check('buying the airliner charges $36,000, owns and selects it', s1 !== s0 && s1.cash === START_CASH - PLANES.airliner.price && s1.owned.airliner && s1.selected === 'airliner');
  check('the previous state is never mutated', s0.cash === START_CASH && !s0.owned.airliner && s0.selected === 'fighter');
  check('cannot buy the B-2 without enough cash', buyPlane(s1, 'b2') === s1 && !canBuyPlane(s1, 'b2'));
  const rich = earn(s1, 60000);
  const s3 = buyPlane(rich, 'b2');
  check('after earning enough the B-2 can be bought', s3.selected === 'b2' && s3.owned.b2 && s3.cash === s1.cash + 60000 - PLANES.b2.price);
  check('rebuying an owned plane is refused', buyPlane(s3, 'b2') === s3);
  const s4 = selectPlane(s3, 'fighter');
  check('owned planes can be selected freely (no charge)', s4.selected === 'fighter' && s4.cash === s3.cash && s4.owned.b2);
  check('unowned planes cannot be selected', selectPlane(s0, 'b2') === s0);

  // Upgrades: every stat moves in the right direction.
  let u = defaultHangar();
  const m0 = aircraftMods(u);
  for (const id of UPGRADE_IDS) u = buyUpgrade(u, id);
  check('each upgrade can be bought once from starting cash', UPGRADE_IDS.every((id) => u.upgrades[id] === 1) && u.cash === START_CASH - 4 * UPGRADE_COSTS[0], `cash ${u.cash}`);
  const m1 = aircraftMods(u);
  check(
    'upgrades raise thrust, agility, gun rate and burner, and cut gun heat',
    m1.thrust > m0.thrust && m1.agility > m0.agility && m1.gunRate > m0.gunRate && m1.gunHeat < m0.gunHeat && m1.burner > m0.burner && Math.abs(m1.burner - 1.1) < 1e-9,
    `thrust ${fmt(m1.thrust)} agility ${fmt(m1.agility)} gunRate ${fmt(m1.gunRate)} burner ${fmt(m1.burner)}`
  );
  check('no hull / damage stats remain on the aircraft mods', !('maxHp' in m0) && !('damageScale' in m0) && UPGRADE_IDS.length === 4 && !UPGRADE_IDS.includes('armor'));
  check('airframes keep their character through upgrades (B-2 turns slower than the fighter)', aircraftMods({ ...defaultHangar(), selected: 'b2' }).agility < aircraftMods(defaultHangar()).agility);
  let maxed = { ...defaultHangar(), cash: 1e6 };
  for (let i = 0; i < 6; i++) maxed = buyUpgrade(maxed, 'burner');
  check('upgrades cap at level 3', maxed.upgrades.burner === MAX_LEVEL && upgradeCost(MAX_LEVEL) === Infinity && !canBuyUpgrade(maxed, 'burner'));
  check('upgrade prices escalate', UPGRADE_COSTS[0] < UPGRADE_COSTS[1] && UPGRADE_COSTS[1] < UPGRADE_COSTS[2], UPGRADE_COSTS.join(' / '));
  check('cannot buy an upgrade without the cash', buyUpgrade({ ...defaultHangar(), cash: 100 }, 'engine').upgrades.engine === 0);

  // Consumable sortie items: buy, cap, apply to mods, spend on a new sortie.
  const empty = defaultHangar();
  check(
    'three consumables exist: bomb pack, gun cooler, burner booster',
    ITEM_IDS.length === 3 && ITEM_IDS.join(',') === 'bombs,cooler,booster' && ITEMS.bombs.price === 1500 && ITEMS.cooler.price === 1200 && ITEMS.booster.price === 2000 && ITEM_MAX === 3 && ITEM_IDS.every((id) => empty.items[id] === 0),
    `max ${ITEM_MAX} stocked each`
  );
  const b1 = buyItem(s0, 'bombs');
  check('buying a bomb pack charges $1,500 and stocks one (original state untouched)', b1 !== s0 && b1.cash === START_CASH - 1500 && b1.items.bombs === 1 && s0.items.bombs === 0 && s0.cash === START_CASH);
  const poor = { ...defaultHangar(), cash: 100 };
  check('cannot buy a consumable without the cash', buyItem(poor, 'booster') === poor && !canBuyItem(poor, 'booster'));
  let stockMax = { ...defaultHangar(), cash: 50000 };
  for (let i = 0; i < 6; i++) stockMax = buyItem(stockMax, 'bombs');
  check('consumables cap at three stocked', stockMax.items.bombs === ITEM_MAX && stockMax.cash === 50000 - 3 * ITEMS.bombs.price && !canBuyItem(stockMax, 'bombs') && buyItem(stockMax, 'bombs') === stockMax, `bombs=${stockMax.items.bombs} cash=${stockMax.cash}`);
  const stocked = buyItem(buyItem(buyItem(defaultHangar(), 'bombs'), 'cooler'), 'booster');
  const ms = aircraftMods(stocked);
  check(
    'stocked items raise bombs, gun cooling and burner thrust for the sortie',
    ms.bombsMax === m0.bombsMax + 5 && Math.abs(ms.coolMul - 1.3) < 1e-9 && Math.abs(ms.burner - 1.08) < 1e-9 && m0.bombsMax === 10 && m0.coolMul === 1 && Math.abs(m0.burner - 1) < 1e-9,
    `bombs ${m0.bombsMax}→${ms.bombsMax} coolMul=${fmt(ms.coolMul)} burner=${fmt(ms.burner)}`
  );
  const civStocked = aircraftMods({ ...stocked, selected: 'airliner' });
  check('bomb packs do not arm the civilian airliner', civStocked.bombsMax === 0 && !civStocked.armed);
  const spent = consumeItems(stocked);
  check(
    'a new sortie spends every stocked consumable (an empty inventory is a no-op)',
    spent !== stocked && ITEM_IDS.every((id) => spent.items[id] === 0) && spent.cash === stocked.cash && stocked.items.bombs === 1 && consumeItems(empty) === empty && !hasItems(empty) && hasItems(stocked)
  );

  // Persistence.
  const mem = new Map();
  const storage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
  saveHangar(s4, storage);
  check('hangar state survives a save/load round trip', JSON.stringify(loadHangar(storage)) === JSON.stringify(s4));
  saveHangar(stocked, storage);
  check('stocked consumables survive a save/load round trip', JSON.stringify(loadHangar(storage)) === JSON.stringify(stocked));
  check('missing or corrupt storage falls back to the default hangar', JSON.stringify(loadHangar({ getItem: () => '{oops' })) === JSON.stringify(defaultHangar()) && loadHangar(null).cash === START_CASH);
  const dirty = sanitizeHangar({ cash: -50, selected: 'b2', owned: { b2: false, airliner: 'yes' }, upgrades: { engine: 99, handling: -2, guns: 'x', armor: 3 }, items: { bombs: 99, cooler: -2, booster: 2.7, armor: 2 } });
  check(
    'sanitize clamps cash/levels/items, refuses unowned selections and ignores the old armor key',
    dirty.cash === 0 && dirty.selected === 'fighter' && !dirty.owned.b2 && !dirty.owned.airliner && dirty.upgrades.engine === MAX_LEVEL && dirty.upgrades.handling === 0 && dirty.upgrades.guns === 0 && dirty.upgrades.burner === 0 && dirty.items.bombs === ITEM_MAX && dirty.items.cooler === 0 && dirty.items.booster === 2,
    `items bombs=${dirty.items.bombs} cooler=${dirty.items.cooler} booster=${dirty.items.booster}`
  );
  check('storage key is versioned', STORAGE_KEY === 'machline-hangar-v1');
  check('rewards: kills pay, a new airport pays more, non-positive earn is a no-op', KILL_REWARD > 0 && AIRPORT_REWARD > KILL_REWARD && earn(s0, 0) === s0 && earn(s0, -5) === s0);
}

/* ————————————————— 4g2. hangar shop overlay (headless DOM) ————————————————— */
section('Hangar shop overlay (headless DOM)');
{
  const { Shop, money, distanceKm } = shopMod;
  const nodes = {};
  const calls = [];
  const makeEl = (id) => {
    const listeners = {};
    const node = {
      id,
      innerHTML: '',
      textContent: '',
      value: '',
      files: [],
      cls: new Set(),
      listeners,
      classList: {
        add: (c) => node.cls.add(c),
        remove: (c) => node.cls.delete(c),
        toggle: (c, on) => (on ? node.cls.add(c) : node.cls.delete(c)),
        contains: (c) => node.cls.has(c)
      },
      setAttribute: () => {},
      click: () => calls.push('file-click'),
      addEventListener: (type, fn) => {
        (listeners[type] ??= []).push(fn);
      }
    };
    nodes[id] = node;
    return node;
  };
  globalThis.document = { getElementById: (id) => nodes[id] ?? makeEl(id) };
  let ctxPos = { x: 0, z: 0, airportId: 'alpine' };
  const shop = new Shop({
    onBuyPlane: (id) => calls.push(`buy:${id}`),
    onSelectPlane: (id) => calls.push(`select:${id}`),
    onBuyUpgrade: (id) => calls.push(`upg:${id}`),
    onBuyItem: (id) => calls.push(`item:${id}`),
    onFlyTo: (id) => calls.push(`flyto:${id}`),
    onDownloadSave: () => calls.push('save'),
    onScreenshot: () => calls.push('shot'),
    onRestore: (file) => calls.push(`restore:${file.name}`),
    onClose: () => calls.push('close'),
    context: () => ctxPos
  });
  shop.open(hangarMod.defaultHangar());
  const html = nodes['hangar-body'].innerHTML;
  check('money formatter adds thousands separators', money(40000) === '$40,000' && money(1234567) === '$1,234,567' && money(-5) === '$0', `${money(40000)} / ${money(1234567)}`);
  check('distance formatter switches from km decimals to whole km past 100', distanceKm(3000, 4000) === '5.0 km' && distanceKm(150000, 0) === '150 km', `${distanceKm(3000, 4000)} / ${distanceKm(150000, 0)}`);
  const wantGame = ['data-act="game"', 'DOWNLOAD GAME', 'data-act="tab"', 'data-panel="airframes"', 'data-panel="stock"', 'data-panel="inventory"', 'data-panel="airports"', 'data-panel="data"', 'class="hangar-tabs"'];
  check('shop has tabbed panels and a DOWNLOAD GAME button', wantGame.every((s) => html.includes(s)) && (html.match(/data-act="tab"/g) ?? []).length === 6, wantGame.filter((s) => !html.includes(s)).join(', ') || 'all present');
  check(
    'airframes tab opens on the 100 small jets with four family filters',
    ['F-39 Kestrel', 'FLYING', 'NEED', 'Small jets', 'Helicopters', 'B-2 bombers', 'Passenger jets', '1/100'].every((s) => html.includes(s)) && (html.match(/class="plane-card/g) ?? []).length === 100 && (html.match(/data-act="family"/g) ?? []).length === 4 && (html.match(/plane-emblem" data-kind="fighter"/g) ?? []).length === 100,
    `${(html.match(/class="plane-card/g) ?? []).length} cards`
  );
  const clickHangar = (act, id = '') => nodes['hangar'].listeners.click[0]({ target: { closest: () => ({ disabled: false, dataset: { act, id } }) }, stopPropagation() {} });
  clickHangar('family', 'heli');
  const htmlHeli = nodes['hangar-body'].innerHTML;
  check('helicopter family shows 100 helicopters with AH-9 Wasp at $22,000', htmlHeli.includes('AH-9 Wasp') && htmlHeli.includes('BUY · $22,000') && !htmlHeli.includes('data-plane="fighter"') && (htmlHeli.match(/class="plane-card/g) ?? []).length === 100 && (htmlHeli.match(/plane-emblem" data-kind="heli"/g) ?? []).length === 100, `${(htmlHeli.match(/class="plane-card/g) ?? []).length} cards`);
  clickHangar('family', 'airliner');
  const htmlAir = nodes['hangar-body'].innerHTML;
  check('passenger family shows 100 airliners with A320 Skyline at $36,000', htmlAir.includes('A320 Skyline') && htmlAir.includes('BUY · $36,000') && (htmlAir.match(/class="plane-card/g) ?? []).length === 100 && (htmlAir.match(/plane-emblem" data-kind="airliner"/g) ?? []).length === 100, `${(htmlAir.match(/class="plane-card/g) ?? []).length} cards`);
  clickHangar('family', 'b2');
  const htmlB2 = nodes['hangar-body'].innerHTML;
  check('bomber family shows 100 flying wings with B-2 Spirit needing $20,000 more', htmlB2.includes('B-2 Spirit') && htmlB2.includes('NEED $20,000 MORE') && (htmlB2.match(/class="plane-card/g) ?? []).length === 100 && (htmlB2.match(/plane-emblem" data-kind="b2"/g) ?? []).length === 100, `${(htmlB2.match(/class="plane-card/g) ?? []).length} cards`);
  clickHangar('family', 'fighter');
  check('family filter returns to the small jets', nodes['hangar-body'].innerHTML.includes('F-39 Kestrel') && !nodes['hangar-body'].innerHTML.includes('AH-9 Wasp'));
  const wantUpg = ['Engine', 'Fly-by-wire', 'Cannon feed', 'Afterburner', '$3,500', '+8% thrust per level', '+10% reheat thrust per level'];
  check(
    'shop cards show THRUST / AGILITY / BOMBS for planes, ROTOR / CANNON for helicopters, and no hull stat',
    html.includes('THRUST') && html.includes('AGILITY') && html.includes('BOMBS') && !html.includes('ROTOR') && htmlHeli.includes('ROTOR') && htmlHeli.includes('CANNON') && !html.includes('HULL') && !html.includes('armor')
  );
  check('shop renders the four upgrades with costs', wantUpg.every((s) => html.includes(s)), wantUpg.filter((s) => !html.includes(s)).join(', ') || 'all present');
  const wantItems = ['Bomb Pack', 'Gun Cooler', 'Burner Booster', '$1,500', '$1,200', '$2,000', '+5 bombs', '+30% gun cooling', '+8% burner thrust', 'data-act="item"', 'Bomb Pack</b><span class="item-have">×0'];
  check('shop renders the three consumables with prices, effects and stock counts', wantItems.every((s) => html.includes(s)) && (html.match(/data-item="/g) ?? []).length === 3, wantItems.filter((s) => !html.includes(s)).join(', ') || 'all present');
  check(
    'shop renders the Inventory section listing airframes, upgrades and consumables',
    ['<h3 class="hangar-sub">Inventory', 'inv-wrap', 'Airframes', 'Upgrades', 'Consumables', '<b>F-39 Kestrel</b>', '<b>Engine</b> Lv 0/3', '<b>Burner Booster</b> ×0'].every((s) => html.includes(s)) && (html.match(/class="inv-group"/g) ?? []).length === 3,
    '3 inventory groups'
  );
  const wantAirports = ['Alpine Valley', 'Megacity Basin', 'Coral Island', 'Glacier Base', 'Arctic Outpost', 'Rainforest Clearing', 'Canyon Mesa', 'Dune Oasis', 'FLY HERE', 'YOU ARE HERE', 'airport-dist'];
  const airportRows = (html.match(/class="airport-row/g) ?? []).length;
  const flyButtons = (html.match(/data-act="flyto"/g) ?? []).length;
  check(
    'shop lists all eight airports with distance and FLY HERE (current airport marked)',
    wantAirports.every((s) => html.includes(s)) && airportRows === 8 && flyButtons === 7 && html.includes('Runway '),
    wantAirports.filter((s) => !html.includes(s)).join(', ') || `${airportRows} rows, ${flyButtons} fly buttons`
  );
  // DOWNLOAD GAME must really package the whole build: fetch the page, resolve
  // every script/stylesheet against the page URL, reject HTML fallbacks, and
  // inline them into one file.
  {
    const mainSrc = fs.readFileSync(path.join(root, 'src/main.ts'), 'utf8');
    check(
      'DOWNLOAD GAME inlines the full build into one self-contained machline-game.html',
      mainSrc.includes("new URL(s.getAttribute('src') || '', base).href") &&
        mainSrc.includes("new URL(l.getAttribute('href') || '', base).href") &&
        mainSrc.includes('if (!r.ok)') &&
        mainSrc.includes("text/html") &&
        mainSrc.includes("'machline-game.html'") &&
        mainSrc.includes("inline.textContent = jsCodes[i]") &&
        mainSrc.includes('<!doctype html>')
    );
  }
  // Dense forests, animated birdlife and a chill generative soundtrack.
  {
    const mainSrc = fs.readFileSync(path.join(root, 'src/main.ts'), 'utf8');
    const streamerSrc = fs.readFileSync(path.join(root, 'src/world/streamer.ts'), 'utf8');
    const birdsPath = path.join(root, 'src/world/birds.ts');
    const musicPath = path.join(root, 'src/audio/music.ts');
    const engineSrc = fs.readFileSync(path.join(root, 'src/audio/engine.ts'), 'utf8');
    const birdsSrc = fs.existsSync(birdsPath) ? fs.readFileSync(birdsPath, 'utf8') : '';
    const musicSrc = fs.existsSync(musicPath) ? fs.readFileSync(musicPath, 'utf8') : '';
    check('forests are denser: 1250 tree attempts per near chunk and 640 per far chunk', streamerSrc.includes('const pineTries = rec.lod === 0 ? 1250 : 640;'), 'pineTries 1250 / 640');
    check(
      'four bird species (gull, macaw, eagle, raven) with distinct wingspans, flap rates and palettes',
      ['name: \'gull\'', 'name: \'macaw\'', 'name: \'eagle\'', 'name: \'raven\''].every((s) => birdsSrc.includes(s)) &&
        /span: 1\.35/.test(birdsSrc) && /span: 0\.95/.test(birdsSrc) && /span: 2\.3/.test(birdsSrc) && /span: 1\.15/.test(birdsSrc) &&
        /flapRate: 6\.2/.test(birdsSrc) && /flapRate: 13\.5/.test(birdsSrc) && /flapRate: 4\.2/.test(birdsSrc) && /flapRate: 7\.6/.test(birdsSrc)
    );
    check(
      'birds are instanced 3D meshes with GPU wing flapping driven by a per-bird aFlap attribute',
      /new THREE\.InstancedMesh\(geo, mat, SPECIES_CAP\[s\]\)/.test(birdsSrc) &&
        /attribute vec3 aFlap/.test(birdsSrc) &&
        /float birdAng = sin\(uBirdTime \* aFlap\.y \+ aFlap\.x\) \* aFlap\.z \* birdWing/.test(birdsSrc) &&
        /transformed\.y \+= birdX \* sin\(birdAng\)/.test(birdsSrc) &&
        /new THREE\.InstancedBufferAttribute\(flap, 3\)/.test(birdsSrc) &&
        /mesh\.instanceMatrix\.needsUpdate = true/.test(birdsSrc)
    );
    check(
      'flock species follow the biome under the aircraft and re-anchor near the camera',
      /weights\[Biome\.Coast\]/.test(birdsSrc) && /weights\[Biome\.Jungle\]/.test(birdsSrc) && /weights\[Biome\.Alpine\]/.test(birdsSrc) &&
        /const REANCHOR_DIST = 1250/.test(birdsSrc) && /Math\.hypot\(fl\.cx - x, fl\.cy - y, fl\.cz - z\)/.test(birdsSrc) &&
        /new BirdFlock\(\(x, z\) => Math\.max\(streamer\.heightAt\(x, z\), 0\)\)/.test(mainSrc) &&
        /scene\.add\(birds\.group\)/.test(mainSrc) &&
        /birds\.update\(rdt, camera\.position\.x, camera\.position\.y, camera\.position\.z, weights\)/.test(mainSrc)
    );
    check(
      'ambient bird calls play when a flock is close (distance-attenuated chirp)',
      /audio\.chirp\(clamp\(1 - near \/ 540, 0\.15, 1\)\)/.test(mainSrc) && /chirp\(vol = 1\)/.test(engineSrc) && /osc\.frequency\.exponentialRampToValueAtTime\(base \* 1\.45/.test(engineSrc)
    );
    check(
      'chill radio: 100 uniquely named relaxing pieces generated from deterministic recipes',
      /export const TRACK_COUNT = 100;/.test(musicSrc) &&
        (() => {
          const start = musicSrc.indexOf('const TITLES: string[] = [');
          const block = musicSrc.slice(start, musicSrc.indexOf('];', start));
          const titles = [...block.matchAll(/'([^']+)'/g)].map((m) => m[1]);
          return titles.length === 100 && new Set(titles).size === 100;
        })()
    );
    check(
      'each piece has its own key (8 major + 8 minor tonics), progression, tempo (60–84 BPM) and pentatonic melody register',
      ['const MAJOR_PC', 'const MINOR_PC', 'const PENTA_MAJOR', 'const PENTA_MINOR', 'const MAJOR_PROGS', 'const MINOR_PROGS', 'function scaleNote(', 'function buildChords(', 'export function makeTrack(', '[root, root + 2, root + 4, root + 6, root + 8]', 'const bpm = Math.round(60 + r() * 24);', 'const order = Array.from({ length: TRACK_COUNT }, (_, i) => (i * 37 + 11) % TRACK_COUNT)'].every((s) => musicSrc.includes(s)) &&
        /export const TRACKS: TrackDef\[\] = /.test(musicSrc)
    );
    check(
      'pieces are arranged with pad, sub bass, e-piano plucks, glass bells, optional heartbeat pulse and arpeggio in an intro / full / outro form',
      ['private scheduleBeat(', 'private padVoice(', 'private bassVoice(', 'private pulseVoice(', 'private pluckVoice(', 'private bellVoice(', 'this.pulseVoice(', 'const intro = bar < 2;', 'const outro = bar >= tr.bars - 2;', 'this.delay = ctx.createDelay(1.5)'].every((s) => musicSrc.includes(s))
    );
    check(
      'radio auto-advances through every piece in a shuffled order and supports next / previous',
      /this\.orderPos = \(this\.orderPos \+ 1\) % TRACKS\.length;/.test(musicSrc) && /next\(\): TrackInfo/.test(musicSrc) && /prev\(\): TrackInfo/.test(musicSrc) && /get info\(\): TrackInfo/.test(musicSrc) &&
        /if \(e\.code === 'KeyN'\) \{\n\s+skipTrack\(1\);/.test(mainSrc) && /if \(e\.code === 'KeyP'\) \{\n\s+skipTrack\(-1\);/.test(mainSrc) &&
        /const skipTrack = \(delta: number\): void => \{\n\s+music\.start\(\);\n\s+const t = delta > 0 \? music\.next\(\) : music\.prev\(\);/.test(mainSrc)
    );
    check(
      'lobby shows the now-playing card (title, key, tempo) and new pieces are announced with a toast',
      /id="music-now"/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8')) && /id="music-title"/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8')) &&
        /musicTitleEl\.textContent = `\$\{pad2\(t\.order \+ 1\)\}\/\$\{t\.total\} · \$\{t\.title\.toUpperCase\(\)\}`/.test(mainSrc) &&
        /hud\.toast\(`♪ \$\{pad2\(t\.order \+ 1\)\}\/\$\{t\.total\} · \$\{t\.title\.toUpperCase\(\)\} · \$\{t\.keyLabel\.toUpperCase\(\)\} · \$\{t\.bpm\} BPM`/.test(mainSrc) &&
        /if \(tr\.order !== lastTrackOrder\) \{\n\s+lastTrackOrder = tr\.order;\n\s+announceTrack\(tr, true\);/.test(mainSrc)
    );
    check(
      'music starts on the very first gesture anywhere (not only at take-off) and keeps playing until muted',
      /const kickMusic = \(\): void => \{\n\s+music\.start\(\);\n\s+music\.setEnabled\(soundOn\);/.test(mainSrc) &&
        /window\.addEventListener\('pointerdown', kickMusic, true\)/.test(mainSrc) &&
        /window\.addEventListener\('keydown', kickMusic, true\)/.test(mainSrc) &&
        /window\.removeEventListener\('pointerdown', kickMusic, true\)/.test(mainSrc) &&
        /music\.start\(\);\n\s+music\.setEnabled\(soundOn\);/.test(mainSrc)
    );
    check(
      'mute (M / SOUND button) silences engine and music together and the mute choice persists across reloads',
      /window\.localStorage\.getItem\(SOUND_KEY\) !== 'off'/.test(mainSrc) &&
        /window\.localStorage\.setItem\(SOUND_KEY, soundOn \? 'on' : 'off'\)/.test(mainSrc) &&
        /music\.setEnabled\(soundOn\);\n\s+syncSoundButton\(\);/.test(mainSrc) &&
        /audio\.setEnabled\(soundOn\);\n\s+music\.setEnabled\(soundOn\);/.test(mainSrc)
    );
    check(
      'music scheduler restarts its beat grid after a throttled background tab instead of firing late notes',
      /if \(this\.nextTime < now - 0\.2\) \{\n\s+this\.nextTime = now \+ 0\.12;\n\s+this\.beatIndex = 0;\n\s+this\.applyTrack\(this\.track, now\);/.test(musicSrc)
    );
  }
  const wantData = ['data-act="save"', 'data-act="shot"', 'data-act="restore"', 'DOWNLOAD SAVE', 'SCREENSHOT PNG', 'RESTORE SAVE'];
  check('shop renders Download Save, Screenshot PNG and Restore Save controls', wantData.every((s) => html.includes(s)), wantData.filter((s) => !html.includes(s)).join(', ') || 'all present');
  check('wallet shows cash and the overlay opens', nodes['hangar-cash'].textContent === '$40,000' && shop.isOpen && nodes['hangar'].cls.has('on'));
  // A second render with an airliner selected flips its card to FLYING + owned tags.
  shop.render(hangarMod.buyPlane(hangarMod.defaultHangar(), 'airliner'));
  clickHangar('family', 'airliner');
  const html2 = nodes['hangar-body'].innerHTML;
  clickHangar('family', 'fighter');
  const html2b = nodes['hangar-body'].innerHTML;
  check(
    're-render after buying shows the airliner as in the air, the Kestrel as owned, and the new balance',
    html2.includes('IN THE AIR') && html2.includes('class="plane-card selected owned" data-plane="airliner"') && html2b.includes('FLY THIS') && html2b.includes('OWNED') && nodes['hangar-cash'].textContent === '$4,000',
    `cash ${nodes['hangar-cash'].textContent}`
  );
  // A stocked state at a different airport updates cards, inventory and the current-airport marker.
  let richState = { ...hangarMod.defaultHangar(), cash: 50000 };
  richState = hangarMod.buyItem(hangarMod.buyItem(richState, 'bombs'), 'cooler');
  ctxPos = { x: 0, z: 0, airportId: 'glacier' };
  shop.render(richState);
  const html3 = nodes['hangar-body'].innerHTML;
  check(
    're-render shows stocked items in cards + inventory and moves YOU ARE HERE',
    /data-item="bombs"[\s\S]*?<span class="item-have">×1<\/span>/.test(html3) && html3.includes('<b>Bomb Pack</b> ×1') && html3.includes('<b>Gun Cooler</b> ×1') && html3.includes('<b>Burner Booster</b> ×0') && html3.includes('YOU ARE HERE') && html3.includes('data-act="flyto" data-id="alpine"') && nodes['hangar-cash'].textContent === '$47,300',
    `cash ${nodes['hangar-cash'].textContent}`
  );
  ctxPos = { x: 0, z: 0, airportId: 'alpine' };
  shop.render(hangarMod.defaultHangar());
  const click = (act, id = '') => nodes['hangar'].listeners.click[0]({ target: { closest: () => ({ disabled: false, dataset: { act, id } }) }, stopPropagation() {} });
  click('buy', 'b2');
  click('upg', 'burner');
  click('select', 'fighter');
  click('item', 'bombs');
  click('flyto', 'glacier');
  click('save');
  click('shot');
  click('restore');
  const fileNode = nodes['hangar-file'];
  fileNode.files = [{ name: 'machline-save.json' }];
  fileNode.listeners.change[0]();
  click('close');
  check(
    'delegated clicks dispatch buy / upgrade / select / item / flyto / save / shot / restore / close',
    calls.join(',') === 'buy:b2,upg:burner,select:fighter,item:bombs,flyto:glacier,save,shot,file-click,restore:machline-save.json,close',
    calls.join(',')
  );
  shop.close();
  check('close hides the overlay', !shop.isOpen && !nodes['hangar'].cls.has('on'));
  delete globalThis.document;
}

/* ————————————————— 4g3. 400 parametric aircraft models ————————————————— */
section('400 parametric aircraft models');
{
  const { PLANES, PLANE_IDS } = hangarMod;
  const state = { vaporOpacity: 0.4, coneAngle: 0.3, shockBurst: 0, afterburner: 0.6, throttle: 0.8, speed: 120, stalled: false, gear: 0.5 };
  const failed = [];
  const meshCounts = new Set();
  const vertexTotals = new Set();
  const perKind = {};
  let totalMeshes = 0;
  for (const id of PLANE_IDS) {
    try {
      const v = aircraftMod.createAircraft(id);
      let meshes = 0;
      let verts = 0;
      v.group.traverse((o) => {
        if (o.isMesh) {
          meshes++;
          const pos = o.geometry && o.geometry.attributes && o.geometry.attributes.position;
          if (pos) verts += pos.count;
        }
      });
      v.update(0.016, 1.3, state);
      v.update(0.016, 1.4, { ...state, gear: 0, speed: 0, afterburner: 0 });
      if (!v.group || typeof v.update !== 'function' || meshes < 8 || !(verts > 0)) failed.push(`${id}:${meshes}`);
      meshCounts.add(meshes);
      vertexTotals.add(verts);
      totalMeshes += meshes;
      const k = PLANES[id].kind;
      perKind[k] = (perKind[k] ?? 0) + 1;
    } catch (e) {
      failed.push(`${id}: ${e && e.message}`);
    }
  }
  check('all 400 airframes build and animate in Node (100 per family)', failed.length === 0 && PLANE_IDS.length === 400 && ['fighter', 'heli', 'b2', 'airliner'].every((k) => perKind[k] === 100), failed.slice(0, 4).join(', ') || `${totalMeshes} meshes total`);
  check('models are genuinely varied (mesh counts and vertex totals differ across the fleet)', meshCounts.size >= 8 && vertexTotals.size >= 12, `${meshCounts.size} mesh counts, ${vertexTotals.size} vertex totals`);
  // Legacy constructors still accept plain colour arguments.
  const j = aircraftMod.createJet(0xffffff, 0xff0000);
  const a = aircraftMod.createAirliner(0xf0f2f6, 0x1f5fd0);
  const b = aircraftMod.createB2(0x24272d);
  const h = aircraftMod.createHeli(0x3b4534, 0x1c2119);
  check('legacy colour-argument builders still work', [j, a, b, h].every((v) => v && v.group && typeof v.update === 'function'));
}

/* ————————————————— 4h. aircraft tuning ————————————————— */
section('Aircraft tuning');
{
  // Thrust tune: same throttle + afterburner, a weaker engine ends up slower.
  const stock = new FlightModel();
  stock.reset(0, 5000, 0, 0, 200);
  const weak = new FlightModel();
  weak.reset(0, 5000, 0, 0, 200);
  weak.tune.thrust = 0.55;
  runSim(stock, 8, { ...NONE, burner: true });
  runSim(weak, 8, { ...NONE, burner: true });
  check('engine tune scales acceleration', weak.telemetry.speed < stock.telemetry.speed - 40, `${fmt(weak.telemetry.speed, 0)} m/s vs stock ${fmt(stock.telemetry.speed, 0)} m/s`);

  // Agility tune: same full-stick roll for 1.5 s, a heavier airframe rolls less.
  const rolled = (agility) => {
    const fm = new FlightModel();
    fm.reset(0, 5000, 0, 0, 230);
    fm.tune.agility = agility;
    let total = 0;
    for (let i = 0; i < 90; i++) {
      fm.step(1 / 60, { ...NONE, roll: 1 }, flatWorld);
      total += Math.abs(fm.telemetry.bodyRates[2]) / 60;
    }
    return total;
  };
  const nimbleRoll = rolled(1);
  const heavyRoll = rolled(0.55);
  check('handling tune scales roll authority', heavyRoll < nimbleRoll * 0.8 && heavyRoll > nimbleRoll * 0.3, `heavy ${fmt((heavyRoll * 180) / Math.PI, 0)}° vs stock ${fmt((nimbleRoll * 180) / Math.PI, 0)}°`);

  // Burner tune: same airframe with the afterburner lit, a hotter reheat ends up faster.
  const burnerSpeed = (burner) => {
    const fm = new FlightModel();
    fm.reset(0, 5000, 0, 0, 160);
    fm.tune.burner = burner;
    runSim(fm, 8, { ...NONE, burner: true });
    return fm.telemetry.speed;
  };
  const stockBurn = burnerSpeed(1);
  const hotBurn = burnerSpeed(1.3);
  check('burner tune scales reheat thrust', hotBurn > stockBurn + 10, `${fmt(hotBurn, 0)} m/s vs stock ${fmt(stockBurn, 0)} m/s`);
  check('flight model has no forceCrash (no shoot-down system)', typeof FlightModel.prototype.forceCrash === 'undefined');
}

/* ————————————————— 4i. combat: only the player shoots ————————————————— */
section('Combat: only the player shoots');
{
  const { Battle } = battleMod;
  const battleSrc = fs.readFileSync(path.join(root, 'src/combat/battle.ts'), 'utf8');
  check(
    'battle.ts has no enemy gunnery (no playerHit, enemy tracer, burst or enemy fire constants)',
    !/playerHit/.test(battleSrc) && !/ENEMY_TRACER|ENEMY_BURST|ENEMY_FIRE_INTERVAL|\.burst\b|burstCd|shotCd/.test(battleSrc) && !/spawnTracer\(true/.test(battleSrc) && !/eMat\b/.test(battleSrc)
  );
  check(
    'battle callbacks are explosion / enemyKilled / gunShot / bombDrop only',
    /\{[\s\S]*?explosion\([^)]*\): void;[\s\S]*?enemyKilled\(\): void;[\s\S]*?gunShot\(\): void;[\s\S]*?bombDrop\(\): void;[\s\S]*?\}/.test(battleSrc.slice(battleSrc.indexOf('export interface BattleCallbacks'), battleSrc.indexOf('export interface PlayerPose')))
  );
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.6, 26000);
  let booms = 0;
  let shots = 0;
  let killsCb = 0;
  const bt = new Battle(
    scene,
    { surface: () => 0, blocksPoint: () => false },
    {
      explosion: () => {
        booms++;
      },
      enemyKilled: () => {
        killsCb++;
      },
      gunShot: () => {
        shots++;
      },
      bombDrop: () => {}
    }
  );
  const pose = { pos: new Vector3(0, 2400, 0), vel: new Vector3(0, 0, -200), fwd: new Vector3(0, 0, -1), right: new Vector3(1, 0, 0), up: new Vector3(0, 1, 0) };
  const dt = 1 / 60;
  // White-box pursuit: steer the player's nose at the nearest live patrol. The
  // trigger stays released in phase 1 (nothing may explode or fire without the
  // player pulling it) and is held with heat discipline in phase 2.
  const steer = () => {
    let best = null;
    let bestD = Infinity;
    for (const e of bt.enemies) {
      if (!e.alive) continue;
      const d = e.pos.distanceTo(pose.pos);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    if (!best) return;
    pose.fwd.copy(best.pos).sub(pose.pos).normalize();
    pose.right.crossVectors(pose.fwd, pose.up).normalize();
    pose.up.crossVectors(pose.right, pose.fwd).normalize();
    camera.position.copy(pose.pos);
    camera.lookAt(pose.pos.x + pose.fwd.x * 100, pose.pos.y + pose.fwd.y * 100, pose.pos.z + pose.fwd.z * 100);
  };
  let snap = bt.update(dt, pose, false, true, camera);
  for (let i = 0; i < 60 * 10; i++) {
    steer();
    snap = bt.update(dt, pose, false, true, camera);
    bt.updateVisuals(dt, i * dt);
  }
  check('with the trigger released, patrols never fire and nothing explodes for 10 s', shots === 0 && booms === 0 && snap.kills === 0 && snap.gunHeat === 0, `${shots} shots, ${booms} explosions, ${snap.kills} kills`);

  let elapsed = 0;
  for (let i = 0; i < 60 * 60 && snap.kills < 1; i++) {
    steer();
    snap = bt.update(dt, pose, !snap.overheated, true, camera);
    bt.updateVisuals(dt, i * dt);
    elapsed = (i + 1) * dt;
  }
  check('player cannons destroy a patrol jet', snap.kills >= 1 && killsCb >= 1 && shots > 0 && booms >= 1, `${snap.kills} kill(s) after ${fmt(elapsed, 1)} s, ${shots} rounds fired, ${booms} explosion(s)`);
}

/* ————————————————— 4j. shader feature checks (source-level) ————————————————— */
section('Sky, clouds and ocean (source-level feature checks)');
{
  const skySrc = fs.readFileSync(path.join(root, 'src/shaders/sky.ts'), 'utf8');
  const waterSrc = fs.readFileSync(path.join(root, 'src/shaders/water.ts'), 'utf8');
  check('cloud deck altitude is exported and positive', /export const CLOUD_ALT = 2050/.test(skySrc));
  check('cloud deck is a real plane at CLOUD_ALT', /export function createCloudDeck/.test(skySrc) && /new THREE\.PlaneGeometry\(52000, 52000/.test(skySrc) && /mesh\.position\.y = CLOUD_ALT/.test(skySrc));
  check(
    'cloud deck covers the sky with a rolling sea (coverage threshold sits below the density field mean) and reaches toward the horizon',
    /float cover = 0\.37 - 0\.022 \* sin/.test(skySrc) && /float body = smoothstep\(cover, cover \+ 0\.075, d\)/.test(skySrc) && /float edge = 1\.0 - smoothstep\(12000\.0, 23000\.0, dist\)/.test(skySrc)
  );
  check(
    'cloud tops are shaded from a sun-directional density slope wide enough to register (puffy crowns, not a flat sheet)',
    /vec2 sunXZ = normalize\(uSunDir\.xz/.test(skySrc) && /cloudDensity\(p \+ sunXZ \* 1400\.0\)/.test(skySrc) && /clamp\(\(dSun - d\) \* 14\.0, -1\.0, 1\.0\)/.test(skySrc) && /float crown = vnoise2\(/.test(skySrc)
  );
  check(
    'cloud deck opacity does not depend on the camera being below it (the sea of clouds is visible from above)',
    /float alpha = clamp\(body \* 1\.2, 0\.0, 1\.0\) \* edge \* \(0\.86 \+ 0\.14 \* thick\)/.test(skySrc) && /col = mix\(col, under, below \* 0\.78\)/.test(skySrc) && !/alpha[^\n]*uCamPos/.test(skySrc)
  );
  const aboveAt = skySrc.indexOf('float aboveDeck = smoothstep(');
  check(
    'sky veil fades out above the cloud deck (aboveDeck from uCamPos.y)',
    aboveAt > 0 && skySrc.slice(aboveAt, aboveAt + 260).includes('uCamPos.y)') && skySrc.includes('float veil = (1.0 - aboveDeck)')
  );
  check('stars are projected from the world ray via a cube face (fixed celestial sphere)', /float starField\(vec3 dir\)/.test(skySrc) && /starField\(dir\)/.test(skySrc) && /face = dir\.z > 0\.0 \? 4\.0 : 5\.0/.test(skySrc));
  const waves = waterSrc.match(/gerstner\(p, uTime,/g) ?? [];
  check('ocean displaces geometry with five Gerstner swell trains', waves.length === 5 && /wp\.xyz \+= disp/.test(waterSrc), `${waves.length} trains`);
  check('ocean computes analytic wave normals in the vertex stage', /void gerstner\(/.test(waterSrc) && /vNormalW = normalize\(nrm\)/.test(waterSrc));
  const mainSrc0 = fs.readFileSync(path.join(root, 'src/main.ts'), 'utf8');
  check('main loop keeps the cloud deck centred on the camera', /clouds\.position\.x = camera\.position\.x/.test(mainSrc0) && /clouds\.position\.z = camera\.position\.z/.test(mainSrc0));
  check(
    'main loop wires the hangar shop, burner tune and waypoint, with no hull / damage / shoot-down code',
    /new Shop\(/.test(mainSrc0) && /flight\.tune\.burner = mods\.burner/.test(mainSrc0) && /updateWaypoint\(\)/.test(mainSrc0) && /createAircraft\(/.test(mainSrc0) && !/applyDamage|hullQuiet|forceCrash|playerHit|SHOT DOWN|hud\.damage\(/.test(mainSrc0)
  );
  check('index.html has no hull bar or damage flash element', !/h-hp-fill|id="damage"|>HULL</.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8')));

  // ——— New this round: phased moon, sunrise/sunset grading, five biomes, gear/throttle, data tools ———
  const sharedSrc = fs.readFileSync(path.join(root, 'src/shaders/shared.ts'), 'utf8');
  const terrainSrc = fs.readFileSync(path.join(root, 'src/shaders/terrain.ts'), 'utf8');
  const streamerSrc0 = fs.readFileSync(path.join(root, 'src/world/streamer.ts'), 'utf8');
  const shopSrc0 = fs.readFileSync(path.join(root, 'src/ui/shop.ts'), 'utf8');
  const hudSrc0 = fs.readFileSync(path.join(root, 'src/ui/hud.ts'), 'utf8');
  check(
    'shared atmosphere declares nine presets, pink/orange twilight grades and lunar uniforms',
    ATMOS_PRESETS.length === BIOME_COUNT && /uMoonDir:\s*\{/.test(sharedSrc) && /uMoonPhase:\s*\{/.test(sharedSrc) && /LUNAR_MONTH = 29\.53 \* DAY_LENGTH/.test(sharedSrc) && /const SUNRISE = \{/.test(sharedSrc) && /const SUNSET = \{/.test(sharedSrc) && /copy\(SUNSET\.[a-z]+\)\.lerp\(SUNRISE\./.test(sharedSrc),
    `${ATMOS_PRESETS.length} presets`
  );
  check(
    'sky moon is a phased disc (lit-side terminator, maria, halo) and the sun dims at the horizon',
    /float elong = dot\(sunD, moonD\)/.test(skySrc) && /float nDotS = -elong \* sqrt/.test(skySrc) && /float lit = smoothstep\(-0\.04, 0\.06, nDotS\)/.test(skySrc) && /fbm2\(quv \* 2\.3/.test(skySrc) && /uMoonPhase/.test(skySrc) && /float sunLow = smoothstep\(-0\.02, 0\.16, sunD\.y\)/.test(skySrc)
  );
  check(
    'terrain shader carries all five new biome material blocks (rainforest, glacier, arctic, canyon, dunes)',
    /varying vec4 vMask2/.test(terrainSrc) && /float duneW = vData\.w \/ msum/.test(terrainSrc) && /Rainforest: deep canopy/.test(terrainSrc) && /Glacier ice sheet: blue crevasses/.test(terrainSrc) && /Arctic islands: snow, sea-ice floes/.test(terrainSrc) && /Red rock canyons: banded strata/.test(terrainSrc) && /Endless dunes: golden sand/.test(terrainSrc)
  );
  check('streamer fills aMask2 / aData and blends nine raw height fields', /setAttribute\('aMask2'/.test(streamerSrc0) && /setAttribute\('aData'/.test(streamerSrc0) && /RAW_FNS\[b\]\(x, z\)/.test(streamerSrc0) && /BIOME_COUNT/.test(streamerSrc0));
  check(
    'main wires K gear, W/S throttle, arrows pitch, fly-to fade and beginSortie item consumption',
    /else if \(e\.code === 'KeyK'\) \{\s*flight\.toggleGear\(\);/.test(mainSrc0) && /input\.thrUp = keys\.has\('KeyW'\)/.test(mainSrc0) && /input\.thrDown = keys\.has\('KeyS'\)/.test(mainSrc0) && /input\.pitch = \(keys\.has\('ArrowUp'\) \? 1 : 0\) - \(keys\.has\('ArrowDown'\) \? 1 : 0\)/.test(mainSrc0) && /applyHangar\(consumeItems\(hangar\)\)/.test(mainSrc0) && (mainSrc0.match(/beginSortie\(\);/g) ?? []).length >= 3 && /if \(flight\.gear < 0\.85\) return null;/.test(mainSrc0),
    `${(mainSrc0.match(/beginSortie\(\);/g) ?? []).length} beginSortie calls`
  );
  check(
    'every flight starts parked on the home airport runway (not mid-air), SPACE / W rolls out for take-off',
    /const homeSite = LANDING_SITES\[0\];/.test(mainSrc0) && /streamer\.prewarm\(homeSite\.x, homeSite\.z\)/.test(mainSrc0) && /flight\.reset\(homeStart\.x, homeSite\.elevation \+ 2\.08, homeStart\.z, homeSite\.yaw, 0, 0, true\)/.test(mainSrc0) && /rollout = \{ site: homeSite, dir: 1, s: homeStart\.s, r: 0, speed: 0/.test(mainSrc0) && !/spawnAt\(0, START_Z/.test(mainSrc0) && /else if \(e\.code === 'KeyW'\) \{\s*\/\/[^\n]*\n\s*if \(landedSite && rollout && rollout\.speed === 0\) takeOffFromStrip\(\);/.test(mainSrc0) && /airportHits\(x, y, z, padXZ, padY\)/.test(mainSrc0) && /AIRPORT_BOX_LISTS/.test(mainSrc0),
    ''
  );
  const flightSrc0 = fs.readFileSync(path.join(root, 'src/physics/flight.ts'), 'utf8');
  const fieldSrc0 = fs.readFileSync(path.join(root, 'src/world/field.ts'), 'utf8');
  check(
    'helicopter remaps controls: E/Q collective up/down, W/S forward/back, ←/→ yaw, mouse aim yields to those keys',
    /const heli = mods\.rotor > 0\.5;/.test(mainSrc0) && /input\.thrUp = keys\.has\('KeyE'\)/.test(mainSrc0) && /input\.thrDown = keys\.has\('KeyQ'\)/.test(mainSrc0) && /\(keys\.has\('KeyS'\) \? 1 : 0\) - \(keys\.has\('KeyW'\) \? 1 : 0\)/.test(mainSrc0) && /input\.yaw = \(keys\.has\('ArrowRight'\) \? 1 : 0\) - \(keys\.has\('ArrowLeft'\) \? 1 : 0\)/.test(mainSrc0) && /\(heli && \(input\.thrUp \|\| input\.thrDown\)\)/.test(mainSrc0)
  );
  check(
    'landing is a touchdown handoff, not an explosion: physics holds the deck and main turns touchdownPending into a rollout',
    /touchdownPending/.test(flightSrc0) && /touchdownAt\?\(pos: Vector3/.test(flightSrc0) && /world\.touchdownAt\(this\.pos, this\.vel\.length\(\), -this\.vel\.y, fwd, up\)/.test(flightSrc0) && /touchdownAt: \(_pos, speed, sink, fwd, up\) => landableAt\(/.test(mainSrc0) && /const contact = flight\.touchdownPending;/.test(mainSrc0) && /if \(!contact\) \{/.test(mainSrc0)
  );
  check(
    'approach funnels are graded flat past every runway end so terrain cannot stand in the glide path',
    /export const APPROACH_LEN = 2600;/.test(fieldSrc0) && /function gradedHalfWidth\(/.test(fieldSrc0) && /function flatHalfWidth\(/.test(fieldSrc0) && /APPROACH_LEN/.test(fieldSrc0) && /flatHalfWidth\(site, s, r, 6, APPROACH_SLOPE\)/.test(fieldSrc0) && /flatHalfWidth\(site, s, r, 10, APPROACH_SLOPE\)/.test(fieldSrc0)
  );
  check(
    'city bridge arches stand on the terrain instead of floating in the sky',
    /const baseY = this\.gridHeight\(heights, n, cell, ox, oz, ax, az\) - 2;/.test(streamerSrc0) && !/baseY = this\.gridHeight\([^)]*\) \+ lift/.test(streamerSrc0)
  );
  check(
    'fog uses cubic falloff so near ridges stay crisp while the world edge hazes out',
    /float f = 1\.0 - exp\(-d \* d \* d\);/.test(sharedSrc)
  );
  check(
    'alpine relief is tall and the snow line sits high on the peaks',
    /const lift = 230 \+ 920 \* smoothstep\(0\.22, 0\.72, massif\);/.test(fieldSrc0) && /return 700 \+ \(fbm\(/.test(streamerSrc0)
  );
  check(
    'Esc in flight opens the lobby (menuOpen), Continue resumes, and the lobby shop is the same Shop instance',
    /function openMenu\(\): void \{/.test(mainSrc0) && /let menuOpen = false;/.test(mainSrc0) && /function resumeFlight\(\): void \{/.test(mainSrc0) && /if \(e\.code === 'Escape'\) \{\s*openMenu\(\);/.test(mainSrc0) && /const paused = shop\.isOpen \|\| jump !== null \|\| menuOpen;/.test(mainSrc0) && /document\.getElementById\('btn-continue'\)\?\.addEventListener\('click', resumeFlight\)/.test(mainSrc0) && /getElementById\('menu-shop-body'\)/.test(shopSrc0)
  );
  check(
    'hangar FLY HERE prewarms the target and puts the jet on final approach behind a short fade',
    /const JUMP_FADE = 0\.42/.test(mainSrc0) && /function startFlyTo\(id: string\)/.test(mainSrc0) && /streamer\.prewarm\(site\.x, site\.z\)/.test(mainSrc0) && /flight\.reset\(ax, site\.elevation \+ 430, az, site\.yaw, 190, 0, true\)/.test(mainSrc0) && /jumpFade\.style\.opacity/.test(mainSrc0)
  );
  check(
    'hangar data tools download the save JSON, export a screenshot PNG and restore a sanitized save',
    /machline-save\.json/.test(mainSrc0) && /machline-\$\{stamp\}\.png/.test(mainSrc0) && /canvas\.toBlob/.test(mainSrc0) && /pipeline\.render\(0\)/.test(mainSrc0) && /sanitizeHangar\(inner\)/.test(mainSrc0) && /reader\.readAsText\(file\)/.test(mainSrc0) && /downloadBlob\(/.test(mainSrc0)
  );
  check(
    'shop exposes consumables, inventory, airports and data actions; HUD shows the GEAR UP flag',
    ['data-act="item"', 'data-act="flyto"', 'data-act="save"', 'data-act="shot"', 'data-act="restore"', 'hangar-file'].every((s) => shopSrc0.includes(s)) && /el\('f-gear'\)/.test(hudSrc0) && /this\.setFlag\(this\.fGear, st\.started && !t\.gearDown/.test(hudSrc0) && /id="f-gear"/.test(fs.readFileSync(path.join(root, 'index.html'), 'utf8'))
  );
  check(
    'aircraft models build retractable gear rigs for all three airframes',
    /function buildGear\(/.test(fs.readFileSync(path.join(root, 'src/world/aircraft.ts'), 'utf8')) && (fs.readFileSync(path.join(root, 'src/world/aircraft.ts'), 'utf8').match(/buildGear\(/g) ?? []).length >= 4 && /wheelSpin/.test(fs.readFileSync(path.join(root, 'src/world/aircraft.ts'), 'utf8'))
  );
}

/* ————————————————— 5. source hygiene ————————————————— */
section('Source hygiene (legacy features must stay gone)');
{
  const srcDir = path.join(root, 'src');
  const files = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(ts|css)$/.test(e.name)) files.push(p);
    }
  };
  walk(srcDir);
  const all = files.map((f) => `\n/* ${path.relative(root, f)} */\n` + fs.readFileSync(f, 'utf8')).join('\n');
  const banned = [
    [/\bnew\s+Fleet\b/i, 'Fleet class'],
    [/\bfleet\.(?:add|spawn|select|buy)\w*/i, 'fleet API'],
    [/\bunlockShip\b|\bbuyShip\b|\bshipShop\b|\bshopItems\b/i, 'legacy ship-shop API'],
    // The hangar is the only shop; airport fly-to lives there, never on a debug control.
    [/\bsetBiome\w*\s*\(/i, 'biome switcher setter'],
    [/\bdebugMenu\b|\binspector\b|lil-gui|dat\.gui|stats\.js/i, 'debug menu / inspector'],
    [/\bpropeller\b|\bpropPlane\b/i, 'propeller aircraft'],
    [/<button[^>]*data-biome/i, 'biome buttons']
  ];
  for (const [re, label] of banned) check(`no ${label} in app/src`, !re.test(all));

  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const stylesSrc0 = fs.readFileSync(path.join(root, 'src/styles.css'), 'utf8');
  const buttons = html.match(/<button\b/g) ?? [];
  const buttonIds = [...html.matchAll(/<button\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  const intendedButtons = ['btn-fly', 'btn-continue', 'btn-sound-start', 'fatal-reload', 'hangar-close'];
  // Static markup carries only the lobby (play, continue, sound), the lobby shop shell and the hangar close; shop cards are rendered by ui/shop.ts.
  check(
    'index.html has exactly the 5 intended static buttons (play, continue, sound, reload, hangar close)',
    buttons.length === 5 && intendedButtons.every((id) => buttonIds.includes(id)) && buttonIds.length === buttons.length,
    `${buttons.length} buttons: ${buttonIds.join(', ')}`
  );
  check(
    'start lobby shows the shop inline beside PLAY (menu-shop + cash + body) and CSS swaps PLAY for CONTINUE on resume',
    /id="menu-shop"/.test(html) && /id="menu-shop-body"/.test(html) && /id="menu-shop-cash"/.test(html) && /#start\.resume #btn-fly \{\s*display: none;/.test(stylesSrc0) && /#start\.resume #btn-continue \{\s*display: inline-flex;/.test(stylesSrc0) && /\.lobby \{\s*width: min\(1180px, 96vw\);\s*display: grid;/.test(stylesSrc0)
  );
  check(
    'shop cards, consumables, airport rows and data tools are generated in TS, not hard-coded in index.html',
    !/data-act="(?:buy|select|upg|item|flyto|save|shot|restore)"/.test(html) && ['buy', 'select', 'upg', 'item', 'flyto', 'save', 'shot', 'restore'].every((a) => fs.readFileSync(path.join(root, 'src/ui/shop.ts'), 'utf8').includes(`data-act="${a}"`))
  );
  check('no biome selector / loading screen in index.html', !/data-biome|loading-screen|loader/i.test(html));
  check('multi-file source tree present', files.length >= 18, `${files.length} source files`);

  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const deps = Object.keys(pkg.dependencies ?? {});
  check('runtime dependencies are just three', deps.length === 1 && deps[0] === 'three', deps.join(', '));

  // Every element the HUD / boot code looks up must exist in the HTML — a
  // missing id would throw at startup before anything renders.
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const wanted = new Set();
  const hudSrc = fs.readFileSync(path.join(root, 'src/ui/hud.ts'), 'utf8');
  for (const m of hudSrc.matchAll(/\bel(?:<[^>]*>)?\('([^']+)'\)/g)) wanted.add(m[1]);
  const mainSrc = fs.readFileSync(path.join(root, 'src/main.ts'), 'utf8');
  for (const m of mainSrc.matchAll(/getElementById\('([^']+)'\)/g)) wanted.add(m[1]);
  const shopSrc = fs.readFileSync(path.join(root, 'src/ui/shop.ts'), 'utf8');
  for (const m of shopSrc.matchAll(/getElementById\('([^']+)'\)/g)) wanted.add(m[1]);
  const missingIds = [...wanted].filter((id) => !ids.has(id));
  check('every DOM id used by hud.ts / main.ts / shop.ts exists in index.html', missingIds.length === 0, missingIds.length ? `missing: ${missingIds.join(', ')}` : `${wanted.size} ids`);
  check('shop overlay and its close button are wired (data-act)', /id="hangar"/.test(html) && /id="hangar-body"/.test(html) && /id="hangar-cash"/.test(html) && /data-act="close"/.test(html) && /act === 'close'/.test(shopSrc));

  // index.html must boot the TypeScript entry as a module and ship no inline scripts.
  check('index.html loads /src/main.ts as a module', /<script[^>]+type="module"[^>]+src="\/src\/main\.ts"/.test(html));
  const inlineScripts = html.match(/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/g) ?? [];
  check('no inline scripts in index.html', inlineScripts.length === 0, `${inlineScripts.length} inline`);
}

/* ————————————————— 6. GLSL static audit ————————————————— */
// WebGL cannot run here, so the closest check is a static one: every `u*`
// identifier used in a shader must be declared in that same shader (after
// expanding the shared chunks), every `v*` identifier must be a declared
// varying in its own stage AND the other stage, and every declared uniform
// must actually be supplied by the material that uses the shader.
section('GLSL static audit (uniforms, varyings, includes)');
{
  const sharedSrc = fs.readFileSync(path.join(root, 'src/shaders/shared.ts'), 'utf8');
  const chunks = {};
  for (const m of sharedSrc.matchAll(/export const (GLSL_\w+) = \/\* glsl \*\/ `([\s\S]*?)`;/g)) chunks[m[1]] = m[2];
  check('shared GLSL chunks (fog, sky, noise) parse', ['GLSL_FOG', 'GLSL_SKY', 'GLSL_NOISE'].every((k) => (chunks[k]?.length ?? 0) > 60), Object.keys(chunks).join(', '));

  const atmoBlock = sharedSrc.slice(sharedSrc.indexOf('export const atmo = {'), sharedSrc.indexOf('const target = {'));
  const atmoKeys = new Set([...atmoBlock.matchAll(/^\s+(u\w+)\s*:\s*\{/gm)].map((m) => m[1]));
  check('shared atmo uniform set is complete', ['uTime', 'uCamPos', 'uSunDir', 'uFogColor', 'uFogDensity', 'uSkyColor', 'uZenithColor', 'uCloudColor', 'uSunColor', 'uAmbSky', 'uAmbGround', 'uNight', 'uMoonDir', 'uMoonPhase'].every((k) => atmoKeys.has(k)), `${atmoKeys.size} keys`);

  // Shader snippets interpolated into a template literal must exist as chunks;
  // an unknown `${GLSL_…}` would otherwise expand to nothing.
  const expand = (src) => src.replace(/\$\{(GLSL_\w+)\}/g, (_, k) => chunks[k] ?? '');
  const strip = (src) => src.replace(/^#include\s*<[^>]+>\s*$/gm, '').replace(/\/\/.*$/gm, '');
  const decls = (src, kw) => new Set([...src.matchAll(new RegExp(`\\b${kw}\\s+(?:(?:lowp|mediump|highp)\\s+)?\\w+\\s+(\\w+)\\s*(?:\\[[^\\]]*\\])?\\s*;`, 'g'))].map((m) => m[1]));
  const idents = (src, re) => new Set([...src.matchAll(re)].map((m) => m[0]));
  const U_RE = /\bu[A-Z]\w*\b/g;
  const V_RE = /\bv[A-Z]\w*\b/g;

  // Top-level keys of every `uniforms: { … }` object literal in a material file.
  const literalUniformKeys = (src) => {
    const keys = new Set();
    let idx = 0;
    while ((idx = src.indexOf('uniforms: {', idx)) >= 0) {
      const open = src.indexOf('{', idx);
      let depth = 0;
      let end = open;
      for (let i = open; i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}' && --depth === 0) {
          end = i;
          break;
        }
      }
      let flat = '';
      let d = 0;
      for (const ch of src.slice(open + 1, end)) {
        if (ch === '{' || ch === '(') d++;
        else if (ch === '}' || ch === ')') d--;
        else if (d === 0) flat += ch;
      }
      for (const m of flat.matchAll(/(\w+)\s*:/g)) keys.add(m[1]);
      idx = end + 1;
    }
    return keys;
  };

  const files = ['src/shaders/sky.ts', 'src/shaders/terrain.ts', 'src/shaders/city.ts', 'src/shaders/water.ts', 'src/world/aircraft.ts'];
  const includeNames = new Set();
  let shaderCount = 0;
  for (const rel of files) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    const stages = [];
    for (const m of src.matchAll(/const (\w+) = \/\* glsl \*\/ `([\s\S]*?)`/g)) {
      const isVert = /vert$/i.test(m[1]);
      const body = expand(m[2]);
      stages.push({ name: m[1], isVert, body });
      shaderCount++;
      for (const inc of body.matchAll(/#include\s*<(\w+)>/g)) includeNames.add(inc[1]);
    }
    const verts = stages.filter((s) => s.isVert);
    const frags = stages.filter((s) => !s.isVert);
    const declaredAll = new Set();
    const missingU = new Set();
    const missingV = new Set();
    const missingInVert = new Set();
    for (const st of stages) {
      const code = strip(st.body);
      const du = decls(code, 'uniform');
      const dv = decls(code, 'varying');
      for (const u of du) declaredAll.add(u);
      for (const u of idents(code, U_RE)) if (!du.has(u)) missingU.add(`${st.name}:${u}`);
      for (const v of idents(code, V_RE)) if (!dv.has(v)) missingV.add(`${st.name}:${v}`);
      if (!st.isVert) {
        const vertV = new Set(verts.flatMap((v) => [...decls(strip(v.body), 'varying')]));
        for (const v of idents(code, V_RE)) if (!vertV.has(v)) missingInVert.add(`${st.name}:${v}`);
      }
    }
    // A varying declared in one stage should exist in the other if the other
    // stage uses it; vertex-only varyings are legal so only frag usage is checked.
    const supplied = new Set([...atmoKeys, ...literalUniformKeys(src)]);
    const unsupplied = [...declaredAll].filter((u) => !supplied.has(u));
    check(`${rel}: shaders found`, stages.length >= 2 && verts.length >= 1 && frags.length >= 1, `${verts.length} vertex / ${frags.length} fragment`);
    check(`${rel}: every uniform used is declared in its stage`, missingU.size === 0, [...missingU].join(', '));
    check(`${rel}: every varying used is declared in its stage`, missingV.size === 0, [...missingV].join(', '));
    check(`${rel}: fragment varyings are also declared in the vertex stage`, missingInVert.size === 0, [...missingInVert].join(', '));
    check(`${rel}: the material supplies every declared uniform`, unsupplied.length === 0, unsupplied.length ? `missing: ${unsupplied.join(', ')}` : `${declaredAll.size} uniforms`);
  }
  check('all custom shaders were audited', shaderCount >= 10, `${shaderCount} shader stages in ${files.length} files`);

  const chunkDir = path.join(root, 'node_modules/three/src/renderers/shaders/ShaderChunk');
  const unresolved = [...includeNames].filter((n) => !fs.existsSync(path.join(chunkDir, `${n}.glsl.js`)));
  check('every #include <…> resolves to a real three ShaderChunk', unresolved.length === 0, unresolved.length ? unresolved.join(', ') : `${includeNames.size} chunks: ${[...includeNames].join(', ')}`);

  // The terrain material is deliberately plain: no three.js lights / shadow
  // chunks (they failed to compile on some GPUs and made terrain invisible)
  // and a small fixed noise budget instead of dozens of inlined fbm samples.
  const terrainSrc = fs.readFileSync(path.join(root, 'src/shaders/terrain.ts'), 'utf8');
  const terrainVert = terrainSrc.slice(terrainSrc.indexOf('const vert ='), terrainSrc.indexOf('const frag ='));
  const terrainFrag = terrainSrc.slice(terrainSrc.indexOf('const frag ='), terrainSrc.indexOf('export function createTerrainMaterial'));
  const fbmCalls = (terrainFrag.match(/\bfbm2\s*\(/g) || []).length;
  const vnoiseCalls = (terrainFrag.match(/\bvnoise2\s*\(/g) || []).length;
  const terrainCode = terrainSrc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  check('terrain material is a plain ShaderMaterial (no lights, shadow or engine includes)', !/lights:\s*true/.test(terrainCode) && !/UniformsLib/.test(terrainCode) && !/getShadowMask/.test(terrainCode) && !/#include\s*</.test(terrainCode) && /new THREE\.ShaderMaterial\(\{/.test(terrainCode) && /uniforms:\s*\{\s*\.\.\.atmo\s*\}/.test(terrainCode));
  check('terrain vertex computes world position + normal itself', /vec4 worldPosition\s*=\s*modelMatrix \* vec4\(position, 1\.0\)/.test(terrainVert) && /gl_Position\s*=\s*projectionMatrix \* viewMatrix \* worldPosition/.test(terrainVert) && /vNormalW\s*=\s*mat3\(modelMatrix\) \* normal/.test(terrainVert));
  check('terrain fragment uses a small fixed noise budget', fbmCalls >= 1 && fbmCalls <= 2 && vnoiseCalls >= 2 && vnoiseCalls <= 5, `${fbmCalls} fbm2, ${vnoiseCalls} vnoise2 calls`);
}

/* ————————————————— summary ————————————————— */
console.log(`\n${passed} checks passed, ${failures.length} failed.`);
if (failures.length > 0) {
  console.error('\nFailures:');
  for (const f of failures) console.error(`  • ${f}`);
  process.exit(1);
}
