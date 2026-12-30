/**
 * Hangar overlay (the shop):
 *   • tabbed panels: airframes, upgrades, armory (consumables), inventory,
 *     airports and game data — every panel stays in the DOM, CSS shows the
 *     active one
 *   • consumables (bomb packs, gun coolers, burner boosters) and an inventory
 *     summary of everything owned
 *   • the airport directory with one-click fly-to for any airfield in the world
 *   • data tools: download the whole game as one HTML file, download the hangar
 *     save file, save a screenshot PNG, restore a downloaded save
 *
 * The card markup is generated here from the pure catalogue in
 * `game/hangar.ts` and the airfield list in `world/field.ts`; the static shell
 * lives in index.html (#hangar). One delegated click handler reads
 * `data-act` / `data-id` and reports to the callbacks supplied by main.ts,
 * which owns the HangarState and the live world position.
 */
import {
  PLANES,
  PLANE_IDS,
  PLANE_KINDS,
  KIND_LABELS,
  planesOfKind,
  UPGRADE_IDS,
  ITEMS,
  ITEM_IDS,
  ITEM_MAX,
  MAX_LEVEL,
  upgradeCost,
  canBuyPlane,
  canBuyUpgrade,
  canBuyItem,
  type HangarState,
  type PlaneId,
  type PlaneKind,
  type UpgradeId,
  type ItemId
} from '../game/hangar';
import { LANDING_SITES } from '../world/field';

export interface ShopContext {
  /** Live player position (world metres) for airport distances. */
  x: number;
  z: number;
  /** Id of the airfield the jet is currently parked at, if any. */
  airportId: string | null;
}

export interface ShopHooks {
  onBuyPlane(id: PlaneId): void;
  onSelectPlane(id: PlaneId): void;
  onBuyUpgrade(id: UpgradeId): void;
  onBuyItem(id: ItemId): void;
  onFlyTo(id: string): void;
  onDownloadSave(): void;
  /** Package the running build into one downloadable HTML file. */
  onDownloadGame?(): void;
  onScreenshot(): void;
  onRestore(file: File): void;
  onClose(): void;
  /** Optional live world context (distances / current airport). */
  context?: () => ShopContext;
}

type ShopTab = 'airframes' | 'upgrades' | 'stock' | 'inventory' | 'airports' | 'data';

const TABS: { id: ShopTab; label: string; icon: string }[] = [
  { id: 'airframes', label: 'AIRFRAMES', icon: '✈' },
  { id: 'upgrades', label: 'UPGRADES', icon: '⬆' },
  { id: 'stock', label: 'ARMORY', icon: '✦' },
  { id: 'inventory', label: 'INVENTORY', icon: '▤' },
  { id: 'airports', label: 'AIRPORTS', icon: '◎' },
  { id: 'data', label: 'GAME DATA', icon: '⤓' }
];

const UPGRADE_META: Record<UpgradeId, { name: string; desc: string }> = {
  engine: { name: 'Engine', desc: '+8% thrust per level' },
  handling: { name: 'Fly-by-wire', desc: '+9% control authority per level' },
  guns: { name: 'Cannon feed', desc: '+12% rate of fire · −12% heat per level' },
  burner: { name: 'Afterburner', desc: '+10% reheat thrust per level' }
};

export function money(n: number): string {
  const v = Math.max(0, Math.round(n));
  const s = String(v);
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 === 0) out += ',';
    out += s[i];
  }
  return `$${out}`;
}

