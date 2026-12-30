/**
 * Hangar: aircraft catalogue, upgrade tree, economy and persistence.
 *
 * Pure data + tiny immutable state transitions so the logic suite can walk
 * every purchase path without a browser. `main.ts` owns one HangarState and
 * swaps it for the returned copy whenever the player buys something.
 *
 *   • 400 airframes, 100 per family, every one a different model:
 *       – small jets   (kind 'fighter',  ids 'fighter', 'jet-2' … 'jet-100')
 *       – helicopters  (kind 'heli',     ids 'heli',    'heli-2' … 'heli-100')
 *       – flying-wing bombers (kind 'b2', ids 'b2', 'bomber-2' … 'bomber-100')
 *       – passenger jets (kind 'airliner', ids 'airliner', 'passenger-2' … 'passenger-100')
 *     The catalogue is generated deterministically from seeded PRNGs, so ids,
 *     names, prices, stats and the visual `look` of every airframe never change
 *     between sessions. The original four ids stay the #1 of each family with
 *     their original prices and tuning.
 *   • Four upgrades (engine, handling, guns, burner), three levels each.
 *   • Cash comes from enemy kills and from landing at a different airport.
 *   • Only the player shoots: patrol jets are unarmed targets, so there is no
 *     hull / damage / shoot-down system (old saved `armor` keys are ignored).
 */
export type PlaneKind = 'fighter' | 'heli' | 'b2' | 'airliner';
export type PlaneId = string;
export type UpgradeId = 'engine' | 'handling' | 'guns' | 'burner';
export type ItemId = 'bombs' | 'cooler' | 'booster';

export const PLANE_KINDS: PlaneKind[] = ['fighter', 'heli', 'b2', 'airliner'];
export const KIND_LABELS: Record<PlaneKind, string> = {
  fighter: 'Small jets',
  heli: 'Helicopters',
  b2: 'B-2 bombers',
  airliner: 'Passenger jets'
};
/** How many distinct airframes each family has. */
export const PLANES_PER_KIND = 100;
export const UPGRADE_IDS: UpgradeId[] = ['engine', 'handling', 'guns', 'burner'];
export const ITEM_IDS: ItemId[] = ['bombs', 'cooler', 'booster'];
export const MAX_LEVEL = 3;
/** How many of each consumable item can be stocked at once. */
export const ITEM_MAX = 3;

export interface ItemSpec {
  id: ItemId;
  name: string;
  blurb: string;
  price: number;
  /** Short effect label shown on the shop card. */
  effect: string;
}

/** Single-use sortie consumables bought in the hangar. */
export const ITEMS: Record<ItemId, ItemSpec> = {
  bombs: { id: 'bombs', name: 'Bomb Pack', blurb: '+5 bombs loaded for the next sortie.', price: 1500, effect: '+5 bombs' },
  cooler: { id: 'cooler', name: 'Gun Cooler', blurb: 'Cannons cool 30% faster for the next sortie.', price: 1200, effect: '+30% gun cooling' },
  booster: { id: 'booster', name: 'Burner Booster', blurb: '+8% afterburner thrust for the next sortie.', price: 2000, effect: '+8% burner thrust' }
};
export const START_CASH = 40000;
export const KILL_REWARD = 4000;
export const AIRPORT_REWARD = 12000;
export const UPGRADE_COSTS = [3500, 7000, 11000] as const;
export const STORAGE_KEY = 'machline-hangar-v1';

/**
 * Visual parameters that drive the parametric model builders in
 * `world/aircraft.ts`. Plain JSON numbers/booleans so saves stay tiny.
 */
