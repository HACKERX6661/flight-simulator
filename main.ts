/**
 * Machline — seamless open-world jet flight simulator.
 *
 * Boot order:
 *   WebGL2 check → renderer / HDR pipeline → sky, ocean, streamed world →
 *   prewarm the 3×3 near chunks around the home airport → jet parked on the
 *   Alpine Valley runway + chase camera → start card over the live scene →
 *   TAKE OFF hands over control (SPACE / W starts the take-off run).
 *
 * One continuous world: there is no scene switch, teleport or loading screen.
 * Chunks stream in around the jet's true position and the biome fields blend
 * underneath as you fly. The sun runs a live day–night cycle over moving
 * clouds; three paved landing strips sit in the world for touch-and-go flying;
 * enemy jets, cannons and bombs share the same airspace.
 */
import './styles.css';
import * as THREE from 'three';
import { createSkyDome, createCloudDeck } from './shaders/sky';
import { createWater } from './shaders/water';
import { createTerrainMaterial } from './shaders/terrain';
import { createCityMaterial } from './shaders/city';
import { atmo, SUN_DIR, updateAtmosphere, updateDayCycle, daylightAt, dayClockLabel } from './shaders/shared';
import { WorldStreamer } from './world/streamer';
import { regionInfoAt, LANDING_SITES, stripLocal, BIOME_COUNT, type RegionInfo, type LandingSite } from './world/field';
import { createLandingVisuals, stripAt, airportHits, AIRPORT_BOX_LISTS } from './world/landings';
import { FlightModel, quatToRPY, type FlightInput, type FlightWorld } from './physics/flight';
import { segmentHitsBoxes } from './physics/collision';
import { Pipeline } from './fx/pipeline';
import { ExplosionFx } from './fx/explosion';
import { WaterSpray } from './fx/spray';
import { Battle, type BattleSnapshot, type PlayerPose, type EnemyMarker } from './combat/battle';
import { createAircraft } from './world/aircraft';
import { Hud, type WaypointMarker } from './ui/hud';
import { Shop, money } from './ui/shop';
import {
  PLANES,
  ITEMS,
  ITEM_MAX,
  KILL_REWARD,
  AIRPORT_REWARD,
  loadHangar,
  saveHangar,
  sanitizeHangar,
  aircraftMods,
  buyPlane,
  selectPlane,
  buyUpgrade,
  buyItem,
  consumeItems,
  earn,
  type HangarState,
  type PlaneId,
  type UpgradeId,
  type ItemId,
  type AircraftMods
} from './game/hangar';
import { EngineAudio } from './audio/engine';
import { ChillMusic, type TrackInfo } from './audio/music';
import { BirdFlock } from './world/birds';
import { clamp } from './core/noise';

/** Simulation time scale while the crash cinematic plays. */
const CINE_TIMESCALE = 0.16;
/** Real seconds the crash cinematic runs before respawn. */
const CINE_LENGTH = 2.9;
/** Touch-down limits for a survivable landing. */
const LAND_MAX_SPEED = 178;
const LAND_MAX_SINK = 11.5;
const LAND_ROLL_DECEL = 23;

const AXIS_Y = new THREE.Vector3(0, 1, 0);

