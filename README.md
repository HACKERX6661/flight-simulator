# Machline

**An open-world jet flight simulator that runs entirely in the browser.**
One continuous, seamless world: no scene switches, no loading screens, no teleports, no menus. You take off over eroded alpine peaks and fly on into a shattered megacity, volcanic calderas and a desert coast while the terrain, atmosphere and city blocks stream in underneath you.

Built with **Vite + TypeScript + Three.js (WebGL 2)**. Single jet, pure quaternion flight model, procedural everything — no model, texture or audio files.

---

## Run it

Requires Node 18+ and a browser with **WebGL 2** and hardware acceleration.

```bash
cd app
npm install
npm run dev        # local dev server with hot reload
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on `http://localhost:5173` |
| `npm run build` | `tsc --noEmit` then Vite production build → `../public/` |
| `npm run check` | Node logic + static-audit suite (`scripts/logic-check.mjs`) |
| `npm run typecheck` | Strict TypeScript check only |

The production bundle is written to the repo-level `public/` folder (`index.html` + `assets/machline-*.js|css`), which `wrangler.jsonc` serves as static assets. Rebuild after any source change.

---

## How to fly

Open the page: the jet is already cruising on autopilot above the alpine start. Click **TAKE OFF →** (or press `Enter` / `Space`) to take the stick.

| Key | Action |
| --- | --- |
| `W` / `S` | Pitch — nose up / nose down |
| `A` / `D` | Roll left / right |
| `Q` / `E` | Yaw left / right (rudder) |
| `Shift` | Afterburner — hold it to push through Mach 1 |
| `Ctrl` | Airbrake |
| `G` | Toggle **Gap Roll** assist (auto-levels the wings when the stick is centred and adds roll rate) |
| `Space` | Fire the cannons; on a runway, take off again |
| `B` | Drop a bomb |
| `T` | Open / close the **hangar** (shop for airframes and upgrades; flight pauses while it is open) |
| `Esc` | Close the hangar |
| `H` | Toggle **Zen mode** — hides the HUD completely |
| `R` | Return to the last safe spot |
| `M` | Toggle sound |

**First flight:** hold `Shift` and keep the nose level until the Mach meter crosses 1.00 — a condensation cone snaps onto the airframe, a shock ring bursts outward and a sonic boom fires. Then turn north: within a few kilometres the temperature field carries you from alpine snowfields into the megacity's glass canyons, and beyond that to lava fissures and finally a desert shoreline. Thread the bridge arches by flying along the avenues. Crash into terrain, a tower or the deck of an arch and you respawn at your last safe spot ~1.8 s later.

---

## What's in the world

**Seamless streaming** — `src/world/streamer.ts` keeps a 5×5 ring of 768 m chunks around the jet's true position. The inner 3×3 is near LOD (64×64 grid, 24 000 erosion droplets per chunk); the outer ring is far LOD (32×32, 6 500 droplets). New chunks are built from a time-budgeted queue so flying never stalls, and a crossed boundary swaps LODs and retires chunks behind you. Heights are deterministic, so a chunk is identical every time it streams in.

**Biomes from smooth fields, not borders** — `src/world/field.ts` blends four biome weights from low-frequency temperature and humidity noise (weights always sum to 1):

| Region | Field | Character |
| --- | --- | --- |
| **Eroded Alpine Peaks** | cold | Ridged peak noise carved by erosion; snow, rock, scree, pines; cold blue atmosphere |
| **Shattered Megacity** | mild | Flat basin of towers with interior-mapped windows, avenues, and bridge arches you can fly under; violet dusk palette |
| **Volcanic Calderas** | hot + wet | Basalt terrain, glowing lava fissures along eroded flow channels, hexagonal spires; red-orange haze |
| **Desert Coast** | hot + dry | Dune fields, cliffs and a turquoise ocean below sea level with shoreline foam and sun glint |

Flying north from the start passes through them in that order (alpine → megacity → volcanic / coast depending on the humidity field). There are no biome buttons and no way to jump between them — the only way to change region is to fly.