export interface PlaneLook {
  /** Main skin colour (hex). */
  skin: number;
  /** Accent / stripe colour (hex). */
  accent: number;
  /** Dark secondary colour (hex). */
  trim: number;
  /** Fuselage length scale (1 = stock). */
  len: number;
  /** Wing span / rotor radius scale (1 = stock). */
  span: number;
  /** Fuselage girth scale (1 = stock). */
  girth: number;
  /** Sweep / planform sharpness (1 = stock). */
  sweep: number;
  /** Engine count (jets 1–2, passenger 2–4, bombers 2–4, heli 0). */
  engines: number;
  /** Twin canted fins (jet), twin fins (passenger/bomber). */
  twinFin: boolean;
  /** Wingtip fins / winglets. */
  winglets: boolean;
  /** High wing instead of low wing. */
  highWing: boolean;
  /** Canard foreplanes. */
  canard: boolean;
  /** Livery pattern id 0–3. */
  stripes: number;
  /** Canopy style 0–2. */
  canopy: number;
  /** Main rotor blade count 2–6 (heli). */
  blades: number;
  /** Tail style 0 conventional, 1 T-tail, 2 fenestron (no tail rotor), 3 twin. */
  tailStyle: number;
  /** Skid landing gear instead of wheels (heli). */
  skids: boolean;
  /** Dorsal hump scale (bomber). */
  hump: number;
  /** Trailing-edge notch count (bomber). */
  teeth: number;
  /** Nose length 0–1. */
  nose: number;
}

export interface PlaneSpec {
  id: PlaneId;
  /** Family / emblem kind. */
  kind: PlaneKind;
  /** 0-based position inside its family (0 = the stock #1 airframe). */
  index: number;
  name: string;
  role: string;
  price: number;
  blurb: string;
  /** Flight-model tuning multipliers (stock fighter = 1). */
  thrust: number;
  agility: number;
  gLimit: number;
  /** Combat. */
  armed: boolean;
  bombsMax: number;
  /** Maximum radius of the transonic vapor cone (bigger airframes → wider). */
  coneMaxR: number;
  /** Enemy patrols engage this aircraft (false = civilian airspace, chill). */
  hostile: boolean;
  /** Rotor lift 0..1: 1 = helicopter (rotor thrust along body up, no wing stall, gentle bank ceiling). */
  rotor: number;
  /** Parametric model parameters. */
  look: PlaneLook;
}

/* ————————————————————— Deterministic generator ————————————————————— */

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = <T,>(rng: () => number, list: readonly T[]): T => list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
/** Random value in [lo, hi] snapped to 0.05 steps so looks stay chunky and repeatable. */
const step05 = (rng: () => number, lo: number, hi: number): number => Math.round((lo + (hi - lo) * rng()) * 20) / 20;

const SKINS = [0x98a4b6, 0x6f7c8c, 0x2e3b4e, 0x3b4534, 0x24452f, 0xb8bfc8, 0xd9dde4, 0x7a2b24, 0x2a4d7a, 0x1e2a36, 0xc9b37a, 0x4d6b5c, 0x8a6a3a, 0x3a3f47, 0xe8e4d8, 0x5a2f6e, 0x14495a, 0xa33b2a, 0x22262c, 0xc27a3a] as const;
const ACCENTS = [0xff6a2a, 0x1f5fd0, 0xd8b23a, 0xd43a3a, 0x22b573, 0xf2f2f2, 0x8a4fff, 0x00b4d8, 0xff4d8d, 0xffd23f, 0x2b2f36, 0xc0c8d0] as const;
const ACCENT_NAMES = ['Solar', 'Cobalt', 'Gold', 'Crimson', 'Jade', 'Pearl', 'Violet', 'Lagoon', 'Rose', 'Amber', 'Gunmetal', 'Silver'] as const;
const TRIMS = [0x2a3240, 0x1d1a20, 0x15171b, 0x3a3f47, 0x101418, 0x4a4238, 0x20262e] as const;

const ADJ = ['Iron', 'Red', 'Blue', 'Night', 'Storm', 'Solar', 'Frost', 'Ember', 'Silver', 'Onyx'] as const;

const JET_NOUNS = ['Kestrel', 'Falcon', 'Osprey', 'Harrier', 'Viper', 'Talon', 'Lancer', 'Cobra', 'Mirage', 'Tempest'] as const;
const JET_PREFIX = ['F-', 'J-', 'Su-', 'MiG-', 'EF-', 'JF-', 'KFX-', 'T-', 'HAL-', 'S-'] as const;
const JET_NUMS = [39, 47, 52, 58, 63, 71, 84, 92, 105, 118] as const;
const JET_ROLES = ['Light jet', 'Interceptor', 'Strike jet', 'Trainer jet', 'Multirole jet', 'Air-superiority jet'] as const;