function boot(): void {
  const fatalTitle = document.getElementById('fatal-title');
  const fatalMsg = document.getElementById('fatal-msg');
  const fatalEl = document.getElementById('fatal');
  const startEl = document.getElementById('start');
  const showFatal = (title: string, msg: string): void => {
    if (fatalTitle) fatalTitle.textContent = title;
    if (fatalMsg) fatalMsg.textContent = msg;
    if (fatalEl) fatalEl.hidden = false;
    if (startEl) startEl.classList.add('hidden');
  };
  document.getElementById('fatal-reload')?.addEventListener('click', () => location.reload());

  // ————————————————— WebGL 2 gate —————————————————
  const canvas = document.getElementById('gl') as HTMLCanvasElement | null;
  if (!canvas) {
    showFatal('Viewport missing.', 'The flight canvas could not be found in the page.');
    return;
  }
  let gl: WebGL2RenderingContext | null = null;
  try {
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' });
  } catch {
    gl = null;
  }
  if (!gl) {
    showFatal('WebGL 2 is unavailable.', 'Machline needs a browser with WebGL 2 and hardware acceleration enabled. Try a current desktop browser, or enable hardware acceleration and reload.');
    return;
  }

  // ————————————————— Renderer —————————————————
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false, alpha: false, stencil: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, window.innerWidth / Math.max(1, window.innerHeight), 0.6, 26000);

  // ————————————————— Atmosphere, sky, ocean —————————————————
  const sky = createSkyDome();
  scene.add(sky);
  const water = createWater();
  scene.add(water);
  // The rolling cumulus deck at CLOUD_ALT — fly through it into clear sky above.
  const clouds = createCloudDeck();
  scene.add(clouds);

  const sun = new THREE.DirectionalLight(0xffffff, 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -380;
  sun.shadow.camera.right = 380;
  sun.shadow.camera.top = 380;
  sun.shadow.camera.bottom = -380;
  sun.shadow.camera.near = 60;
  sun.shadow.camera.far = 2400;
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 1.6;
  scene.add(sun);
  scene.add(sun.target);

  const hemi = new THREE.HemisphereLight(0x9cc3f0, 0x49546a, 1.85);
  scene.add(hemi);

  // ————————————————— Streamed world + landing strips —————————————————
  const terrainMat = createTerrainMaterial();
  const cityMat = createCityMaterial();
  const streamer = new WorldStreamer(terrainMat, cityMat);
  scene.add(streamer.group);
  const landingVisuals = createLandingVisuals();
  scene.add(landingVisuals);

  // Flocks of gulls, macaws, eagles and ravens wheeling around the aircraft.
  const birds = new BirdFlock((x, z) => Math.max(streamer.heightAt(x, z), 0));
  scene.add(birds.group);

  const pipeline = new Pipeline(renderer, scene, camera);
  const hud = new Hud();
  const audio = new EngineAudio();
  const music = new ChillMusic();
  // Hangar progress (owned airframes, upgrades, cash) survives reloads.
  let hangar: HangarState = loadHangar(window.localStorage);
  let mods: AircraftMods = aircraftMods(hangar);
  let jet = createAircraft(hangar.selected);
  scene.add(jet.group);
  const explosions = new ExplosionFx(scene);
  const spray = new WaterSpray(scene);

  // ————————————————— Flight model + collision world —————————————————
  const flight = new FlightModel();
  const boxLists: number[][] = [];
  const pointInBoxes = (x: number, y: number, z: number, padXZ: number, padY: number): boolean => {
    if (airportHits(x, y, z, padXZ, padY)) return true;
    streamer.boxesAround(x, z, boxLists);
    for (const list of boxLists) {
      for (let i = 0; i + 5 < list.length; i += 6) {
        if (x > list[i] - padXZ && x < list[i + 3] + padXZ && y > list[i + 1] - padY && y < list[i + 4] + padY && z > list[i + 2] - padXZ && z < list[i + 5] + padXZ) {
          return true;
        }
      }
    }
    return false;
  };
  const surfaceAt = (x: number, z: number): number => Math.max(streamer.heightAt(x, z), 0);
  const world: FlightWorld = {
    ground: surfaceAt,
    hitsStructure: (p) => pointInBoxes(p.x, p.y, p.z, 2.6, 1.2),
    segmentHitsStructure: (from, to) => {
      streamer.boxesAround((from.x + to.x) * 0.5, (from.z + to.z) * 0.5, boxLists);
      return (
        segmentHitsBoxes(from.x, from.y, from.z, to.x, to.y, to.z, boxLists, 2.6, 1.2) ||
        segmentHitsBoxes(from.x, from.y, from.z, to.x, to.y, to.z, AIRPORT_BOX_LISTS, 2.6, 1.2)
      );
    },
    // Terrain contact on a runway strip in a landable state is a touchdown, not
    // a crash: FlightModel holds the airframe on the deck and flags
    // touchdownPending, which tryTouchdown() turns into a runway rollout.
    touchdownAt: (_pos, speed, sink, fwd, up) => landableAt(flight.pos.x, flight.pos.z, speed, sink, fwd, up) !== null
  };

  // ————————————————— Combat —————————————————
  const exPos = new THREE.Vector3();
  let boomKick = 0;
  let lastBoomSeen = -Infinity;
  const battle = new Battle(
    scene,
    { surface: surfaceAt, blocksPoint: (x, y, z) => pointInBoxes(x, y, z, 0, 0) },
    {
      explosion: (x, y, z, scale) => {
        explosions.trigger(exPos.set(x, y, z), scale, 0x51f15e);
        const d = exPos.distanceTo(flight.pos);
        const vol = clamp(1.35 - d / 1100, 0.06, 1);
        audio.explosion(scale, vol);
        if (d < 260) boomKick = Math.max(boomKick, 0.55 * scale * (1 - d / 260));
      },
      enemyKilled: () => {
        /* the kill payout is handled by the sortie kill counter in the frame loop */
      },
      gunShot: () => audio.gun(),
      bombDrop: () => audio.explosion(0.12, 0.22)
    }
  );
  const pose: PlayerPose = { pos: flight.pos, vel: flight.vel, fwd: new THREE.Vector3(0, 0, -1), right: new THREE.Vector3(1, 0, 0), up: new THREE.Vector3(0, 1, 0) };
  let snapshot: BattleSnapshot = { kills: 0, bombs: 10, gunHeat: 0, firing: false, overheated: false, markers: [] as EnemyMarker[] };

  // ————————————————— Hangar & economy —————————————————
  let paidKills = 0; // kills already paid out this sortie
  let lastAirportId = 'alpine'; // the start strip — land anywhere else for a payout

  const syncLoadout = (): void => {
    flight.tune.thrust = mods.thrust;
    flight.tune.agility = mods.agility;
    flight.tune.gLimit = mods.gLimit;
    flight.tune.burner = mods.burner;
    flight.tune.rotor = mods.rotor;
    battle.setLoadout({ gunRate: mods.gunRate, gunHeat: mods.gunHeat, bombsMax: mods.bombsMax, coolMul: mods.coolMul });
    battle.armed = mods.armed;
  };
  syncLoadout();

  /** Install a new hangar state: persist, retune, swap airframe, refresh the shop. */
  function applyHangar(next: HangarState): void {
    if (next === hangar) return;
    const prevId = hangar.selected;
    const prevBombs = mods.bombsMax;
    const prevCool = mods.coolMul;
    hangar = next;
    saveHangar(hangar, window.localStorage);
    mods = aircraftMods(hangar);
    syncLoadout();
    // Newly bought bomb packs / coolers take effect straight away.
    battle.restockFor(prevBombs, prevCool);
    if (hangar.selected !== prevId) {
      // Swap the visible airframe in place — same world, no reload or teleport.
      scene.remove(jet.group);
      jet = createAircraft(hangar.selected);
      scene.add(jet.group);
    }
    shop.render(hangar);
  }

  /** Start a fresh sortie: stocked consumables are spent, bombs re-armed, kill tally reset. */
  const beginSortie = (): void => {
    applyHangar(consumeItems(hangar));
    battle.restock();
    paidKills = 0;
  };

  const downloadBlob = (blob: Blob, name: string): void => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  /** Fetch a build asset (script or stylesheet) and reject error pages masquerading as code. */
  const fetchAsset = async (url: string, expect: 'js' | 'css'): Promise<string> => {
    const r = await fetch(url, { cache: 'no-store' });
    if (!r.ok) throw new Error(`http ${r.status}`);
    const type = (r.headers.get('content-type') || '').toLowerCase();
    const text = await r.text();
    const looksHtml = type.includes('text/html') || /^\s*<!doctype html/i.test(text);
    if (looksHtml || text.length === 0) throw new Error(`bad asset ${url}`);
    if (expect === 'js' && text.length < 32) throw new Error(`short asset ${url}`);
    return text;
  };

  /**
   * Package the running build into one self-contained HTML file: fetch this page,
   * inline every external script and stylesheet, and download the result. The
   * saved file opens straight from disk (file://) with no server or network.
   */
  const downloadGame = async (): Promise<void> => {
    try {
      hud.toast('PACKAGING GAME…', 2400);
      const res = await fetch(location.href, { cache: 'no-store' });
      if (!res.ok) throw new Error(`http ${res.status}`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      // Resolve every asset against the page's real URL so a nested route or a
      // <base> never turns "./assets/x.js" into a 404 or an HTML fallback.
      const base = doc.baseURI || document.baseURI || location.href;
      const scripts = Array.from(doc.querySelectorAll('script[src]'));
      const links = Array.from(doc.querySelectorAll('link[rel="stylesheet"]'));
      if (scripts.length === 0) throw new Error('no scripts found on page');
      const jsCodes = await Promise.all(scripts.map((s) => fetchAsset(new URL(s.getAttribute('src') || '', base).href, 'js')));
      const cssCodes = await Promise.all(links.map((l) => fetchAsset(new URL(l.getAttribute('href') || '', base).href, 'css')));
      scripts.forEach((s, i) => {
        const inline = doc.createElement('script');
        // Keep type="module" (the Vite bundle is an ES module) but drop
        // crossorigin/integrity — they are meaningless for an inline script.
        const type = s.getAttribute('type');
        if (type) inline.setAttribute('type', type);
        inline.textContent = jsCodes[i].replace(/<\/script/gi, '<\\/script');
        s.replaceWith(inline);
      });
      links.forEach((l, i) => {
        const style = doc.createElement('style');
        style.textContent = cssCodes[i].replace(/<\/style/gi, '<\\/style');
        l.replaceWith(style);
      });
      const out = `<!doctype html>\n${doc.documentElement.outerHTML}`;
      downloadBlob(new Blob([out], { type: 'text/html;charset=utf-8' }), 'machline-game.html');
      hud.toast('GAME DOWNLOADED · OPEN MACHLINE-GAME.HTML TO PLAY', 4200);
    } catch {
      hud.toast('GAME DOWNLOAD FAILED · TRY RELOADING THEN AGAIN', 3200);
    }
  };

  const shop = new Shop({
    onBuyPlane: (id: PlaneId) => {
      const next = buyPlane(hangar, id);
      if (next === hangar) return;
      applyHangar(next);
      hud.toast(`${PLANES[id].name.toUpperCase()} DELIVERED · −${money(PLANES[id].price)}`, 3200);
    },
    onSelectPlane: (id: PlaneId) => {
      const next = selectPlane(hangar, id);
      if (next === hangar) return;
      applyHangar(next);
      hud.toast(`AIRFRAME · ${PLANES[id].name.toUpperCase()}`, 2200);
    },
    onBuyUpgrade: (id: UpgradeId) => {
      const next = buyUpgrade(hangar, id);
      if (next === hangar) return;
      applyHangar(next);
      hud.toast(`UPGRADE INSTALLED · LEVEL ${next.upgrades[id]}`, 2200);
    },
    onBuyItem: (id: ItemId) => {
      const next = buyItem(hangar, id);
      if (next === hangar) return;
      applyHangar(next);
      hud.toast(`${ITEMS[id].name.toUpperCase()} LOADED · ×${next.items[id]}/${ITEM_MAX}`, 2400);
    },
    onFlyTo: (id: string) => startFlyTo(id),
    onDownloadSave: () => {
      const data = JSON.stringify({ app: 'machline', version: 1, savedAt: new Date().toISOString(), hangar }, null, 2);
      downloadBlob(new Blob([data], { type: 'application/json' }), 'machline-save.json');
      hud.toast('SAVE FILE DOWNLOADED', 2200);
    },
    onDownloadGame: () => {
      void downloadGame();
    },
    onScreenshot: () => {
      // Re-render the frozen world so the drawing buffer holds fresh pixels, then export it.
      try {
        pipeline.render(0);
      } catch {
        /* export whatever is in the buffer */
      }
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      canvas.toBlob((blob) => {
        if (blob) {
          downloadBlob(blob, `machline-${stamp}.png`);
          hud.toast('SCREENSHOT SAVED', 2200);
        } else {
          hud.toast('SCREENSHOT FAILED', 2200);
        }
      }, 'image/png');
    },
    onRestore: (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed: unknown = JSON.parse(String(reader.result));
          const inner = parsed && typeof parsed === 'object' && 'hangar' in parsed ? (parsed as { hangar: unknown }).hangar : parsed;
          applyHangar(sanitizeHangar(inner));
          hud.toast('SAVE RESTORED', 2400);
        } catch {
          hud.toast('COULD NOT READ SAVE FILE', 2600);
        }
      };
      reader.onerror = () => hud.toast('COULD NOT READ SAVE FILE', 2600);
      reader.readAsText(file);
    },
    context: () => ({ x: flight.pos.x, z: flight.pos.z, airportId: landedSite ? landedSite.id : null }),
    onClose: () => closeHangar()
  });

  // The lobby shows the hangar inline beside PLAY from the first frame; the
  // overlay (#hangar) renders the same shop mid-flight when T is pressed.
  shop.render(hangar);

  function openHangar(): void {
    if (!started || cine.active || shop.isOpen) return;
    keys.clear();
    input.pitch = input.roll = input.yaw = 0;
    input.aim = null;
    input.burner = false;
    input.brake = false;
    input.thrUp = false;
    input.thrDown = false;
    shop.open(hangar);
  }

  function closeHangar(): void {
    if (!shop.isOpen) return;
    shop.close();
    keys.clear();
  }

  // ————————————————— Fly-to (airport jump behind a short fade) —————————————————
  interface Jump {
    t: number;
    phase: 'out' | 'in';
    site: LandingSite;
  }
  let jump: Jump | null = null;
  const JUMP_FADE = 0.42;
  const jumpFade = document.getElementById('jump-fade');
  function startFlyTo(id: string): void {
    if (jump || cine.active) return;
    const site = LANDING_SITES.find((s) => s.id === id);
    if (!site) return;
    closeHangar();
    keys.clear();
    jump = { t: 0, phase: 'out', site };
  }

  /** End of the fade-out: prewarm the target airfield and put the jet on final approach. */
  function arriveAtAirport(site: LandingSite): void {
    streamer.prewarm(site.x, site.z);
    const [fx, fz] = stripForward(site);
    // Final approach: ~1.5 km before the threshold, set up on the runway heading, gear down.
    const back = site.length / 2 + 1500;
    const ax = site.x - fx * back;
    const az = site.z - fz * back;
    flight.reset(ax, site.elevation + 430, az, site.yaw, 190, 0, true);
    rollout = null;
    landedSite = null;
    takeoffAssist = 0;
    cine.active = false;
    cine.t = 0;
    lastAirportId = site.id;
    beginSortie();
    snapCamera();
    safe.x = flight.pos.x;
    safe.y = flight.pos.y;
    safe.z = flight.pos.z;
    safe.yaw = site.yaw;
    lastBoomSeen = flight.lastBoom;
    hud.clearBoom();
    regionTimer = 0;
    jet.group.visible = true;
    // FLY HERE from the lobby starts the flight straight away.
    enterFlight();
  }

  // Prewarm the near 3×3 ring synchronously around the home airfield and park
  // the aircraft on its runway, wheels down and stationary, so every flight
  // starts at an airport instead of mid-air.
  const homeSite = LANDING_SITES[0];
  streamer.prewarm(homeSite.x, homeSite.z);
  const homeStart = { s: -(homeSite.length / 2 - 90), x: 0, z: 0 };
  {
    const fx = Math.sin(homeSite.yaw);
    const fz = -Math.cos(homeSite.yaw);
    homeStart.x = homeSite.x + fx * homeStart.s;
    homeStart.z = homeSite.z + fz * homeStart.s;
    flight.reset(homeStart.x, homeSite.elevation + 2.08, homeStart.z, homeSite.yaw, 0, 0, true);
  }

  // ————————————————— Camera state —————————————————
  const camPos = new THREE.Vector3();
  const camUp = new THREE.Vector3(0, 1, 0);
  const goalPos = new THREE.Vector3();
  const lookV = new THREE.Vector3();
  const upV = new THREE.Vector3();
  const fwdV = new THREE.Vector3();
  const rightV = new THREE.Vector3();
  const flatFwd = new THREE.Vector3();

  const snapCamera = (): void => {
    const q = flight.quat;
    upV.set(0, 1, 0).applyQuaternion(q);
    fwdV.set(0, 0, -1).applyQuaternion(q);
    camUp.copy(upV);
    camPos.copy(flight.pos).addScaledVector(upV, 3.2).addScaledVector(fwdV, -18);
    camera.up.copy(camUp);
    camera.position.copy(camPos);
    const g = Math.max(streamer.heightAt(camPos.x, camPos.z), 0) + 2.4;
    if (camera.position.y < g) camera.position.y = g;
    camera.lookAt(lookV.copy(flight.pos).addScaledVector(fwdV, 24).addScaledVector(upV, 2.2));
  };
  snapCamera();

  // ————————————————— Game state —————————————————
  const keys = new Set<string>();
  let started = false;
  /** Lobby opened mid-flight with Esc: freezes the world behind the menu. */
  let menuOpen = false;
  let zen = false;
  // Sound (engine + music) is on unless the player muted it; the mute choice
  // survives reloads so "play always except when muted" holds across sessions.
  const SOUND_KEY = 'machline.sound';
  let soundOn = true;
  try {
    soundOn = window.localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    /* storage blocked: default to sound on */
  }
  const syncSoundButton = (): void => {
    const btn = document.getElementById('btn-sound-start');
    if (btn) {
      btn.classList.toggle('on', soundOn);
      btn.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
    }
  };
  music.setEnabled(soundOn);
  syncSoundButton();
  const input: FlightInput = { pitch: 0, roll: 0, yaw: 0, burner: false, brake: false, thrUp: false, thrDown: false };

  interface Rollout {
    site: LandingSite;
    dir: 1 | -1;
    s: number;
    r: number;
    speed: number;
    x: number;
    z: number;
  }
  let rollout: Rollout | null = null;
  let landedSite: LandingSite | null = null;
  let takeoffAssist = 0;
  // The aircraft boots parked on the home runway: the same rollout state a
  // landed aircraft rolls into, so SPACE or W starts the take-off run.
  rollout = { site: homeSite, dir: 1, s: homeStart.s, r: 0, speed: 0, x: homeStart.x, z: homeStart.z };

  const cine = { active: false, t: 0, angle: 0, pos: new THREE.Vector3(), caption: 'IMPACT' };

  const FLIGHT_KEYS = new Set([
    'KeyW', 'KeyS', 'KeyA', 'KeyD', 'KeyQ', 'KeyE', 'KeyG', 'KeyH', 'KeyR', 'KeyM', 'KeyB', 'KeyT', 'KeyK', 'KeyV', 'KeyN', 'KeyP',
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'Space', 'Enter', 'Escape'
  ]);

  // ————————————————— Mouse aim —————————————————
  // The cursor points at where the nose should fly. The pointer's normalised
  // device coordinates are stored on every move and, each frame, unprojected
  // through the live camera into a world-space aim direction for the flight
  // model. Near the centre (dead zone) the jet flies hands-off on its own.
  let aimNX = 0;
  let aimNY = 0;
  let mouseSeen = false;
  let aimOn = true;
  const aimVec = new THREE.Vector3();
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    aimNX = ((e.clientX - r.left) / r.width) * 2 - 1;
    aimNY = -(((e.clientY - r.top) / r.height) * 2 - 1);
    mouseSeen = true;
  });
  window.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    if (e.target !== canvas || r.width < 1 || r.height < 1) return;
    aimNX = ((e.clientX - r.left) / r.width) * 2 - 1;
    aimNY = -(((e.clientY - r.top) / r.height) * 2 - 1);
    mouseSeen = true;
  });

  const toggleSound = (): void => {
    soundOn = !soundOn;
    audio.setEnabled(soundOn);
    music.setEnabled(soundOn);
    // Turning sound on is a user gesture, so the chill soundtrack can start
    // right here — even from the lobby before the first take-off.
    if (soundOn) {
      music.start();
      lastTrackOrder = music.info.order;
      announceTrack(music.info, true);
    }
    try {
      window.localStorage.setItem(SOUND_KEY, soundOn ? 'on' : 'off');
    } catch {
      /* storage blocked: the mute choice just won't persist */
    }
    syncSoundButton();
  };

  // ————————————————— Music: always on, except when muted —————————————————
  // The chill radio: 100 relaxing pieces synthesised live, auto-advancing in a
  // shuffled order for hours. The lobby card and toasts show what is playing;
  // N / P skip to the next / previous piece.
  const musicTitleEl = document.getElementById('music-title');
  const musicMetaEl = document.getElementById('music-meta');
  let lastTrackOrder = -1;
  const pad2 = (n: number): string => String(n).padStart(2, '0');
  const showTrack = (t: TrackInfo): void => {
    if (musicTitleEl) musicTitleEl.textContent = `${pad2(t.order + 1)}/${t.total} · ${t.title.toUpperCase()}`;
    if (musicMetaEl) musicMetaEl.textContent = `${t.keyLabel.toUpperCase()} · ${t.bpm} BPM`;
  };
  const announceTrack = (t: TrackInfo, force: boolean): void => {
    showTrack(t);
    if (soundOn && music.isStarted && (force || started)) {
      hud.toast(`♪ ${pad2(t.order + 1)}/${t.total} · ${t.title.toUpperCase()} · ${t.keyLabel.toUpperCase()} · ${t.bpm} BPM`, 3200);
    }
  };
  const skipTrack = (delta: number): void => {
    music.start();
    const t = delta > 0 ? music.next() : music.prev();
    lastTrackOrder = t.order;
    announceTrack(t, true);
  };
  // Browsers only allow audio after a user gesture, so the soundtrack starts on
  // the very first click / key press / tap anywhere on the page (lobby, start
  // card, hangar — not just TAKE OFF). Once started it loops continuously
  // through the lobby, hangar, pause and flight; only the sound toggle (M or
  // the SOUND button) silences it.
  const kickMusic = (): void => {
    music.start();
    music.setEnabled(soundOn);
    const t = music.info;
    lastTrackOrder = t.order;
    announceTrack(t, false);
    window.removeEventListener('pointerdown', kickMusic, true);
    window.removeEventListener('keydown', kickMusic, true);
    window.removeEventListener('touchstart', kickMusic, true);
  };
  window.addEventListener('pointerdown', kickMusic, true);
  window.addEventListener('keydown', kickMusic, true);
  window.addEventListener('touchstart', kickMusic, true);

  const toggleZen = (): void => {
    zen = !zen;
    hud.setZen(zen);
  };

  // ————————————————— Landing / take-off / respawn —————————————————
  const stripForward = (site: LandingSite): [number, number] => [Math.sin(site.yaw), -Math.cos(site.yaw)];

  const takeOffFromStrip = (): void => {
    if (!landedSite || !rollout) return;
    const site = landedSite;
    const yaw = rollout.dir > 0 ? site.yaw : site.yaw + Math.PI;
    flight.reset(rollout.x, site.elevation + 2.75, rollout.z, yaw, 94, 0.085, true);
    flight.throttle = 1;
    rollout = null;
    landedSite = null;
    takeoffAssist = 1.4;
    beginSortie();
    lastBoomSeen = flight.lastBoom;
    snapCamera();
  };

  const safe = { x: 0, y: 0, z: 0, yaw: 0 };
  let safeTimer = 0;
  const spawnSnap = (): void => {
    snapCamera();
    lastBoomSeen = flight.lastBoom;
  };
  const respawnAtSafe = (): void => {
    flight.reset(safe.x, safe.y, safe.z, safe.yaw, 200);
    rollout = null;
    landedSite = null;
    takeoffAssist = 0;
    cine.active = false;
    cine.t = 0;
    beginSortie();
    spawnSnap();
    hud.clearBoom();
  };

  const btnFly = document.getElementById('btn-fly');

  /** Hide the lobby, stop the autopilot demo and start (or resume) flying. */
  function enterFlight(): void {
    const first = !started;
    started = true;
    menuOpen = false;
    startEl?.classList.add('hidden');
    startEl?.classList.remove('resume');
    flight.autopilot = false;
    keys.clear();
    if (first) {
      audio.start();
      audio.setEnabled(soundOn);
      music.start();
      music.setEnabled(soundOn);
    }
  }

  function takeOff(): void {
    if (started) return;
    enterFlight();
    // The aircraft is parked on the Alpine Valley runway: PLAY · TAKE OFF
    // launches the take-off run straight from the threshold. (FLY HERE to
    // another airport hands over on final approach instead, with no rollout.)
    if (landedSite && rollout) takeOffFromStrip();
  }

  /** Esc in flight: pause and return to the lobby, where the shop sits beside PLAY. */
  function openMenu(): void {
    if (!started || cine.active || menuOpen) return;
    if (shop.isOpen) shop.close();
    menuOpen = true;
    keys.clear();
    input.pitch = input.roll = input.yaw = 0;
    input.aim = null;
    input.burner = false;
    input.brake = false;
    input.thrUp = false;
    input.thrDown = false;
    startEl?.classList.add('resume');
    startEl?.classList.remove('hidden');
  }

  /** PLAY / CONTINUE in the lobby: start the first flight or un-pause. */
  function resumeFlight(): void {
    if (!menuOpen) return;
    menuOpen = false;
    startEl?.classList.add('hidden');
    startEl?.classList.remove('resume');
    keys.clear();
  }

  btnFly?.addEventListener('click', takeOff);
  document.getElementById('btn-continue')?.addEventListener('click', resumeFlight);
  document.getElementById('btn-sound-start')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSound();
  });

  window.addEventListener('keydown', (e) => {
    if (FLIGHT_KEYS.has(e.code)) e.preventDefault();
    if (e.repeat) return;
    // Hangar open: it is modal, only T / Esc close it.
    if (shop.isOpen) {
      if (e.code === 'KeyT' || e.code === 'Escape') closeHangar();
      return;
    }
    // Chill radio: N skips to the next piece, P returns to the previous one —
    // available in the lobby, in the hangar-free air and mid-flight alike.
    if (e.code === 'KeyN') {
      skipTrack(1);
      return;
    }
    if (e.code === 'KeyP') {
      skipTrack(-1);
      return;
    }
    keys.add(e.code);
    if (!started) {
      if (e.code === 'Enter' || e.code === 'Space') takeOff();
      return;
    }
    if (menuOpen) {
      // Lobby is open: Enter / Space / Esc continue the flight.
      if (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') resumeFlight();
      return;
    }
    if (e.code === 'KeyT') {
      openHangar();
      return;
    }
    if (e.code === 'Escape') {
      openMenu();
      return;
    }
    if (e.code === 'KeyH') toggleZen();
    else if (e.code === 'KeyM') toggleSound();
    else if (e.code === 'KeyG') {
      flight.gapRoll = !flight.gapRoll;
    } else if (e.code === 'KeyV') {
      aimOn = !aimOn;
      input.aim = null;
      hud.toast(aimOn ? 'MOUSE AIM ON · STEER WITH THE CURSOR' : 'MOUSE AIM OFF · KEYBOARD STICK', 2000);
    } else if (e.code === 'KeyR') {
      respawnAtSafe();
    } else if (e.code === 'KeyK') {
      flight.toggleGear();
    } else if (e.code === 'Space') {
      if (landedSite) takeOffFromStrip();
    } else if (e.code === 'KeyW') {
      // From a standstill on the runway W also rolls out for take-off.
      if (landedSite && rollout && rollout.speed === 0) takeOffFromStrip();
    } else if (e.code === 'KeyB') {
      if (!cine.active && !landedSite && !rollout) battle.dropBomb(pose);
    }
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });
  window.addEventListener('blur', () => keys.clear());

  // ————————————————— Resize —————————————————
  function onResize(): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const pr = Math.min(window.devicePixelRatio || 1, 1.75);
    pipeline.setSize(w, h, pr);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    hud.resize(w, h, Math.min(pr, 2));
  }
  window.addEventListener('resize', onResize);
  onResize();

  // ————————————————— Boot-time atmosphere —————————————————
  const weights = new Float32Array(BIOME_COUNT);
  streamer.weightsAtPoint(flight.pos.x, flight.pos.z, weights);
  updateDayCycle(0);
  updateAtmosphere(weights, 0, true);
  let region: RegionInfo | null = regionInfoAt(flight.pos.x, flight.pos.z);
  let regionTimer = 0;
  // R / crash respawn puts the aircraft back over the home airfield, 420 m up
  // and pointed down the runway.
  safe.x = homeSite.x;
  safe.y = homeSite.elevation + 420;
  safe.z = homeSite.z;
  safe.yaw = homeSite.yaw;

  // ————————————————— Helpers used by the frame loop —————————————————
  const updateRollout = (dt: number): void => {
    const r = rollout;
    if (!r) return;
    const site = r.site;
    const [fx, fz] = stripForward(site);
    const decel = LAND_ROLL_DECEL + (keys.has('ControlLeft') || keys.has('ControlRight') ? 9 : 0);
    r.speed = Math.max(0, r.speed - decel * dt);
    r.s += r.dir * r.speed * dt;
    r.r *= Math.exp(-dt * 1.6);
    // Do not roll off the far end of the pavement.
    const limit = site.length / 2 - 46;
    if (Math.abs(r.s) > limit) {
      r.s = Math.sign(r.s) * limit;
      r.speed = 0;
    }
    r.x = site.x + fx * r.s + Math.cos(site.yaw) * r.r;
    r.z = site.z + fz * r.s + Math.sin(site.yaw) * r.r;
    const yaw = r.dir > 0 ? site.yaw : site.yaw + Math.PI;
    flight.pos.set(r.x, site.elevation + 2.08, r.z);
    flight.quat.setFromAxisAngle(AXIS_Y, -yaw);
    flight.omega.set(0, 0, 0);
    flight.vel.set(fx * r.dir * r.speed, 0, fz * r.dir * r.speed);
    flight.abLevel = 0;
    flight.stalled = false;
    flight.crashed = false;
    flight.throttle = 0.03;
    // Keep the telemetry snapshot HUD/camera read in sync (flight.step is paused).
    const t = flight.telemetry;
    t.speed = r.speed;
    t.mach = r.speed / 340.3;
    t.aoa = 0;
    t.sideslip = 0;
    t.gForce = 1;
    t.stalled = false;
    t.agl = 2.08;
    t.vaporOpacity = 0;
    t.shockBurst = 0;
    t.throttle = 0.03;
    t.afterburner = 0;
    t.airbrake = r.speed > 0.5 ? 1 : 0;
    t.gear = 1;
    t.gearDown = true;
    t.crashed = false;
    if (r.speed <= 0.6) {
      r.speed = 0;
      landedSite = site;
      // First landing at an airport other than the last one pays out.
      if (site.id !== lastAirportId) {
        lastAirportId = site.id;
        applyHangar(earn(hangar, AIRPORT_REWARD));
        hud.toast(`WELCOME TO ${site.name.toUpperCase()} · +${money(AIRPORT_REWARD)}`, 4200);
      } else {
        hud.toast(`${site.name.toUpperCase()} · SPACE OR W TO TAKE OFF`, 2400);
      }
    }
  };

  /**
   * Shared landing rule, used both for the pre-contact capture (tryTouchdown)
   * and for the physics ground contact (world.touchdownAt). Returns the strip
   * and rollout direction when the aircraft is over a runway in a landable
   * state: gear locked down, near the runway heading, wings close to level,
   * and a speed / sink rate a real undercarriage would survive.
   */
  const landableAt = (
    x: number,
    z: number,
    speed: number,
    sink: number,
    fwd: THREE.Vector3,
    up: THREE.Vector3
  ): { site: LandingSite; q: NonNullable<ReturnType<typeof stripAt>>; dir: 1 | -1 } | null => {
    const q = stripAt(x, z, 4);
    if (!q) return null;
    const site = q.site;
    if (speed < 6 || speed > LAND_MAX_SPEED) return null;
    if (sink > LAND_MAX_SINK) return null;
    const [fx, fz] = stripForward(site);
    const hlen = Math.hypot(fwd.x, fwd.z);
    if (hlen < 1e-4) return null;
    const dot = (fwd.x * fx + fwd.z * fz) / hlen;
    if (Math.abs(dot) < 0.86) return null; // within ~30° of the runway heading
    if (up.y < 0.93) return null; // wings close to level (≤ ~21° of combined pitch/bank)
    // Wheels must be down and locked: gear up over the runway is a belly landing.
    if (flight.gear < 0.85) return null;
    return { site, q, dir: dot >= 0 ? 1 : -1 };
  };

  const tryTouchdown = (t: FlightModel['telemetry']): boolean => {
    const contact = flight.touchdownPending; // physics already touched the deck for us
    if (!started || rollout || landedSite || (t.crashed && !contact)) return false;
    const ok = landableAt(flight.pos.x, flight.pos.z, t.speed, -flight.vel.y, fwdV, upV);
    if (!ok) {
      flight.touchdownPending = false;
      return false;
    }
    const { site, q, dir } = ok;
    if (!contact) {
      // Airborne capture: only accept just above the deck, flare before contact.
      const h = flight.pos.y - (site.elevation + 2.1);
      if (h > 1.1 || h < -3.2) return false;
    }
    flight.touchdownPending = false;
    flight.crashed = false;
    t.crashed = false;
    flight.setGear(true);
    flight.gear = 1;
    t.gear = 1;
    t.gearDown = true;
    rollout = {
      site,
      dir,
      s: q.s,
      r: q.r,
      speed: Math.max(0, t.speed * 0.94),
      x: flight.pos.x,
      z: flight.pos.z
    };
    landedSite = null;
    boomKick = 0;
    return true;
  };

  const startCrashCine = (t: FlightModel['telemetry']): void => {
    const p = flight.crashedPos ?? flight.pos;
    const gy = surfaceAt(p.x, p.z);
    cine.active = true;
    cine.t = 0;
    cine.pos.set(p.x, Math.max(p.y, gy + 3), p.z);
    const dx = camPos.x - p.x;
    const dz = camPos.z - p.z;
    cine.angle = Math.atan2(dz, dx);
    const structural = pointInBoxes(p.x, p.y, p.z, 2.6, 1.2);
    cine.caption = structural ? 'STRUCTURE STRIKE' : p.y <= gy + 4 ? 'TERRAIN IMPACT' : 'AIRFRAME LOST';
    explosions.trigger(exPos.copy(cine.pos), 1.15, 0xc4a5);
    audio.explosion(1.25, 1);
    jet.group.visible = false;
    void t;
  };

  // ————————————————— Destination waypoint —————————————————
  let waypoint: WaypointMarker | null = null;
  const wpPos = new THREE.Vector3();
  const wpNdc = new THREE.Vector3();
  const wpCam = new THREE.Vector3();

  /**
   * Point the HUD at the nearest airport you haven't just landed at. When the
   * runway is inside the view frustum the HUD draws a pulsing diamond on it;
   * otherwise it puts an arrow on the screen edge in the right direction.
   */
  const updateWaypoint = (): void => {
    let dest: LandingSite | null = null;
    let best = Infinity;
    for (const s of LANDING_SITES) {
      if (s.id === lastAirportId) continue;
      const d = (s.x - flight.pos.x) * (s.x - flight.pos.x) + (s.z - flight.pos.z) * (s.z - flight.pos.z);
      if (d < best) {
        best = d;
        dest = s;
      }
    }
    if (!dest) {
      waypoint = null;
      return;
    }
    wpPos.set(dest.x, dest.elevation + 30, dest.z);
    camera.updateMatrixWorld();
    wpCam.copy(wpPos).applyMatrix4(camera.matrixWorldInverse);
    const ahead = wpCam.z < -1; // camera looks down −Z
    wpNdc.copy(wpPos).project(camera);
    const inView = ahead && wpNdc.z < 1 && Math.abs(wpNdc.x) <= 0.94 && Math.abs(wpNdc.y) <= 0.86;
    // Screen-space direction from the view centre to the airport (canvas y grows down).
    const angle = Math.atan2(-wpCam.y, wpCam.x);
    waypoint = {
      nx: clamp(wpNdc.x, -1, 1),
      ny: clamp(wpNdc.y, -1, 1),
      onScreen: inView,
      angle,
      dist: Math.hypot(dest.x - flight.pos.x, dest.z - flight.pos.z),
      label: dest.name.split(' ')[0].toUpperCase(),
      name: dest.name
    };
  };

  // ————————————————— Frame loop —————————————————
  let last = performance.now();
  let visualTime = 0;
  let snapAccum = 0;
  let chirpTimer = 3.5;

  const frame = (now: number): void => {
    requestAnimationFrame(frame);
    const rdt = clamp((now - last) / 1000, 0.0005, 0.05);
    last = now;
    visualTime += rdt;

    // ——— World clock: live sun position + day/night grade ———
    updateDayCycle(visualTime);

    // ——— Fly-to fade: fade out → prewarm + approach → fade in ———
    if (jump) {
      jump.t += rdt;
      if (jump.phase === 'out' && jump.t >= JUMP_FADE) {
        arriveAtAirport(jump.site);
        jump.phase = 'in';
        jump.t = 0;
      } else if (jump.phase === 'in' && jump.t >= JUMP_FADE) {
        jump = null;
      }
      if (jumpFade) {
        const o = jump ? (jump.phase === 'out' ? Math.min(1, jump.t / JUMP_FADE) : Math.max(0, 1 - jump.t / JUMP_FADE)) : 0;
        jumpFade.style.opacity = o.toFixed(3);
      }
    }

    // ——— Crash cinematic timing ———
    if (cine.active) {
      cine.t += rdt;
      if (cine.t >= CINE_LENGTH) {
        respawnAtSafe();
      }
    }
    const dt = cine.active ? rdt * CINE_TIMESCALE : rdt;

    // ——— Input → flight input ———
    const rolling = rollout !== null;
    const onStrip = landedSite !== null;
    // The hangar overlay, the Esc lobby and fly-to fades are modal: the world freezes behind them.
    const paused = shop.isOpen || jump !== null || menuOpen;
    if (!started || cine.active || rolling || onStrip || paused) {
      input.pitch = input.roll = input.yaw = 0;
      input.aim = null;
      input.burner = false;
      input.brake = false;
      input.thrUp = false;
      input.thrDown = false;
    } else {
      // Planes: ↑/↓ pitch, A/D roll, Q/E yaw, W/S throttle lever.
      // Helicopter: W/S tilt the disc forward/back, E/Q raise/lower the
      // collective (climb/descend), A/D bank, ←/→ swing the tail.
      const heli = mods.rotor > 0.5;
      if (heli) {
        input.pitch = (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0) + (keys.has('KeyS') ? 1 : 0) - (keys.has('KeyW') ? 1 : 0);
        input.roll = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
        input.yaw = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
        input.thrUp = keys.has('KeyE');
        input.thrDown = keys.has('KeyQ');
      } else {
        input.pitch = (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0);
        input.roll = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
        input.yaw = (keys.has('KeyE') ? 1 : 0) - (keys.has('KeyQ') ? 1 : 0);
        input.thrUp = keys.has('KeyW');
        input.thrDown = keys.has('KeyS');
      }
      input.burner = keys.has('ShiftLeft') || keys.has('ShiftRight');
      input.brake = keys.has('ControlLeft') || keys.has('ControlRight');
      // Mouse aim: steer the nose toward the cursor. Any arrow / roll / yaw key
      // — or the heli collective keys — pressed takes over from the mouse while held.
      input.aim = null;
      const stick = input.pitch !== 0 || input.roll !== 0 || input.yaw !== 0 || (heli && (input.thrUp || input.thrDown));
      if (aimOn && mouseSeen && !stick && takeoffAssist <= 0 && Math.hypot(aimNX, aimNY) > 0.13) {
        camera.updateMatrixWorld();
        aimVec.set(aimNX, aimNY, 0.5).unproject(camera).sub(camera.position);
        if (aimVec.lengthSq() > 1e-8) {
          aimVec.normalize();
          input.aim = aimVec;
        }
      }
      if (takeoffAssist > 0) {
        takeoffAssist -= dt;
        if (input.pitch >= 0) input.pitch = 0.55;
      }
    }

    if (rolling) updateRollout(dt);
    else if (!cine.active && !onStrip && !paused) flight.step(dt, input, world);
    // On the runway with the engine idling the jet stays put; keep the snapshot steady.
    const t = flight.telemetry;
    if (onStrip) {
      t.speed = 0;
      t.mach = 0;
      t.agl = 2.08;
      t.afterburner = 0;
      t.vaporOpacity = 0;
      t.shockBurst = 0;
      t.throttle = 0.03;
      t.airbrake = 0;
      t.crashed = false;
      t.stalled = false;
      t.gear = 1;
      t.gearDown = true;
    }

    // Jet body axes for this frame (used by camera, spray, combat).
    const q = flight.quat;
    upV.set(0, 1, 0).applyQuaternion(q);
    fwdV.set(0, 0, -1).applyQuaternion(q);
    rightV.set(1, 0, 0).applyQuaternion(q);
    pose.fwd.copy(fwdV);
    pose.right.copy(rightV);
    pose.up.copy(upV);

    // ——— Sonic boom ———
    if (flight.lastBoom !== lastBoomSeen) {
      lastBoomSeen = flight.lastBoom;
      if (started && Number.isFinite(flight.lastBoom)) {
        boomKick = 1;
        if (!t.crashed) {
          hud.boom();
          audio.boom();
        }
      }
    }
    boomKick = Math.max(0, boomKick - rdt * 1.5);

    // ——— Touch-down / crash detection ———
    if (started && !cine.active) tryTouchdown(t);
    if (t.crashed && !cine.active) startCrashCine(t);

    // ——— Chunk streaming around the jet's true position ———
    streamer.update(flight.pos.x, flight.pos.z);
    streamer.processQueue(started ? 5 : 9);

    // ——— Atmosphere follows the biome fields + the sun clock ———
    streamer.weightsAtPoint(flight.pos.x, flight.pos.z, weights);
    updateAtmosphere(weights, rdt);
    atmo.uTime.value = visualTime;
    const daylight = daylightAt(visualTime);

    regionTimer -= rdt;
    if (regionTimer <= 0) {
      regionTimer = 0.3;
      region = regionInfoAt(flight.pos.x, flight.pos.z);
    }

    // ——— Jet visual ———
    jet.group.position.copy(flight.pos);
    jet.group.quaternion.copy(flight.quat);
    jet.group.visible = !cine.active && !(t.crashed && flight.timeSinceCrash > 0.2);
    jet.update(paused ? 0 : rdt, visualTime, {
      vaporOpacity: t.vaporOpacity,
      coneAngle: t.coneAngle,
      shockBurst: t.shockBurst,
      afterburner: t.afterburner,
      throttle: t.throttle,
      speed: t.speed,
      stalled: t.stalled,
      gear: t.gear
    });

    // ——— Combat (enemies, tracers, bombs) ———
    const firing = started && !cine.active && !rolling && !onStrip && !paused && keys.has('Space');
    snapshot = battle.update(paused ? 0 : rdt, pose, firing, started && !cine.active && !t.crashed && !paused, camera);
    battle.updateVisuals(paused ? 0 : rdt, visualTime);

    // ——— Kill payout ———
    if (!paused) {
      const sortieKills = battle.sortieKills;
      if (sortieKills > paidKills) {
        const n = sortieKills - paidKills;
        paidKills = sortieKills;
        applyHangar(earn(hangar, KILL_REWARD * n));
        hud.toast(`PATROL JET DOWN · +${money(KILL_REWARD * n)}`, 2600);
      }
    }

    // ——— Explosions + water spray ———
    explosions.update(rdt);
    flatFwd.set(fwdV.x, 0, fwdV.z);
    if (flatFwd.lengthSq() < 1e-5) flatFwd.set(0, 0, -1);
    flatFwd.normalize();
    const depthHere = streamer.heightAt(flight.pos.x, flight.pos.z);
    // Desert-coast and dune-sea weights scale the sand dust kicked up from the ground.
    const dustHere = clamp((weights[3] + weights[8] * 0.85 - 0.2) / 0.5, 0, 1);
    if (started && !cine.active && !onStrip) {
      spray.update(rdt, flight.pos.x, flight.pos.y, flight.pos.z, t.agl, t.speed, depthHere, flatFwd.x, flatFwd.z, dustHere);
    } else {
      spray.update(rdt, 0, 0, 0, 999, 0, 0, 0, -1, 0);
    }

    // ——— Camera ———
    if (cine.active) {
      // Orbit the wreck slowly with letterbox bars; the explosion plays in real time.
      const ca = cine.angle + cine.t * 0.7;
      const rad = 54 + 30 * (1 - Math.exp(-cine.t * 1.3));
      const cxp = cine.pos.x + Math.cos(ca) * rad;
      const czp = cine.pos.z + Math.sin(ca) * rad;
      const cyp = Math.max(cine.pos.y + 17 + 9 * Math.sin(cine.t * 0.9), streamer.heightAt(cxp, czp) + 4);
      camera.up.set(0, 1, 0);
      camera.position.set(cxp, cyp, czp);
      lookV.copy(cine.pos).addScaledVector(upV, 4);
      camera.lookAt(lookV);
      const fovTarget = 56;
      if (Math.abs(camera.fov - fovTarget) > 0.02) {
        camera.fov += (fovTarget - camera.fov) * Math.min(1, rdt * 4);
        camera.updateProjectionMatrix();
      }
      camPos.copy(camera.position);
      camUp.set(0, 1, 0);
    } else {
      // Chase camera: behind and above, `up` locked to the jet's up.
      const sp = t.speed;
      const back = 17.5 + sp * 0.012 + t.afterburner * 1.8 + boomKick * 1.5;
      goalPos.copy(flight.pos).addScaledVector(upV, 3.3).addScaledVector(fwdV, -back);
      const follow = onStrip || rolling ? 5.5 : 9.5;
      camPos.lerp(goalPos, 1 - Math.exp(-rdt * follow));
      camUp.lerp(upV, 1 - Math.exp(-rdt * 13));
      if (camUp.lengthSq() < 1e-6) camUp.copy(upV);
      camUp.normalize();
      const floorY = Math.max(streamer.heightAt(camPos.x, camPos.z), 0) + 2.4;
      if (camPos.y < floorY) camPos.y = floorY;

      // Buffet: transonic shimmer, post-stall shudder and the boom kick.
      const shake =
        (0.028 + t.vaporOpacity * 0.2 + t.shockBurst * 0.42 + Math.min(1, sp / 440) * 0.06 + (t.stalled ? 0.3 : 0) + boomKick * 0.55) *
        (started ? 1 : 0.25);
      const sx = Math.sin(visualTime * 71.3) * shake + Math.sin(visualTime * 113.7 + 1.1) * shake * 0.5;
      const sy = Math.sin(visualTime * 83.9 + 0.7) * shake + Math.sin(visualTime * 127.1 + 2.3) * shake * 0.5;
      camera.up.copy(camUp);
      camera.position.copy(camPos).addScaledVector(rightV, sx).addScaledVector(camUp, sy);
      lookV
        .copy(flight.pos)
        .addScaledVector(fwdV, 24 + sp * 0.045)
        .addScaledVector(upV, 2.2)
        .addScaledVector(rightV, -sx * 1.7)
        .addScaledVector(camUp, -sy * 1.7);
      camera.lookAt(lookV);

      const fovTarget = 62 + Math.min(1, sp / 440) * 10 + t.afterburner * 5 + t.shockBurst * 3 + boomKick * 2;
      if (Math.abs(camera.fov - fovTarget) > 0.02) {
        camera.fov += (fovTarget - camera.fov) * Math.min(1, rdt * 5);
        camera.updateProjectionMatrix();
      }
    }
    atmo.uCamPos.value.copy(camera.position);

    // ——— Birdlife: flocks circle near the aircraft, species picked from the biome below ———
    birds.update(rdt, camera.position.x, camera.position.y, camera.position.z, weights);
    chirpTimer -= rdt;
    if (chirpTimer <= 0) {
      chirpTimer = 2.4 + Math.random() * 3.6;
      const near = birds.nearestDistance(camera.position.x, camera.position.y, camera.position.z);
      if (near < 540) audio.chirp(clamp(1 - near / 540, 0.15, 1));
    }

    // ——— Destination waypoint (next airport, projected into HUD space) ———
    if (started) updateWaypoint();

    // ——— Sun / sky / ocean follow ———
    const focusX = flight.pos.x + flatFwd.x * 170;
    const focusZ = flight.pos.z + flatFwd.z * 170;
    sun.target.position.set(focusX, (cine.active ? cine.pos.y : flight.pos.y) - 120, focusZ);
    sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, 950);
    sun.target.updateMatrixWorld();
    sun.color.copy(atmo.uSunColor.value);
    sun.intensity = 3.1 * daylight;
    hemi.color.copy(atmo.uAmbSky.value);
    hemi.groundColor.copy(atmo.uAmbGround.value);
    hemi.intensity = 0.3 + 1.6 * daylight;
    sky.position.copy(camera.position);
    clouds.position.x = camera.position.x;
    clouds.position.z = camera.position.z;
    // Above ~45 km you are in space: the cumulus deck far below is hidden and
    // the sky shader fades to black with stars and the sun.
    clouds.visible = camera.position.y < 45000;
    water.position.set(camera.position.x, 0, camera.position.z);

    // ——— Render ———
    pipeline.update(rdt, camera, t.shockBurst * 0.28 + t.afterburner * 0.08 + boomKick * 0.2 + (cine.active ? 0.35 : 0));
    pipeline.render(rdt);

    // ——— HUD ———
    const rpy = quatToRPY(flight.quat);
    hud.update(
      rdt,
      {
        speed: t.speed,
        mach: t.mach,
        agl: t.agl,
        msl: flight.pos.y,
        gForce: t.gForce,
        throttle: t.throttle,
        afterburner: t.afterburner,
        airbrake: t.airbrake,
        gearDown: t.gearDown || mods.rotor > 0.5,
        stalled: t.stalled,
        shockBurst: t.shockBurst,
        sinceBoom: t.sinceBoom,
        crashed: t.crashed,
        gapRoll: t.gapRoll,
        roll: rpy.roll,
        pitch: rpy.pitch,
        yaw: rpy.yaw,
        vaporOpacity: t.vaporOpacity,
        firing: snapshot.firing,
        gunHeat: snapshot.gunHeat,
        gunHot: snapshot.overheated || snapshot.gunHeat > 0.82,
        kills: snapshot.kills,
        bombs: snapshot.bombs,
        clock: dayClockLabel(visualTime),
        cash: hangar.cash,
        plane: mods.name,
        armed: mods.armed
      },
      {
        zen,
        started,
        crashed: t.crashed,
        rolling,
        landed: onStrip,
        cinematic: cine.active,
        caption: cine.caption,
        markers: snapshot.markers,
        waypoint
      },
      region
    );

    // ——— Sound ———
    audio.update(paused ? 0 : rdt, {
      speed: t.speed,
      afterburner: t.afterburner,
      throttle: t.throttle,
      vaporOpacity: t.vaporOpacity,
      stalled: t.stalled,
      agl: t.agl
    });

    // ——— Chill radio: announce each new piece as it starts ———
    {
      const tr = music.info;
      if (tr.order !== lastTrackOrder) {
        lastTrackOrder = tr.order;
        announceTrack(tr, true);
      }
    }

    // ——— Remember a safe spot for R / crash respawn ———
    safeTimer -= rdt;
    if (safeTimer <= 0 && started && !t.crashed && !cine.active && t.agl > 320 && Math.abs(t.gForce) < 6.5) {
      safeTimer = 0.4;
      safe.x = flight.pos.x;
      safe.y = flight.pos.y;
      safe.z = flight.pos.z;
      safe.yaw = rpy.yaw;
    }
    snapAccum += rdt;
    void snapAccum;
    void stripLocal;
  };

  lastBoomSeen = flight.lastBoom;
  requestAnimationFrame(frame);
}

boot();