**Hydraulic erosion on every chunk** — `src/terrain/erosion.ts` runs a droplet simulation over each chunk's raw heightmap before it becomes a mesh. Droplets carve gullies and ridges, deposit alluvial fans, and fade back to raw relief at the chunk border so neighbouring chunks meet without seams. Each chunk carries a biome "strength" mask: alpine rock erodes fully, basaltic slopes moderately, dunes gently, and city basins barely at all (so tower lots stay flat). The resulting height change, flow accumulation and deposited sediment are baked into vertex attributes and drive snow cover, rock exposure, scree fans and lava glow.

**Structures** —
- **Towers**: instanced boxes on a 64 m block grid, each with a footprint, height, tint and window style. Every wall is rendered by a GLSL **interior-mapping** shader: the view ray is traced into a virtual room behind each pane (back wall with sofa / plant / glowing screen, side walls, ceiling with a light fixture, floor), mixed with a fresnel sky reflection and sun glint. Lit/unlit windows are seeded per pane.
- **Bridge arches**: an extruded arch wall with a 44 m × 22 m fly-through opening, lifted above street level, straddling the avenues between blocks.
- **Pines and basalt spires**: instanced per chunk by biome weight, altitude and slope.

**Always-live shaders** — sky dome (analytic gradient, HDR sun disc, a star field projected onto a fixed cube-face celestial sphere, moon, and a high cloud veil that fades out once you climb above the cloud deck), a **cloud deck** at 2 050 m (a real 52 km cumulus sheet you can fly through: darker cloud bases from below, rolling sun-lit tops from above, clear deep sky overhead) and ocean (five Gerstner swell trains displacing the mesh in the vertex stage with analytic normals, wind ripples, Fresnel sky reflection, sun glitter, turquoise crest glow and sparse whitecaps), terrain (splat-shaded, receives the directional shadow map through three's shadow chunks), city, and the vapor cone. All lit materials share one `atmo` uniform set that lerps between per-biome palettes as your temperature/humidity weights change. Basalt spires only grow on dry volcanic ground (never on the seabed or shoreline).

**Post-processing** — `src/fx/pipeline.ts`: HDR render → **god rays** (a 40-sample radial march in screen space toward the projected sun, thresholded on HDR luminance so ridges, towers and arches in front of the sun carve real occlusion shafts) → **bloom** → ACES tone mapping / sRGB output. The god-ray intensity follows how much sun is in frame plus boosts from afterburner, shock burst and the boom kick.

---

## The jet and the flight model

`src/physics/flight.ts` is a six-degree-of-freedom model with **no Euler angles in the physics**. Orientation is a quaternion integrated on local body axes (`q = q · dq`), so loops, vertical climbs, inverted flight and knife-edge passes through the city all work without gimbal singularities. `quatToRPY` exists only for the HUD and is derived geometrically from the rotated body axes.

- **Lift** acts perpendicular to velocity in the aircraft's symmetry plane; angle of attack comes from the velocity vector relative to the body, with a lift curve, induced drag, transonic wave drag, sideslip drag, airbrake spoilage and a structural load limit (+9.5 g / −4.5 g). Lift is capped at the limit, and the HUD G-load uses the same computation.
- **Stall** has hysteresis: exceeding the critical angle trips a stall break (lift collapses, control authority drops, the airframe buffets); releasing the stick and unloading recovers it.
- **Weathervane stability** nudges the nose toward the flight path so the jet tracks its velocity and recovers from slips; it is weakened in a stall.
- **Thrust**: dry thrust at 86 % throttle (autopilot cruises at 80 %), afterburner as a spooling 0→1 level, terminal clamp at 470 m/s.
- **Gap Roll assist** adds roll rate and auto-levels the wings when the stick is centred.
- **Autopilot** flies a calm scenic cruise for the start screen: altitude hold around 420 m AGL, lazy S-turns, wings near level. It switches off the moment you take off.
- **Collisions**: terrain (from the streamed height grid) and tower/arch AABBs (near chunks, slightly inflated); anything hits → crash, 1.8 s recovery, respawn at the last spot with >320 m AGL and a gentle load factor.

**Vapor cone**: `vaporFromMach` returns opacity and half-angle. Subsonically the angle follows a Prandtl–Glauert blow-up; at Mach 0.96–1.05 opacity snaps on, and above Mach 1 the cone narrows as the Mach angle `asin(1/M)`. The visual base radius peaks around Mach 1 and the cone narrows at higher speed; opacity thins in sustained supersonic flight. Crossing Mach 1 upward (with a 1.5 s debounce) fires the boom: a camera kick, a shock ring, HUD flash + banner, a synthesis boom and a boost to bloom/god rays.

The jet itself (`src/world/aircraft.ts`) is built from primitives — lathed fuselage, extruded delta wings, canted twin fins, tailplanes, canopy, intakes, nozzles, additive afterburner flame cones, nav lights with a pulsing strobe, plus the vapor cone and shock ring. The same module builds the other two airframes: `createAirliner()` (38 m twin-jet narrow-body with cabin windows, winglets, two turbofans and strobes) and `createB2()` (flying-wing stealth bomber with a sawtooth trailing edge, engine humps and exhaust slots). `createAircraft(id)` picks the model for the hangar selection.

---

## Hangar, airports and combat

**Hangar (`T`)** — `src/game/hangar.ts` holds the pure catalogue and economy; `src/ui/shop.ts` renders the overlay. Cash starts at $40,000 and is saved in `localStorage` (`machline-hangar-v1`) together with owned airframes and upgrades.

| Airframe | Price | Character |
| --- | --- | --- |
| F-39 Kestrel | stock | Twin-engine fighter: fast, agile, armed, 10 bombs. |
| B-2 Spirit | $60,000 | Flying-wing bomber: heavier and slower to turn (thrust ×0.62, agility ×0.55, G ×0.55), 20 bombs. |
| A320 Skyline | $36,000 | Airliner: 0.72 thrust, no guns or bombs — civil airspace, no enemy patrols spawn while you fly it. |

Four upgrades, three levels each (costs $3,500 / $7,000 / $11,000): **Engine** (+8 % thrust per level), **Fly-by-wire** (+9 % control authority), **Cannon feed** (+12 % rate of fire, −12 % heat per level), **Afterburner** (+10 % reheat thrust per level). Upgrades apply to every airframe.

**Earning** — $4,000 for every patrol jet shot down, $12,000 for landing at an airport other than the one you last landed at. Buying a plane selects it immediately and swaps the 3D model in place — same world, no loading.

**Enemy patrols** — four jets orbit and, once within ~2.8 km, bank in onto your six and match your speed so there are targets to line up. **They are unarmed: only the player shoots.** Patrols never fire, there are no enemy tracers, and there is no hull bar, damage or shoot-down system — the only way to crash is to fly into terrain, water or a structure.

**Airports** — Alpine Valley, Megacity Basin and Coral Island are landing strips you can touch down on and take off from. The HUD points at the nearest airport you have not just landed at: a pulsing cyan diamond with its name and distance while it is in view, or a chevron on a screen-edge ellipse pointing the way you need to turn when it is off screen.

---

## HUD

Text layer (DOM): region chip with live name/tagline and accent colour, flight mode (`AUTO-CRUISE` / `MANUAL` / `GAP ROLL` / `STALL` / `LANDING ROLL` / `LANDED · SPACE` / `RECOVERING`), Mach, altitude AGL, G-load, speed, throttle and afterburner bars, flags for afterburner / airbrake / stall / Mach 1, bottom-left panel with cannon heat, bombs, kills, cash and airframe name, sonic-boom banner, centred toast messages (payouts), speed streaks and vignette.

Instrument layer (2D canvas): artificial horizon with pitch ladder (solid positive, dashed negative) and bank-angle arc with a fixed caret, fixed aircraft reticle, heading tape with cardinal labels and a digital readout, circular Mach meter with a supersonic sector, a scrolling radar-altimeter tape with a danger-coloured readout below 90 m AGL, enemy target boxes, and the destination airport waypoint (on-screen diamond or edge chevron with distance). Bank-right rolls the horizon anticlockwise on screen.

Zen mode (`H`) fades the DOM HUD out and stops drawing the canvas. Nothing else is shown — no debug menus, inspectors or extra buttons.

## Sound

`src/audio/engine.ts` synthesises everything with WebAudio: detuned saw/triangle turbine whine through a low-pass, pink-noise core rumble, band-passed airflow rush that follows speed, a gated stall thrum, and the two-layer boom (band-passed noise crack sweeping down + sine sub drop, a "boom-boom"). Audio starts on the TAKE OFF gesture and is a no-op before that. `M` or the sound button toggles it.

---

## Project layout

```
app/
  index.html              page skeleton: canvas, HUD elements, start + fatal cards
  src/
    main.ts               boot, WebGL2 gate, frame loop, camera, input, respawn, hangar wiring, payouts, waypoint
    styles.css            HUD / cards / hangar overlay / toast / damage flash styling
    core/noise.ts         hash, value noise, fbm, ridged noise, PRNG, helpers
    world/field.ts        biome weights, region info, raw relief per biome, lava/pine/spire density
    world/streamer.ts     chunk ring, erosion bake, vertex attribute generation, props, collision boxes
    world/landings.ts     runway visuals + strip lookup / nearest-site helpers
    world/props.ts        pine / spire / arch geometry, instancing helper
    world/aircraft.ts     procedural fighter, airliner and B-2, flames, vapor cone, shock ring, nav lights
    terrain/erosion.ts    droplet hydraulic erosion + flow / erosion / sediment maps
    physics/flight.ts     quaternion flight model, telemetry, vapor curve, autopilot, per-aircraft tune
    combat/weapons.ts     lead aim, segment/sphere hits, gun tuning constants
    combat/battle.ts      enemy patrol AI + gunnery, player cannons, bombs, tracers, explosions, markers
    game/hangar.ts        airframe catalogue, upgrades, cash economy, localStorage persistence
    shaders/shared.ts     atmo uniforms, presets, updateAtmosphere, fog/sky/noise GLSL chunks
    shaders/{sky,water,terrain,city}.ts   custom ShaderMaterials (sky.ts also builds the cloud deck)
    fx/                  post pipeline, explosions, water spray / dust
    ui/hud.ts             DOM text HUD + canvas instruments + destination waypoint
    ui/shop.ts            hangar overlay renderer + delegated click handling
    audio/engine.ts       synthesised engine + boom
  scripts/logic-check.mjs Node test + static audit suite
public/                   production build output served by the Worker
wrangler.jsonc            serves ./public as static assets
```

---

## Testing and verification

`npm run check` bundles the TS modules with esbuild and runs **216 checks** in Node (`CHECK_DETAIL=1` prints the measured detail on passing checks):

- **Biome fields** — weights are a partition of unity and non-negative; the start is alpine; temperature rises going north; northbound transects at five longitudes walk alpine → megacity → volcanic/coast without falling back; the megacity band is wide enough and reached within ~12 km; all four regions exist; the desert coast has shoreline below sea level; alpine peaks reach real mountain heights.
- **Droplet erosion** — deterministic for a fixed seed, fast enough for chunk streaming, finite outputs, flow channels form, both erosion and deposition occur, interior relief changes, borders fade back to raw relief, curvature is reshaped, the strength mask protects city basins, flat input stays NaN-free.
- **Flight model** — full-stick roll > 360° in 3 s with the nose staying on heading, unit quaternion, display-angle round trip, roll sign convention, stable inverted flight, real-G pull while inverted, vertical climb, a 30 s sustained full-pull loop through the vertical with bounded G, stall entry and recovery, afterburner through Mach 1 with boom transient + vapor cone + terminal clamp, airbrake energy bleed, Gap Roll auto-level (and no auto-level without it), 60 s autopilot cruise, terrain/structure/clear-air collisions.
- **Vapor & atmosphere** — no vapor below Mach 0.86, snap-on through 0.96–1.05, thinning at sustained supersonic speed, Mach-angle narrowing, monotone Prandtl–Glauert growth, visual cone radius peaking near Mach 1; speed of sound and density fall-off.
- **Spires** — still grow on dry volcanic slopes, never on the seabed (height ≤ 0) or in the surf band (height < 12 m).
- **Hangar economy** — starting state, prices, buying/selecting rules (immutable transitions, no debt, no rebuying), upgrade effects and caps, save/load round trip, corrupt-storage fallback, sanitising, reward amounts.
- **Shop overlay (headless DOM stub)** — `Shop.open` renders the three airframes with the right BUY / FLYING / NEED MORE actions, the four upgrades, the wallet; re-render after a purchase; delegated clicks dispatch buy / upgrade / select / close; close hides the overlay.
- **Tuning** — thrust, agility and burner tunes scale acceleration, roll authority and reheat thrust; the flight model has no `forceCrash`.
- **Only the player shoots** — source-level guard that `battle.ts` has no enemy gunnery (`playerHit`, enemy tracers, burst timers) and its callbacks are explosion / enemyKilled / gunShot / bombDrop only; then `Battle` driven in Node (headless `Scene` + `PerspectiveCamera`) for 10 s with the trigger released (0 shots, 0 explosions, 0 kills) and then with the trigger held and the nose steered at the nearest patrol (a patrol is destroyed within a few seconds).
- **Shader feature checks (source-level)** — `CLOUD_ALT` and the cloud-deck plane, sky veil `aboveDeck` fade, cube-face star projection, five Gerstner trains with analytic normals, cloud deck kept on the camera, main-loop wiring of shop/burner/waypoint with no hull, damage or shoot-down code, and no hull bar or damage element in `index.html`.
- **Source hygiene** — no legacy fleet / ship-shop / airport-teleport / teleport / biome-switcher / debug-menu / propeller code; exactly four static buttons in `index.html` (`btn-fly`, `btn-sound-start`, `fatal-reload`, `hangar-close`), shop cards generated in TS; no inline scripts; dependencies limited to `three`; every DOM id looked up by `hud.ts`, `main.ts` and `shop.ts` exists in the HTML.
- **GLSL static audit** — every `u*` uniform used in every custom shader is declared in that stage after expanding the shared chunks; every `v*` identifier is a varying declared in its own stage and (for fragment usage) the vertex stage; every declared uniform is supplied by the material (`atmo` or its `uniforms` literal); every `#include <…>` resolves to a real three ShaderChunk; the terrain vertex stage satisfies the variables three's `shadowmap_vertex` chunk reads and the material opts into `lights: true`.

**What could not be verified here:** the build sandbox has no WebGL 2 browser, so the rendered 3D scene — shader compilation on a real GPU, god rays, interior mapping, bloom, vapor cone visuals, the jet model, HUD drawing and audio output — has been reviewed and statically audited but not visually confirmed. On a machine without WebGL 2 the app shows a clear fallback card instead of a blank page. If something looks off on real hardware, start with the browser console (shader compile errors appear there) and `npm run check`.

---

## Design constraints

- One world, one page, continuous flight: the hangar swaps airframes in place, and there is still no biome switcher, debug menu, inspector, teleport, airport picker or loading screen. No propeller aircraft.
- Aircraft are limited to the three hangar airframes (fighter, B-2, airliner); airports are fly-to destinations only.
- Physics never uses Euler angles; the HUD's roll/pitch/heading are derived from the quaternion for display only.
- The world is deterministic: no `Math.random()` in world generation or flight; chunks rebuild identically.
- Only runtime dependency: `three`.