const HELI_NOUNS = ['Wasp', 'Hornet', 'Mantis', 'Albatross', 'Cayman', 'Lynx', 'Osprey', 'Shrike', 'Cicada', 'Vulture'] as const;
const HELI_PREFIX = ['AH-', 'UH-', 'CH-', 'MH-', 'Ka-', 'Mi-', 'Z-', 'H-', 'SH-', 'V-'] as const;
const HELI_NUMS = [9, 14, 22, 28, 35, 46, 52, 60, 64, 72] as const;
const HELI_ROLES = ['Scout helicopter', 'Utility helicopter', 'Attack helicopter', 'Transport helicopter', 'Naval helicopter'] as const;

const BOMBER_NOUNS = ['Spirit', 'Spectre', 'Raider', 'Sentinel', 'Nomad', 'Wraith', 'Phantom', 'Revenant', 'Vagrant', 'Marauder'] as const;
const BOMBER_PREFIX = ['B-', 'B-', 'B-', 'BR-', 'HB-', 'SB-', 'XTB-', 'AB-', 'GB-', 'TB-'] as const;
const BOMBER_NUMS = [2, 3, 5, 7, 11, 14, 18, 21, 26, 31] as const;
const BOMBER_ROLES = ['Flying-wing bomber', 'Stealth bomber', 'Heavy bomber', 'Long-range bomber'] as const;

const AIRLINER_MAKERS = ['Aero', 'Borealis', 'Cirrus', 'Drift', 'Equinox', 'Fjord', 'Gale', 'Helix', 'Ibis', 'Juno'] as const;
const AIRLINER_CODES = [210, 220, 230, 240, 250, 260, 270, 280, 290, 300] as const;
const AIRLINER_SKIES = ['Skyline', 'Horizon', 'Meridian', 'Aurora', 'Stratos', 'Solstice', 'Zephyr', 'Voyager', 'Pacifica', 'Atlas'] as const;
const AIRLINER_ROLES = ['Regional jet', 'Narrow-body airliner', 'Wide-body airliner', 'Long-haul airliner'] as const;

const ID_PREFIX: Record<PlaneKind, string> = { fighter: 'jet', heli: 'heli', b2: 'bomber', airliner: 'passenger' };

const LEGACY_IDS: Record<PlaneKind, string> = { fighter: 'fighter', heli: 'heli', b2: 'b2', airliner: 'airliner' };

const LEGACY_LOOKS: Record<PlaneKind, PlaneLook> = {
  fighter: {
    skin: 0x98a4b6, accent: 0xff6a2a, trim: 0x2a3240, len: 1, span: 1, girth: 1, sweep: 1, engines: 2,
    twinFin: true, winglets: false, highWing: false, canard: false, stripes: 0, canopy: 0, blades: 0, tailStyle: 0,
    skids: false, hump: 1, teeth: 3, nose: 0
  },
  heli: {
    skin: 0x3b4534, accent: 0x1c2119, trim: 0x1c2119, len: 1, span: 1, girth: 1, sweep: 1, engines: 0,
    twinFin: false, winglets: false, highWing: false, canard: false, stripes: 0, canopy: 0, blades: 4, tailStyle: 0,
    skids: true, hump: 1, teeth: 3, nose: 0
  },
  b2: {
    skin: 0x24272d, accent: 0x2f333b, trim: 0x15171b, len: 1, span: 1, girth: 1, sweep: 1, engines: 2,
    twinFin: false, winglets: false, highWing: false, canard: false, stripes: 0, canopy: 0, blades: 0, tailStyle: 0,
    skids: false, hump: 1, teeth: 3, nose: 0
  },
  airliner: {
    skin: 0xf0f2f6, accent: 0x1f5fd0, trim: 0xc7ced9, len: 1, span: 1, girth: 1, sweep: 1, engines: 2,
    twinFin: false, winglets: true, highWing: false, canard: false, stripes: 0, canopy: 0, blades: 0, tailStyle: 0,
    skids: false, hump: 1, teeth: 3, nose: 0
  }
};