export function distanceKm(dx: number, dz: number): string {
  const km = Math.hypot(dx, dz) / 1000;
  return km >= 100 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

interface ShopHost {
  /** Element that receives the delegated click handler. */
  root: HTMLElement | null;
  /** Element whose innerHTML is replaced with the tabs + panels. */
  body: HTMLElement | null;
  cash: HTMLElement | null;
  /** Overlay hosts close when the dimmed backdrop itself is clicked. */
  overlay: boolean;
}

export class Shop {
  private readonly root = document.getElementById('hangar');
  /**
   * Both places the same shop is drawn: the full-screen overlay opened with T
   * (#hangar) and the inline panel that sits in the start lobby beside PLAY
   * (#menu-shop), so airframes and inventory can be browsed before take-off.
   */
  private readonly hosts: ShopHost[] = [
    { root: document.getElementById('hangar'), body: document.getElementById('hangar-body'), cash: document.getElementById('hangar-cash'), overlay: true },
    { root: document.getElementById('menu-shop'), body: document.getElementById('menu-shop-body'), cash: document.getElementById('menu-shop-cash'), overlay: false }
  ];
  private openFlag = false;
  private tab: ShopTab = 'airframes';
  /** Which of the four 100-strong airframe families the airframes tab shows. */
  private family: PlaneKind = 'fighter';
  private lastState: HangarState | null = null;

  constructor(private readonly hooks: ShopHooks) {
    for (const host of this.hosts) {
      host.root?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement | null;
        const btn = target?.closest('button[data-act]') as HTMLButtonElement | null;
        if (!btn || btn.disabled) {
          // Clicking the dimmed backdrop closes the overlay hangar.
          if (host.overlay && target === host.root) this.hooks.onClose();
          return;
        }
        e.stopPropagation();
        const act = btn.dataset.act;
        const id = btn.dataset.id ?? '';
        if (act === 'tab') {
          const next = id as ShopTab;
          if (TABS.some((t) => t.id === next) && next !== this.tab) {
            this.tab = next;
            if (this.lastState) this.render(this.lastState);
          }
        } else if (act === 'family') {
          const next = id as PlaneKind;
          if (PLANE_KINDS.includes(next) && next !== this.family) {
            this.family = next;
            if (this.lastState) this.render(this.lastState);
          }
        } else if (act === 'buy') this.hooks.onBuyPlane(id as PlaneId);
        else if (act === 'select') this.hooks.onSelectPlane(id as PlaneId);
        else if (act === 'upg') this.hooks.onBuyUpgrade(id as UpgradeId);
        else if (act === 'item') this.hooks.onBuyItem(id as ItemId);
        else if (act === 'flyto') this.hooks.onFlyTo(id);
        else if (act === 'save') this.hooks.onDownloadSave();
        else if (act === 'game') this.hooks.onDownloadGame?.();
        else if (act === 'shot') this.hooks.onScreenshot();
        else if (act === 'restore') {
          const input = document.getElementById('hangar-file') as HTMLInputElement | null;
          if (input) {
            input.value = '';
            input.click();
          }
        } else if (act === 'close') this.hooks.onClose();
      });
    }
    const fileInput = document.getElementById('hangar-file') as HTMLInputElement | null;
    fileInput?.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (f) this.hooks.onRestore(f);
    });
  }

  get isOpen(): boolean {
    return this.openFlag;
  }

  open(state: HangarState): void {
    this.openFlag = true;
    if (this.root) {
      this.root.classList.add('on');
      this.root.setAttribute('aria-hidden', 'false');
    }
    this.render(state);
  }

  close(): void {
    this.openFlag = false;
    if (this.root) {
      this.root.classList.remove('on');
      this.root.setAttribute('aria-hidden', 'true');
    }
  }

  private planeAction(s: HangarState, id: PlaneId): string {
    const p = PLANES[id];
    if (s.selected === id) return `<span class="plane-status">IN THE AIR</span>`;
    if (s.owned[id]) return `<button class="btn primary" type="button" data-act="select" data-id="${id}">FLY THIS</button>`;
    if (canBuyPlane(s, id)) return `<button class="btn primary buy" type="button" data-act="buy" data-id="${id}">BUY · ${money(p.price)}</button>`;
    return `<button class="btn" type="button" disabled>NEED ${money(p.price - s.cash)} MORE</button>`;
  }

  /** Four family tabs (100 airframes each) shown above the airframe cards. */
  private familyBar(s: HangarState): string {
    return `<div class="family-bar" role="tablist" aria-label="Airframe family">${PLANE_KINDS.map((k) => {
      const ids = planesOfKind(k);
      const owned = ids.filter((id) => s.owned[id]).length;
      return `<button class="family-tab${k === this.family ? ' on' : ''}" type="button" role="tab" aria-selected="${k === this.family}" data-act="family" data-id="${k}"><b>${KIND_LABELS[k]}</b><small>${owned}/${ids.length}</small></button>`;
    }).join('')}</div>`;
  }

  private planeCard(s: HangarState, id: PlaneId): string {
    const p = PLANES[id];
    const owned = s.owned[id];
    const selected = s.selected === id;
    const tag = selected ? `<span class="plane-tag on">FLYING</span>` : owned ? `<span class="plane-tag">OWNED</span>` : `<span class="plane-tag price">${money(p.price)}</span>`;
    const stat = (label: string, pct: number): string =>
      `<div class="stat"><span>${label}</span><i><b style="width:${Math.max(4, Math.min(100, Math.round(pct)))}%"></b></i></div>`;
    const rotor = p.rotor > 0;
    return `
      <article class="plane-card${selected ? ' selected' : ''}${owned ? ' owned' : ''}${!owned && !canBuyPlane(s, id) ? ' cant' : ''}" data-plane="${id}">
        <div class="plane-emblem" data-kind="${p.kind}" aria-hidden="true"><i></i></div>
        <div class="plane-top"><span class="plane-role">${p.role}</span>${tag}</div>
        <h3>${p.name}</h3>
        <p class="plane-blurb">${p.blurb}</p>
        <div class="plane-stats">
          ${stat(rotor ? 'ROTOR' : 'THRUST', p.thrust * 100)}
          ${stat('AGILITY', p.agility * 100)}
          ${stat(rotor ? 'CANNON' : 'BOMBS', rotor ? 70 : (p.bombsMax / 20) * 100)}
        </div>
        <div class="plane-actions">${this.planeAction(s, id)}</div>
      </article>`;
  }

  private upgradeRow(s: HangarState, id: UpgradeId): string {
    const meta = UPGRADE_META[id];
    const lvl = s.upgrades[id];
    const maxed = lvl >= MAX_LEVEL;
    const cost = upgradeCost(lvl);
    const can = canBuyUpgrade(s, id);
    const pips = [0, 1, 2].map((i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('');
    const action = maxed
      ? `<span class="plane-status">MAX</span>`
      : `<button class="btn${can ? ' primary' : ''}" type="button" data-act="upg" data-id="${id}"${can ? '' : ' disabled'}>${money(cost)}</button>`;
    return `
      <div class="upg-row">
        <div class="upg-info"><b>${meta.name}</b><span>${meta.desc}</span></div>
        <div class="pips" aria-label="level ${lvl} of ${MAX_LEVEL}">${pips}</div>
        <div class="upg-action">${action}</div>
      </div>`;
  }

  private itemCard(s: HangarState, id: ItemId): string {
    const it = ITEMS[id];
    const have = s.items[id];
    const maxed = have >= ITEM_MAX;
    const can = canBuyItem(s, id);
    const pips = Array.from({ length: ITEM_MAX }, (_, i) => `<i class="${i < have ? 'on' : ''}"></i>`).join('');
    const action = maxed
      ? `<span class="plane-status">STOCKED</span>`
      : `<button class="btn${can ? ' primary' : ''}" type="button" data-act="item" data-id="${id}"${can ? '' : ' disabled'}>${money(it.price)}</button>`;
    return `
      <article class="item-card${have > 0 ? ' owned' : ''}" data-item="${id}">
        <div class="item-top"><b>${it.name}</b><span class="item-have">×${have}</span></div>
        <p class="item-blurb">${it.blurb}</p>
        <div class="item-foot">
          <div class="pips" aria-label="stock ${have} of ${ITEM_MAX}">${pips}</div>
          <span class="item-effect">${it.effect}</span>
        </div>
        <div class="plane-actions">${action}</div>
      </article>`;
  }

  private inventoryHtml(s: HangarState): string {
    const planes = PLANE_IDS.filter((id) => s.owned[id])
      .map((id) => `<span class="inv-chip${s.selected === id ? ' on' : ''}"><b>${PLANES[id].name}</b>${s.selected === id ? ' · flying' : ''}</span>`)
      .join('');
    // 396 locked airframes would flood the panel, so they are summarised per family.
    const locked = PLANE_KINDS.map((k) => {
      const n = planesOfKind(k).filter((id) => !s.owned[id]).length;
      return n > 0 ? `<span class="inv-chip locked"><b>${KIND_LABELS[k]}</b> · ${n} more in the airframes tab</span>` : '';
    }).join('');
    const upgrades = UPGRADE_IDS.map((id) => `<span class="inv-chip${s.upgrades[id] > 0 ? ' on' : ''}"><b>${UPGRADE_META[id].name}</b> Lv ${s.upgrades[id]}/${MAX_LEVEL}</span>`).join('');
    const items = ITEM_IDS.map((id) => `<span class="inv-chip${s.items[id] > 0 ? ' on' : ''}"><b>${ITEMS[id].name}</b> ×${s.items[id]}</span>`).join('');
    return `
      <div class="inv-group"><h4>Airframes</h4><div class="inv-chips">${planes}${locked}</div></div>
      <div class="inv-group"><h4>Upgrades</h4><div class="inv-chips">${upgrades}</div></div>
      <div class="inv-group"><h4>Consumables</h4><div class="inv-chips">${items}</div></div>`;
  }

  private airportRows(ctx: ShopContext | null): string {
    return LANDING_SITES.map((site) => {
      const here = ctx?.airportId === site.id;
      const dist = ctx ? distanceKm(site.x - ctx.x, site.z - ctx.z) : '—';
      const action = here
        ? `<span class="plane-status">YOU ARE HERE</span>`
        : `<button class="btn primary" type="button" data-act="flyto" data-id="${site.id}">FLY HERE</button>`;
      return `
        <div class="airport-row${here ? ' here' : ''}">
          <div class="airport-info"><b>${site.name}</b><span>Runway ${site.length} m · elev ${Math.round(site.elevation)} m</span></div>
          <span class="airport-dist">${dist}</span>
          <div class="upg-action">${action}</div>
        </div>`;
    }).join('');
  }

  private tabBar(s: HangarState): string {
    const owned = PLANE_IDS.filter((id) => s.owned[id]).length;
    const badge: Record<ShopTab, string> = {
      airframes: `${owned}/${PLANE_IDS.length}`,
      upgrades: `${UPGRADE_IDS.reduce((n, id) => n + s.upgrades[id], 0)}/${UPGRADE_IDS.length * MAX_LEVEL}`,
      stock: `${ITEM_IDS.reduce((n, id) => n + s.items[id], 0)}/${ITEM_IDS.length * ITEM_MAX}`,
      inventory: 'OWNED',
      airports: `${LANDING_SITES.length}`,
      data: 'SAVE · EXPORT'
    };
    return `<nav class="hangar-tabs" role="tablist">${TABS.map(
      (t) =>
        `<button class="htab${t.id === this.tab ? ' on' : ''}" type="button" role="tab" aria-selected="${t.id === this.tab}" data-act="tab" data-id="${t.id}"><i aria-hidden="true">${t.icon}</i><span>${t.label}</span><small>${badge[t.id]}</small></button>`
    ).join('')}</nav>`;
  }

  private panel(id: ShopTab, inner: string): string {
    return `<section class="hpanel${id === this.tab ? ' on' : ''}" data-panel="${id}" role="tabpanel">${inner}</section>`;
  }

  /** Re-render wallet + every section from the current state (overlay and lobby panel). */
  render(s: HangarState): void {
    this.lastState = s;
    let ctx: ShopContext | null = null;
    try {
      ctx = this.hooks.context ? this.hooks.context() : null;
    } catch {
      ctx = null;
    }
    const sel = PLANES[s.selected];
    const html = `
      ${this.tabBar(s)}
      <div class="hangar-current">
        <span class="cur-label">SELECTED</span>
        <b>${sel.name}</b>
        <span class="cur-role">${sel.role}</span>
        <span class="cur-cash">BANK ${money(s.cash)}</span>
      </div>
      ${this.panel(
        'airframes',
        `${this.familyBar(s)}
         <h3 class="hangar-sub">${KIND_LABELS[this.family]} <small>${planesOfKind(this.family).length} different airframes · every one looks and flies differently · swapping happens in place</small></h3>
         <div class="hangar-planes">${planesOfKind(this.family).map((id) => this.planeCard(s, id)).join('')}</div>`
      )}
      ${this.panel(
        'upgrades',
        `<h3 class="hangar-sub">Upgrades <small>fit to every airframe · 3 levels each</small></h3>
         <div class="upg-list">${UPGRADE_IDS.map((id) => this.upgradeRow(s, id)).join('')}</div>`
      )}
      ${this.panel(
        'stock',
        `<h3 class="hangar-sub">Consumables <small>one sortie each · max ${ITEM_MAX} stocked</small></h3>
         <div class="item-grid">${ITEM_IDS.map((id) => this.itemCard(s, id)).join('')}</div>`
      )}
      ${this.panel('inventory', `<h3 class="hangar-sub">Inventory <small>everything you own and what is still locked</small></h3><div class="inv-wrap">${this.inventoryHtml(s)}</div>`)}
      ${this.panel('airports', `<h3 class="hangar-sub">Airports <small>jump straight to any airfield</small></h3><div class="airport-list">${this.airportRows(ctx)}</div>`)}
      ${this.panel(
        'data',
        `<h3 class="hangar-sub">Save &amp; screenshots <small>progress file and PNG captures</small></h3>
         <div class="data-row">
           <button class="btn" type="button" data-act="save">DOWNLOAD SAVE</button>
           <button class="btn" type="button" data-act="shot">SCREENSHOT PNG</button>
           <button class="btn" type="button" data-act="restore">RESTORE SAVE</button>
         </div>
         <h3 class="hangar-sub">Download the game <small>one self-contained HTML file — double-click to play offline</small></h3>
         <div class="data-row game-row">
           <button class="btn primary buy" type="button" data-act="game">DOWNLOAD GAME</button>
           <span class="data-note">Bundles the engine, styles and this build into <b>machline-game.html</b>.</span>
         </div>`
      )}`;
    for (const host of this.hosts) {
      if (host.cash) host.cash.textContent = money(s.cash);
      if (host.body) host.body.innerHTML = html;
    }
  }
}