/** Axiomatic look per family + index; unique by construction (index drives the structural fields). */
function makeLook(kind: PlaneKind, i: number, rng: () => number): PlaneLook {
  const base = { ...LEGACY_LOOKS[kind] };
  if (i === 0) return base;
  const skinIdx = Math.floor(rng() * SKINS.length);
  let accentIdx = Math.floor(rng() * ACCENTS.length);
  if (Number(ACCENTS[accentIdx]) === Number(SKINS[skinIdx])) accentIdx = (accentIdx + 5) % ACCENTS.length;
  const look: PlaneLook = {
    skin: SKINS[skinIdx],
    accent: ACCENTS[accentIdx],
    trim: pick(rng, TRIMS),
    len: step05(rng, 0.75, 1.3),
    span: step05(rng, 0.75, 1.3),
    girth: step05(rng, 0.8, 1.25),
    sweep: step05(rng, 0.7, 1.3),
    engines: 2,
    twinFin: false,
    winglets: false,
    highWing: false,
    canard: false,
    stripes: i % 4,
    canopy: 0,
    blades: 0,
    tailStyle: 0,
    skids: false,
    hump: 1,
    teeth: 3,
    nose: step05(rng, 0.2, 1)
  };
  if (kind === 'fighter') {
    look.engines = i % 3 === 0 ? 1 : 2;
    look.twinFin = i % 2 === 0;
    look.canard = i % 4 === 1;
    look.winglets = i % 5 === 2;
    look.canopy = i % 2;
  } else if (kind === 'heli') {
    look.engines = 0;
    look.blades = 2 + (i % 5);
    look.tailStyle = [0, 1, 2, 3][i % 4];
    look.skids = i % 3 !== 0;
    look.canopy = i % 2;
    look.len = step05(rng, 0.8, 1.3);
    look.girth = step05(rng, 0.85, 1.25);
  } else if (kind === 'b2') {
    look.engines = i % 4 === 0 ? 4 : 2;
    look.hump = step05(rng, 0.5, 1.5);
    look.teeth = 2 + (i % 6);
    look.canard = i % 3 === 0;
    look.winglets = i % 4 === 2;
  } else {
    look.engines = i % 5 === 0 ? 4 : 2;
    look.highWing = i % 3 === 0;
    look.winglets = i % 4 !== 0;
    look.twinFin = i % 7 === 0;
  }
  return look;
}

function makeName(kind: PlaneKind, i: number): string {
  const a = Math.floor(i / 10); // 0..9
  const b = i % 10; // 0..9
  if (i === 0) return kind === 'fighter' ? 'F-39 Kestrel' : kind === 'heli' ? 'AH-9 Wasp' : kind === 'b2' ? 'B-2 Spirit' : 'A320 Skyline';
  if (kind === 'fighter') return `${JET_PREFIX[b]}${JET_NUMS[a]} ${ADJ[a]} ${JET_NOUNS[b]}`;
  if (kind === 'heli') return `${HELI_PREFIX[b]}${HELI_NUMS[a]} ${ADJ[a]} ${HELI_NOUNS[b]}`;
  if (kind === 'b2') return `${BOMBER_PREFIX[b]}${BOMBER_NUMS[a]} ${ADJ[a]} ${BOMBER_NOUNS[b]}`;
  return `${AIRLINER_MAKERS[b]} ${AIRLINER_CODES[a]} ${AIRLINER_SKIES[b]}`;
}

function makeStats(kind: PlaneKind, i: number, price: number, rng: () => number): Pick<PlaneSpec, 'thrust' | 'agility' | 'gLimit' | 'armed' | 'bombsMax' | 'coneMaxR' | 'hostile' | 'rotor'> {
  const r2 = (v: number): number => Math.round(v * 100) / 100;
  if (kind === 'heli') {
    return { thrust: r2(0.94 + 0.34 * rng()), agility: r2(1.04 + 0.38 * rng()), gLimit: 1, armed: true, bombsMax: 4 + (i % 7), coneMaxR: 0, hostile: true, rotor: 1 };
  }
  if (kind === 'b2') {
    return { thrust: r2(0.5 + 0.26 * rng()), agility: r2(0.4 + 0.3 * rng()), gLimit: r2(0.4 + 0.32 * rng()), armed: true, bombsMax: 16 + (i % 15), coneMaxR: r2(7 + 1.4 * rng()), hostile: true, rotor: 0 };
  }
  if (kind === 'airliner') {
    return { thrust: r2(0.56 + 0.3 * rng()), agility: r2(0.42 + 0.26 * rng()), gLimit: r2(0.36 + 0.22 * rng()), armed: false, bombsMax: 0, coneMaxR: r2(5.2 + 1.6 * rng()), hostile: false, rotor: 0 };
  }
  void price;
  return { thrust: r2(0.86 + 0.46 * rng()), agility: r2(0.88 + 0.48 * rng()), gLimit: r2(0.86 + 0.44 * rng()), armed: true, bombsMax: 6 + (i % 9), coneMaxR: r2(5.6 + 1.6 * rng()), hostile: true, rotor: 0 };
}

function makeBlurb(kind: PlaneKind, look: PlaneLook, role: string, bombsMax: number): string {
  const a = ACCENT_NAMES[Math.max(0, ACCENTS.indexOf(look.accent as (typeof ACCENTS)[number]))];
  const livery = `${a} livery`;
  if (kind === 'fighter') {
    return `${look.engines === 1 ? 'Single' : 'Twin'}-engine ${look.canard ? 'canard delta' : 'swept-wing'} ${look.twinFin ? 'twin-fin' : 'single-fin'} jet in ${livery}. Carries ${bombsMax} bombs.`;
  }
  if (kind === 'heli') {
    const tail = look.tailStyle === 2 ? 'fenestron' : look.tailStyle === 1 ? 'T-tail' : look.tailStyle === 3 ? 'twin-tail' : 'tail-rotor';
    return `${look.blades}-blade ${tail} ${look.skids ? 'skid' : 'wheeled'} helicopter in ${livery}. Carries ${bombsMax} bombs.`;
  }
  if (kind === 'b2') {
    return `${look.hump > 1.05 ? 'Deep-humped' : 'Sleek'} flying wing with ${look.teeth} notches on the trailing edge${look.canard ? ' and foreplanes' : ''} in ${livery}. Carries ${bombsMax} bombs.`;
  }
  return `${look.engines === 4 ? 'Four' : 'Twin'}-engine ${look.highWing ? 'high-wing' : 'low-wing'} ${role.toLowerCase()} in ${livery}. No guns, no enemies — chill flights between airports.`;
}

const KIND_PRICE: Record<PlaneKind, [number, number]> = {
  fighter: [3000, 28000],
  heli: [6000, 34000],
  b2: [10000, 58000],
  airliner: [8000, 40000]
};

/** Legacy (#1) airframes keep their original tuning and price. */
const LEGACY: Record<string, Omit<PlaneSpec, 'look' | 'kind' | 'index'>> = {
  fighter: {
    id: 'fighter', name: 'F-39 Kestrel', role: 'Fighter jet', price: 0,
    blurb: 'Twin-engine multirole fighter. Fast, agile and armed — the stock airframe.',
    thrust: 1, agility: 1, gLimit: 1, armed: true, bombsMax: 10, coneMaxR: 6.2, hostile: true, rotor: 0
  },
  heli: {
    id: 'heli', name: 'AH-9 Wasp', role: 'Attack helicopter', price: 22000,
    blurb: 'Rotorcraft. Hover on the spot, tilt to move, climb straight up with E — its cannon never stalls.',
    thrust: 1.1, agility: 1.25, gLimit: 1, armed: true, bombsMax: 6, coneMaxR: 0, hostile: true, rotor: 1
  },
  b2: {
    id: 'b2', name: 'B-2 Spirit', role: 'Stealth bomber', price: 60000,
    blurb: 'Flying-wing bomber. Heavy and wide-turning, but carries 20 bombs.',
    thrust: 0.62, agility: 0.55, gLimit: 0.55, armed: true, bombsMax: 20, coneMaxR: 7.6, hostile: true, rotor: 0
  },
  airliner: {
    id: 'airliner', name: 'A320 Skyline', role: 'Airliner', price: 36000,
    blurb: 'Two-engine narrow-body jet. No guns, no enemies — just chill flights between airports.',
    thrust: 0.72, agility: 0.55, gLimit: 0.45, armed: false, bombsMax: 0, coneMaxR: 5.6, hostile: false, rotor: 0
  }
};

function buildCatalogue(): { ids: PlaneId[]; planes: Record<PlaneId, PlaneSpec> } {
  const ids: PlaneId[] = [];
  const planes: Record<PlaneId, PlaneSpec> = {};
  const usedNames = new Set<string>();
  for (const kind of PLANE_KINDS) {
    const rng = mulberry32(0x9e3779b9 ^ (kind.length * 2654435761) ^ kind.charCodeAt(0) * 97);
    const usedPrices = new Set<number>();
    const [lo, hi] = KIND_PRICE[kind];
    for (let i = 0; i < PLANES_PER_KIND; i++) {
      const id = i === 0 ? LEGACY_IDS[kind] : `${ID_PREFIX[kind]}-${i + 1}`;
      const look = makeLook(kind, i, rng);
      if (i === 0) {
        const leg = LEGACY[id];
        planes[id] = { ...leg, kind, index: 0, look };
      } else {
        let name = makeName(kind, i);
        if (usedNames.has(name)) name = `${name} ${i + 1}`;
        usedNames.add(name);
        // Price climbs with the index, with a seeded wobble, always on a $500 step.
        const tier = i / (PLANES_PER_KIND - 1);
        let price = Math.round((lo + (hi - 2000 - lo) * Math.pow(tier, 0.85) + (rng() - 0.5) * 1800) / 500) * 500;
        price = Math.max(lo, Math.min(hi, price));
        while (usedPrices.has(price) || price === LEGACY[LEGACY_IDS[kind]].price) price += 500;
        usedPrices.add(price);
        const role = pick(rng, kind === 'fighter' ? JET_ROLES : kind === 'heli' ? HELI_ROLES : kind === 'b2' ? BOMBER_ROLES : AIRLINER_ROLES);
        const stats = makeStats(kind, i, price, rng);
        planes[id] = {
          id,
          kind,
          index: i,
          name,
          role,
          price,
          blurb: makeBlurb(kind, look, role, stats.bombsMax),
          ...stats,
          look
        };
      }
      ids.push(id);
    }
  }
  return { ids, planes };
}

const catalogue = buildCatalogue();
export const PLANE_IDS: PlaneId[] = catalogue.ids;
export const PLANES: Record<PlaneId, PlaneSpec> = catalogue.planes;

/** Ids of one family, in catalogue order. */
export function planesOfKind(kind: PlaneKind): PlaneId[] {
  return PLANE_IDS.filter((id) => PLANES[id].kind === kind);
}

export interface HangarState {
  cash: number;
  selected: PlaneId;
  owned: Record<PlaneId, boolean>;
  upgrades: Record<UpgradeId, number>;
  /** Stocked consumables (bomb packs, gun coolers, burner boosters). */
  items: Record<ItemId, number>;
}

export function defaultHangar(): HangarState {
  const owned: Record<PlaneId, boolean> = {};
  for (const id of PLANE_IDS) owned[id] = id === 'fighter';
  return {
    cash: START_CASH,
    selected: 'fighter',
    owned,
    upgrades: { engine: 0, handling: 0, guns: 0, burner: 0 },
    items: { bombs: 0, cooler: 0, booster: 0 }
  };
}

/** Price of the next level of an upgrade (Infinity when maxed). */
export function upgradeCost(level: number): number {
  return level >= MAX_LEVEL || level < 0 ? Infinity : UPGRADE_COSTS[level];
}

/** Defensive rebuild of persisted JSON: anything odd falls back to the default. */
export function sanitizeHangar(raw: unknown): HangarState {
  const base = defaultHangar();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;
  if (typeof r.cash === 'number' && Number.isFinite(r.cash)) base.cash = Math.max(0, Math.round(r.cash));
  if (typeof r.selected === 'string' && PLANES[r.selected]) {
    const id = r.selected;
    if (id === 'fighter' || (r.owned && typeof r.owned === 'object' && (r.owned as Record<string, unknown>)[id] === true)) base.selected = id;
  }
  if (r.owned && typeof r.owned === 'object') {
    const o = r.owned as Record<string, unknown>;
    for (const id of PLANE_IDS) if (id === 'fighter' || o[id] === true) base.owned[id] = true;
  }
  if (r.upgrades && typeof r.upgrades === 'object') {
    const u = r.upgrades as Record<string, unknown>;
    for (const id of UPGRADE_IDS) {
      const v = u[id];
      if (typeof v === 'number' && Number.isFinite(v)) base.upgrades[id] = Math.max(0, Math.min(MAX_LEVEL, Math.floor(v)));
    }
  }
  if (r.items && typeof r.items === 'object') {
    const it = r.items as Record<string, unknown>;
    for (const id of ITEM_IDS) {
      const v = it[id];
      if (typeof v === 'number' && Number.isFinite(v)) base.items[id] = Math.max(0, Math.min(ITEM_MAX, Math.floor(v)));
    }
  }
  return base;
}

export function loadHangar(storage: Pick<Storage, 'getItem'> | null | undefined): HangarState {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return defaultHangar();
    return sanitizeHangar(JSON.parse(raw));
  } catch {
    return defaultHangar();
  }
}

export function saveHangar(state: HangarState, storage: Pick<Storage, 'setItem'> | null | undefined): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* private mode / quota: progress just won't persist */
  }
}

export function canBuyPlane(s: HangarState, id: PlaneId): boolean {
  const p = PLANES[id];
  return !!p && !s.owned[id] && s.cash >= p.price;
}

/** Returns a new state with the plane bought and selected (or the same state if not possible). */
export function buyPlane(s: HangarState, id: PlaneId): HangarState {
  if (!canBuyPlane(s, id)) return s;
  return { ...s, cash: s.cash - PLANES[id].price, owned: { ...s.owned, [id]: true }, selected: id };
}

export function selectPlane(s: HangarState, id: PlaneId): HangarState {
  if (!PLANES[id] || !s.owned[id] || s.selected === id) return s;
  return { ...s, selected: id };
}

export function canBuyUpgrade(s: HangarState, id: UpgradeId): boolean {
  const lvl = s.upgrades[id];
  return lvl < MAX_LEVEL && s.cash >= UPGRADE_COSTS[lvl];
}

export function buyUpgrade(s: HangarState, id: UpgradeId): HangarState {
  if (!canBuyUpgrade(s, id)) return s;
  const lvl = s.upgrades[id];
  return { ...s, cash: s.cash - UPGRADE_COSTS[lvl], upgrades: { ...s.upgrades, [id]: lvl + 1 } };
}

export function canBuyItem(s: HangarState, id: ItemId): boolean {
  return s.items[id] < ITEM_MAX && s.cash >= ITEMS[id].price;
}

/** Buy one consumable; the returned state is new (or the same state if not possible). */
export function buyItem(s: HangarState, id: ItemId): HangarState {
  if (!canBuyItem(s, id)) return s;
  return { ...s, cash: s.cash - ITEMS[id].price, items: { ...s.items, [id]: s.items[id] + 1 } };
}

/** True when at least one consumable is stocked. */
export function hasItems(s: HangarState): boolean {
  return ITEM_IDS.some((id) => s.items[id] > 0);
}

/** Spend every stocked item at the start of a new sortie. */
export function consumeItems(s: HangarState): HangarState {
  if (!hasItems(s)) return s;
  return { ...s, items: { bombs: 0, cooler: 0, booster: 0 } };
}

export function earn(s: HangarState, amount: number): HangarState {
  return amount > 0 ? { ...s, cash: s.cash + Math.round(amount) } : s;
}

/** Everything the flight model, battle and HUD need for the selected aircraft. */
export interface AircraftMods {
  id: PlaneId;
  name: string;
  role: string;
  thrust: number;
  agility: number;
  gLimit: number;
  burner: number;
  gunRate: number;
  gunHeat: number;
  /** Gun heat-bleed multiplier from stocked Gun Coolers (1 = stock). */
  coolMul: number;
  bombsMax: number;
  armed: boolean;
  hostile: boolean;
  coneMaxR: number;
  /** Rotor lift 0..1 (1 = helicopter). */
  rotor: number;
}

export function aircraftMods(s: HangarState): AircraftMods {
  const p = PLANES[s.selected] ?? PLANES.fighter;
  const u = s.upgrades;
  return {
    id: p.id,
    name: p.name,
    role: p.role,
    thrust: p.thrust * (1 + 0.08 * u.engine),
    agility: p.agility * (1 + 0.09 * u.handling),
    gLimit: p.gLimit,
    burner: (1 + 0.1 * u.burner) * (1 + 0.08 * s.items.booster),
    gunRate: 1 + 0.12 * u.guns,
    gunHeat: 1 - 0.12 * u.guns,
    coolMul: 1 + 0.3 * s.items.cooler,
    bombsMax: p.bombsMax > 0 ? p.bombsMax + 5 * s.items.bombs : 0,
    armed: p.armed,
    hostile: p.hostile,
    coneMaxR: p.coneMaxR,
    rotor: p.rotor
  };
}
