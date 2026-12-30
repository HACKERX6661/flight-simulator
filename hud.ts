/**
 * Minimalist jet HUD.
 *
 *  DOM layer  : region chip, flight mode, Mach / AGL / G / speed / throttle,
 *               status flags, sonic-boom banner, start + fatal cards.
 *  Canvas layer: artificial horizon with pitch ladder and bank pointer,
 *               heading tape, circular Mach meter and a radar-altimeter tape.
 *
 * Everything is drawn in a calm, thin-line instrument style; zen mode fades
 * both layers out completely.
 */
import { clamp } from '../core/noise';
import type { RegionInfo } from '../world/field';
import type { EnemyMarker } from '../combat/battle';
import { money } from './shop';

/** Destination airport marker, already projected into HUD screen space. */
export interface WaypointMarker {
  /** Screen position in NDC (−1..1, y up) while the airport is in view. */
  nx: number;
  ny: number;
  onScreen: boolean;
  /** Screen-space direction from the centre to the airport (radians, y down). */
  angle: number;
  /** Distance in metres. */
  dist: number;
  /** Short code shown next to the dot (e.g. "ALT"). */
  label: string;
  name: string;
}

export interface HudState {
  zen: boolean;
  started: boolean;
  crashed: boolean;
  /** Landing roll-out in progress. */
  rolling?: boolean;
  /** Stopped on a runway, waiting for Space to take off again. */
  landed?: boolean;
  /** Crash cinematic active (letterbox + caption). */
  cinematic?: boolean;
  caption?: string;
  markers?: EnemyMarker[];
  /** Destination airport to point at (hidden when null). */
  waypoint?: WaypointMarker | null;
}

const MONO = '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';
const SANS = '"Inter", "Avenir Next", "Segoe UI", system-ui, sans-serif';

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Machline HUD: missing #${id}`);
  return node as T;
}

const CARDINALS: Record<number, string> = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };

function wrapDeg(d: number): number {
  let x = d % 360;
  if (x < 0) x += 360;
  return x;
}

function headingLabel(deg: number): string {
  const d = wrapDeg(deg);
  if (CARDINALS[d] !== undefined) return CARDINALS[d];
  return String(Math.round(d / 10)).padStart(2, '0');
}

export class Hud {
  private readonly hud = el('hud');
  private readonly canvas = el<HTMLCanvasElement>('hud-canvas');
  private readonly ctx: CanvasRenderingContext2D;
  private readonly region = el('h-region');
  private readonly regionSub = el('h-region-sub');
  private readonly chipRegion = el('chip-region');
  private readonly mode = el('h-mode');
  private readonly mach = el('h-mach');
  private readonly alt = el('h-alt');
  private readonly g = el('h-g');
  private readonly speed = el('h-speed');
  private readonly thr = el('h-thr');
  private readonly ab = el('h-ab');
  private readonly fAb = el('f-ab');
  private readonly fVapor = el('f-vapor');
  private readonly fBrake = el('f-brake');
  private readonly timeEl = el('h-time');
  private readonly gun = el('h-gun');
  private readonly gunBar = this.gun.parentElement as HTMLElement;
  private readonly bombsEl = el('h-bombs');
  private readonly killsEl = el('h-kills');
  private readonly letterbox = el('letterbox');
  private readonly caption = el('cine-caption');
  private markers: EnemyMarker[] = [];
  private readonly fStall = el('f-stall');
  private readonly fBoom = el('f-boom');
  private readonly fGear = el('f-gear');
  private readonly fSpace = el('f-space');
  private readonly boomText = el('boom-text');
  private readonly zenHint = el('zen-hint');
  private readonly flash = el('flash');
  private readonly speedlines = el('speedlines');
  private readonly cashEl = el('h-cash');
  private readonly planeEl = el('h-plane');
  private readonly toastEl = el('toast');
  private waypoint: WaypointMarker | null = null;
  private now = 0;
  private toastTimer = 0;
  private readonly cache: Record<string, string> = {};
  private boomUntil = -1;
  private w = 1;
  private h = 1;
  private zen = false;

  constructor() {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Machline HUD: 2D canvas context unavailable');
    this.ctx = ctx;
  }

  resize(w: number, h: number, dpr: number): void {
    this.w = Math.max(1, w);
    this.h = Math.max(1, h);
    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private setText(node: HTMLElement, key: string, html: string): void {
    if (this.cache[key] === html) return;
    this.cache[key] = html;
    node.innerHTML = html;
  }

  private setFlag(node: HTMLElement, on: boolean): void {
    if (node.classList.contains('on') !== on) node.classList.toggle('on', on);
  }

  setZen(on: boolean): void {
    this.zen = on;
    this.hud.classList.toggle('zen', on);
    this.canvas.style.opacity = on ? '0' : '1';
    if (this.zenHint.dataset.on !== String(on)) {
      this.zenHint.dataset.on = String(on);
      this.zenHint.classList.toggle('show', on);
    }
    if (on) this.cache['zenOnAt'] = String(performance.now());
  }

  get isZen(): boolean {
    return this.zen;
  }

  /** Hide the sonic-boom banner immediately (used on respawn). */
  clearBoom(): void {
    this.boomUntil = -1;
    this.boomText.classList.remove('show');
  }

  /** Banner + flash for the sonic boom transient. */
  boom(): void {
    this.boomUntil = performance.now() + 1500;
    this.boomText.classList.add('show');
    this.flash.classList.add('on');
    // Force a style flush so the fade-out transition always restarts.
    void this.flash.offsetWidth;
    requestAnimationFrame(() => this.flash.classList.remove('on'));
  }

  /** Short centred message ("PATROL JET DOWN · +$4,000", "NEW AIRPORT · +$12,000"). */
  toast(text: string, ms = 3200): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastTimer = 0;
      this.toastEl.classList.remove('show');
    }, ms);
  }

  /** Per-frame update. `region` may be null on frames where it wasn't recomputed. */
  update(
    dt: number,
    t: {
      speed: number;
      mach: number;
      agl: number;
      /** Altitude above sea level (m) — drives the SPACE flag past ~80 km. */
      msl?: number;
      gForce: number;
      throttle: number;
      afterburner: number;
      airbrake: number;
      /** Landing gear locked down. */
      gearDown: boolean;
      stalled: boolean;
      shockBurst: number;
      sinceBoom: number;
      crashed: boolean;
      gapRoll: boolean;
      roll: number;
      pitch: number;
      yaw: number;
      vaporOpacity: number;
      firing: boolean;
      gunHeat: number;
      gunHot: boolean;
      kills: number;
      bombs: number;
      clock: string;
      cash: number;
      plane: string;
      armed: boolean;
    },
    st: HudState,
    region: RegionInfo | null
  ): void {
    void dt;
    this.now = performance.now();
    this.setText(this.cashEl, 'cash', money(t.cash));
    this.setText(this.planeEl, 'plane', t.plane);
    const armedKey = String(t.armed);
    if (this.cache['armed'] !== armedKey) {
      this.cache['armed'] = armedKey;
      this.gunBar.classList.toggle('off', !t.armed);
    }
    // ——— DOM readouts ———
    this.setText(this.mach, 'mach', t.mach.toFixed(2));
    this.setText(this.alt, 'alt', `${Math.max(0, Math.round(t.agl))}<small>m</small>`);
    this.setText(this.g, 'g', `${clamp(t.gForce, -9.9, 15).toFixed(1)}<small>g</small>`);
    this.setText(this.speed, 'speed', `${Math.round(t.speed * 3.6)}<small>km/h</small>`);
    const thrPct = Math.round(clamp(t.throttle, 0, 1) * 100);
    const abPct = Math.round(clamp(t.afterburner, 0, 1) * 100);
    if (this.cache['thr'] !== String(thrPct)) {
      this.cache['thr'] = String(thrPct);
      this.thr.style.width = `${thrPct}%`;
    }
    if (this.cache['ab'] !== String(abPct)) {
      this.cache['ab'] = String(abPct);
      this.ab.style.width = `${abPct}%`;
    }

    let modeText: string;
    if (t.crashed) modeText = 'RECOVERING';
    else if (!st.started) modeText = 'AUTO-CRUISE';
    else if (st.landed) modeText = 'LANDED · SPACE / W';
    else if (st.rolling) modeText = 'LANDING ROLL';
    else if (t.stalled) modeText = 'STALL';
    else if (t.gapRoll) modeText = 'GAP ROLL';
    else modeText = 'MANUAL';
    this.setText(this.mode, 'mode', modeText);
    this.setText(this.timeEl, 'clock', t.clock);

    // ——— Weapons readouts ———
    const heatPct = Math.round(clamp(t.gunHeat, 0, 1) * 100);
    if (this.cache['gunW'] !== String(heatPct)) {
      this.cache['gunW'] = String(heatPct);
      this.gun.style.width = `${heatPct}%`;
    }
    if (this.cache['gunHot'] !== String(t.gunHot)) {
      this.cache['gunHot'] = String(t.gunHot);
      this.gunBar.classList.toggle('hot', t.gunHot);
    }
    this.setText(this.bombsEl, 'bombs', String(Math.max(0, t.bombs)));
    if (this.cache['bombsZero'] !== String(t.bombs <= 0)) {
      this.cache['bombsZero'] = String(t.bombs <= 0);
      this.bombsEl.classList.toggle('zero', t.bombs <= 0);
    }
    this.setText(this.killsEl, 'kills', String(t.kills));

    // ——— Crash cinematic overlay ———
    const cine = !!st.cinematic;
    if (this.cache['cine'] !== String(cine)) {
      this.cache['cine'] = String(cine);
      this.letterbox.classList.toggle('on', cine);
    }
    if (st.caption) this.setText(this.caption, 'caption', st.caption);
    this.markers = st.markers ?? [];
    this.waypoint = st.waypoint ?? null;

    if (region) {
      this.setText(this.region, 'region', region.name);
      const sub = region.blend ? `${region.tagline} · ${region.blend}` : region.tagline;
      this.setText(this.regionSub, 'regionSub', sub);
      if (this.cache['regionColor'] !== region.color) {
        this.cache['regionColor'] = region.color;
        this.chipRegion.style.borderColor = `${region.color}66`;
        this.chipRegion.style.boxShadow = `0 0 24px ${region.color}22`;
        this.region.style.color = region.color;
      }
    }

    this.setFlag(this.fAb, t.afterburner > 0.25);
    // Label the condensation cone: while reheat is building it below Mach 1 it
    // reads as a shock collar, then as the Mach vapor cone.
    const vaporOn = t.vaporOpacity > 0.07;
    const collar = vaporOn && t.afterburner > 0.25 && t.mach < 1.0;
    this.setText(this.fVapor, 'vapor', collar ? 'SHOCK COLLAR' : 'VAPOR CONE');
    this.setFlag(this.fVapor, vaporOn);
    this.setFlag(this.fBrake, t.airbrake > 0.3);
    // Remind the pilot to lower the wheels while airborne (K toggles the gear).
    this.setFlag(this.fGear, st.started && !t.gearDown && !st.landed && !st.rolling && !t.crashed);
    this.setFlag(this.fStall, t.stalled);
    this.setFlag(this.fBoom, t.shockBurst > 0.55);
    this.setFlag(this.fSpace, (t.msl ?? 0) > 78000);

    if (this.boomUntil > 0 && performance.now() > this.boomUntil) {
      this.boomUntil = -1;
      this.boomText.classList.remove('show');
    }

    // Speed streaks creep in near Mach 1 and stay through supersonic flight.
    const lines = clamp((t.speed - 250) / 150, 0, 1) * 0.34 + t.shockBurst * 0.2;
    const linesStr = lines.toFixed(2);
    if (this.cache['lines'] !== linesStr) {
      this.cache['lines'] = linesStr;
      this.speedlines.style.opacity = linesStr;
    }

    // ——— Canvas instruments ———
    if (!this.zen) this.draw(t);
  }

  private draw(t: {
    speed: number;
    mach: number;
    agl: number;
    roll: number;
    pitch: number;
    yaw: number;
    stalled: boolean;
    gForce: number;
    shockBurst: number;
    firing: boolean;
  }): void {
    const ctx = this.ctx;
    const W = this.w;
    const H = this.h;
    ctx.clearRect(0, 0, W, H);
    if (W < 320 || H < 260) return;

    // ——— Enemy target boxes (drawn first so the reticle stays on top) ———
    if (this.markers.length > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 4;
      for (const m of this.markers) {
        if (!m.onScreen) continue;
        const x = (m.nx * 0.5 + 0.5) * W;
        const y = (-m.ny * 0.5 + 0.5) * H;
        const sz = clamp(1400 / Math.max(200, m.dist), 9, 26);
        ctx.strokeStyle = '#ff6a58';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x - sz * 1.5, y);
        ctx.lineTo(x - sz, y);
        ctx.lineTo(x - sz, y - sz * 0.6);
        ctx.moveTo(x + sz * 1.5, y);
        ctx.lineTo(x + sz, y);
        ctx.lineTo(x + sz, y - sz * 0.6);
        ctx.moveTo(x - sz, y + sz * 0.3);
        ctx.lineTo(x - sz, y + sz * 0.6);
        ctx.lineTo(x - sz * 0.6, y + sz * 0.6);
        ctx.moveTo(x + sz, y + sz * 0.3);
        ctx.lineTo(x + sz, y + sz * 0.6);
        ctx.lineTo(x + sz * 0.6, y + sz * 0.6);
        ctx.stroke();
        // Health pip bar under the box.
        const bw = sz * 2.4;
        ctx.fillStyle = 'rgba(10, 14, 22, 0.65)';
        ctx.fillRect(x - bw / 2, y + sz * 0.6 + 5, bw, 3);
        ctx.fillStyle = m.hp > 0.35 ? '#ff8a6a' : '#ff3b4a';
        ctx.fillRect(x - bw / 2, y + sz * 0.6 + 5, bw * m.hp, 3);
        ctx.fillStyle = 'rgba(255, 190, 170, 0.9)';
        ctx.font = `600 ${9.5 * clamp(Math.min(W, H) / 820, 0.68, 1.12)}px ${MONO}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${(m.dist / 1000).toFixed(2)} km`, x, y - sz * 0.72);
      }
      ctx.restore();
    }

    const ui = clamp(Math.min(W, H) / 820, 0.68, 1.12);
    const cx = W * 0.5;
    const cy = H * 0.44;
    const INK = 'rgba(234,245,255,0.9)';
    const DIM = 'rgba(165,195,225,0.55)';
    const ACCENT = '#5fe1ff';
    const WARN = '#ffb04a';
    const BAD = '#ff5d6c';

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(0, 6, 14, 0.75)';
    ctx.shadowBlur = 5;

    const roll = t.roll;
    const pitchDeg = (t.pitch * 180) / Math.PI;
    const hdg = wrapDeg((t.yaw * 180) / Math.PI);
    const ppd = clamp(H / 54, 6.5, 15);

    // ————————————————— Artificial horizon + pitch ladder —————————————————
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - W * 0.32, cy - H * 0.29, W * 0.64, H * 0.53);
    ctx.clip();
    ctx.translate(cx, cy);
    // `roll` from quatToRPY is positive for a right bank (right wing down).
    // Banking right swings the horizon anticlockwise on screen in canvas terms,
    // so rotate by −roll. (Verified by scripts/logic-check.mjs.)
    ctx.rotate(-roll);

    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.font = `600 ${11 * ui}px ${MONO}`;
    ctx.textBaseline = 'middle';

    const halfLen = 136 * ui;
    const innerGap = 30 * ui;
    const startA = Math.floor(pitchDeg / 10) * 10 - 30;
    for (let a = startA; a <= startA + 60; a += 10) {
      const y = (pitchDeg - a) * ppd;
      if (a > 90 || a < -90) continue;
      ctx.save();
      if (a === 0) {
        // Horizon: long solid line broken at the centre, with a faint second
        // stroke so it stands out against both bright snow and dark basalt.
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = 'rgba(234,245,255,0.95)';
        ctx.beginPath();
        ctx.moveTo(-halfLen * 1.55, 0);
        ctx.lineTo(-innerGap * 1.7, 0);
        ctx.moveTo(innerGap * 1.7, 0);
        ctx.lineTo(halfLen * 1.55, 0);
        ctx.stroke();
      } else {
        const w = a > 0 ? 1.5 : 1.4;
        ctx.lineWidth = w;
        ctx.strokeStyle = a > 0 ? 'rgba(234,245,255,0.86)' : 'rgba(210,228,246,0.7)';
        ctx.setLineDash(a > 0 ? [] : [6 * ui, 5 * ui]);
        ctx.beginPath();
        ctx.moveTo(-halfLen, y);
        ctx.lineTo(-innerGap, y);
        ctx.moveTo(innerGap, y);
        ctx.lineTo(halfLen, y);
        // Short end caps pointing toward the horizon.
        const tick = a > 0 ? 5 * ui : -5 * ui;
        ctx.moveTo(-halfLen, y);
        ctx.lineTo(-halfLen, y + tick);
        ctx.moveTo(halfLen, y);
        ctx.lineTo(halfLen, y + tick);
        ctx.stroke();
        ctx.setLineDash([]);
        const label = a > 0 ? `+${a}` : `${a}`;
        ctx.textAlign = 'right';
        ctx.fillText(label, -halfLen - 10 * ui, y);
        ctx.textAlign = 'left';
        ctx.fillText(label, halfLen + 10 * ui, y);
      }
      ctx.restore();
    }

    // Bank scale arc (rotates with the horizon); the caret is drawn unrotated.
    const R = Math.min(H * 0.225, W * 0.19);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, R, -Math.PI / 2 - 0.82, -Math.PI / 2 + 0.82);
    ctx.stroke();
    for (const b of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) {
      const ang = -Math.PI / 2 + (b * Math.PI) / 180;
      const len = b % 30 === 0 ? 9 * ui : 5.5 * ui;
      ctx.strokeStyle = b === 0 ? INK : DIM;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * (R - len), Math.sin(ang) * (R - len));
      ctx.lineTo(Math.cos(ang) * R, Math.sin(ang) * R);
      ctx.stroke();
    }
    ctx.restore();

    // Fixed bank caret.
    const ccy = cy - R;
    ctx.fillStyle = Math.abs(roll) > 0.45 ? WARN : ACCENT;
    ctx.beginPath();
    ctx.moveTo(cx, ccy + 3);
    ctx.lineTo(cx - 6 * ui, ccy - 7 * ui);
    ctx.lineTo(cx + 6 * ui, ccy - 7 * ui);
    ctx.closePath();
    ctx.fill();

    // Fixed aircraft reticle: wings + nose dot.
    ctx.strokeStyle = t.stalled ? BAD : t.firing ? '#ffd27a' : ACCENT;
    ctx.fillStyle = t.stalled ? BAD : t.firing ? '#ffd27a' : ACCENT;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(cx - 40 * ui, cy);
    ctx.lineTo(cx - 16 * ui, cy);
    ctx.lineTo(cx - 9 * ui, cy + 7 * ui);
    ctx.moveTo(cx + 40 * ui, cy);
    ctx.lineTo(cx + 16 * ui, cy);
    ctx.lineTo(cx + 9 * ui, cy + 7 * ui);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 2.1 * ui, 0, Math.PI * 2);
    ctx.fill();

    // ————————————————— Heading tape (top centre) —————————————————
    {
      const ty = 78 * ui;
      const halfW = 150 * ui;
      const pxPerDeg = 2.7 * ui;
      const range = halfW / pxPerDeg;
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - halfW - 8, ty - 26 * ui, halfW * 2 + 16, 58 * ui);
      ctx.clip();
      ctx.lineWidth = 1.4;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const first = Math.ceil((hdg - range) / 5) * 5;
      for (let d = first; d <= hdg + range; d += 5) {
        const x = cx + (d - hdg) * pxPerDeg;
        const dd = wrapDeg(d);
        const major = Math.round(dd) % 15 === 0;
        ctx.strokeStyle = major ? INK : DIM;
        ctx.beginPath();
        ctx.moveTo(x, ty);
        ctx.lineTo(x, ty - (major ? 9 : 5) * ui);
        ctx.stroke();
        if (Math.round(dd) % 15 === 0) {
          ctx.fillStyle = Math.round(dd) % 30 === 0 ? INK : DIM;
          ctx.font = `${Math.round(dd) % 30 === 0 ? 650 : 500} ${10.5 * ui}px ${SANS}`;
          ctx.fillText(headingLabel(dd), x, ty - 19 * ui);
        }
      }
      ctx.restore();

      // Tape frame + centre caret.
      ctx.strokeStyle = DIM;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - halfW, ty + 3);
      ctx.lineTo(cx + halfW, ty + 3);
      ctx.stroke();
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      ctx.moveTo(cx, ty + 1);
      ctx.lineTo(cx - 5.5 * ui, ty - 8 * ui);
      ctx.lineTo(cx + 5.5 * ui, ty - 8 * ui);
      ctx.closePath();
      ctx.fill();

      // Digital heading readout.
      ctx.fillStyle = INK;
      ctx.font = `650 ${13.5 * ui}px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.fillText(`${String(Math.round(hdg) % 360).padStart(3, '0')}°`, cx, ty + 17 * ui);
    }

    // ————————————————— Mach meter (right) —————————————————
    {
      const mx = W - 92 * ui;
      const my = cy;
      const r = 52 * ui;
      const MAXM = 2.2;
      const a0 = (140 * Math.PI) / 180;
      const sweep = (262 * Math.PI) / 180;
      const ang = (m: number): number => a0 + clamp(m / MAXM, 0, 1.04) * sweep;

      // Dial plate.
      ctx.fillStyle = 'rgba(7, 11, 19, 0.5)';
      ctx.strokeStyle = 'rgba(140, 185, 255, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(mx, my, r + 15 * ui, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Track.
      ctx.strokeStyle = 'rgba(165,195,225,0.28)';
      ctx.lineWidth = 4 * ui;
      ctx.beginPath();
      ctx.arc(mx, my, r, a0, a0 + sweep);
      ctx.stroke();

      // Supersonic sector.
      ctx.strokeStyle = 'rgba(255, 176, 74, 0.55)';
      ctx.beginPath();
      ctx.arc(mx, my, r, ang(1), a0 + sweep);
      ctx.stroke();

      // Filled arc up to current Mach.
      const cur = clamp(t.mach / MAXM, 0, 1);
      ctx.strokeStyle = t.mach >= 1 ? WARN : ACCENT;
      ctx.lineWidth = 4.2 * ui;
      ctx.beginPath();
      ctx.arc(mx, my, r, a0, a0 + cur * sweep);
      ctx.stroke();

      // Ticks + labels.
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let m = 0; m <= MAXM + 0.001; m += 0.2) {
        const a = ang(m);
        const major = Math.abs(m - Math.round(m)) < 0.01 && Math.abs(m * 10 - Math.round(m * 10)) < 0.01 && Math.round(m * 10) % 5 === 0;
        const len = major ? 7 * ui : 3.5 * ui;
        ctx.strokeStyle = Math.abs(m - 1) < 0.01 ? WARN : major ? INK : DIM;
        ctx.lineWidth = Math.abs(m - 1) < 0.01 ? 2.2 : 1.3;
        ctx.beginPath();
        ctx.moveTo(mx + Math.cos(a) * r, my + Math.sin(a) * r);
        ctx.lineTo(mx + Math.cos(a) * (r + len), my + Math.sin(a) * (r + len));
        ctx.stroke();
        if (major) {
          ctx.fillStyle = Math.abs(m - 1) < 0.01 ? WARN : DIM;
          ctx.font = `600 ${9.5 * ui}px ${SANS}`;
          ctx.fillText(m.toFixed(1), mx + Math.cos(a) * (r + 16 * ui), my + Math.sin(a) * (r + 16 * ui));
        }
      }

      // Needle.
      const na = ang(t.mach);
      ctx.strokeStyle = t.mach >= 1 ? WARN : ACCENT;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(mx + Math.cos(na) * (r - 12 * ui), my + Math.sin(na) * (r - 12 * ui));
      ctx.lineTo(mx + Math.cos(na) * (r + 5 * ui), my + Math.sin(na) * (r + 5 * ui));
      ctx.stroke();
      ctx.fillStyle = t.mach >= 1 ? WARN : ACCENT;
      ctx.beginPath();
      ctx.arc(mx, my, 3.4 * ui, 0, Math.PI * 2);
      ctx.fill();

      // Readouts.
      ctx.fillStyle = INK;
      ctx.font = `700 ${19 * ui}px ${MONO}`;
      ctx.fillText(t.mach.toFixed(2), mx, my + 20 * ui);
      ctx.fillStyle = DIM;
      ctx.font = `700 ${8.5 * ui}px ${SANS}`;
      ctx.fillText('M A C H', mx, my + 36 * ui);
    }

    // ————————————————— Radar altimeter tape (left) —————————————————
    {
      const ax = 92 * ui;
      const ay = cy;
      const halfH = 92 * ui;
      const pxPerM = 0.2 * ui;
      const range = halfH / pxPerM;
      const agl = Math.max(0, t.agl);

      // Ghost range ticks.
      ctx.save();
      ctx.beginPath();
      ctx.rect(ax - 62 * ui, ay - halfH - 4, 104 * ui, halfH * 2 + 8);
      ctx.clip();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const step = range > 600 ? 100 : 50;
      const first = Math.ceil((agl - range) / step) * step;
      for (let m = first; m <= agl + range; m += step) {
        if (m < 0) continue;
        const y = ay + (agl - m) * pxPerM;
        const major = m % (step * 2) === 0;
        ctx.strokeStyle = major ? INK : DIM;
        ctx.lineWidth = major ? 1.5 : 1.1;
        ctx.beginPath();
        ctx.moveTo(ax, y);
        ctx.lineTo(ax - (major ? 12 : 7) * ui, y);
        ctx.stroke();
        if (major) {
          ctx.fillStyle = DIM;
          ctx.font = `600 ${9.5 * ui}px ${MONO}`;
          ctx.fillText(String(m), ax - 16 * ui, y);
        }
      }
      ctx.restore();

      ctx.strokeStyle = 'rgba(165,195,225,0.4)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ax, ay - halfH);
      ctx.lineTo(ax, ay + halfH);
      ctx.stroke();

      // Fixed readout box.
      const danger = agl < 90;
      ctx.fillStyle = 'rgba(7, 11, 19, 0.72)';
      ctx.strokeStyle = danger ? BAD : ACCENT;
      ctx.lineWidth = 1.5;
      const bx = ax + 8 * ui;
      const bw = 74 * ui;
      const bh = 27 * ui;
      ctx.beginPath();
      // roundRect is absent in a few older WebGL-2 browsers; fall back to a plain box.
      if (typeof ctx.roundRect === 'function') ctx.roundRect(bx, ay - bh / 2, bw, bh, 6 * ui);
      else ctx.rect(bx, ay - bh / 2, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = danger ? BAD : INK;
      ctx.font = `700 ${14 * ui}px ${MONO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(agl)}`, bx + bw / 2, ay + 0.5 * ui);
      ctx.fillStyle = DIM;
      ctx.font = `700 ${8.5 * ui}px ${SANS}`;
      ctx.fillText('A G L', ax + 10 * ui, ay - halfH - 10 * ui);
    }

    // ————————————————— Destination airport waypoint —————————————————
    this.drawWaypoint(ctx, W, H, ui);
  }

  /**
   * Destination marker. In view: a pulsing cyan diamond with a ring, the
   * airport code and distance. Out of view: a chevron pinned to an ellipse
   * near the screen edge pointing the way you need to turn.
   */
  private drawWaypoint(ctx: CanvasRenderingContext2D, W: number, H: number, ui: number): void {
    const wp = this.waypoint;
    if (!wp) return;
    const GO = '#5fe1ff';
    const t = this.now * 0.001;
    const cx = W * 0.5;
    const cy = H * 0.47;
    const pulse = (t * 0.9) % 1;
    const distTxt = wp.dist >= 10000 ? `${(wp.dist / 1000).toFixed(0)} km` : `${(wp.dist / 1000).toFixed(1)} km`;
    const font = (px: number, w = 700): string => `${w} ${px * ui}px ${MONO}`;
    const labelFont = (px: number): string => `750 ${px * ui}px ${SANS}`;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 8, 18, 0.85)';
    ctx.shadowBlur = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (wp.onScreen) {
      const mx = 64 * ui;
      const my = 96 * ui;
      const x = clamp((wp.nx * 0.5 + 0.5) * W, mx, W - mx);
      const y = clamp((-wp.ny * 0.5 + 0.5) * H, my, H - my - 44 * ui);

      // Expanding pulse ring.
      const r0 = 12 * ui + pulse * 20 * ui;
      ctx.strokeStyle = `rgba(95, 225, 255, ${(1 - pulse) * 0.7})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(x, y, r0, 0, Math.PI * 2);
      ctx.stroke();

      // Static ring + diamond dot.
      ctx.strokeStyle = 'rgba(95, 225, 255, 0.85)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y, 9 * ui, 0, Math.PI * 2);
      ctx.stroke();
      const d = 5.2 * ui;
      ctx.fillStyle = GO;
      ctx.beginPath();
      ctx.moveTo(x, y - d);
      ctx.lineTo(x + d, y);
      ctx.lineTo(x, y + d);
      ctx.lineTo(x - d, y);
      ctx.closePath();
      ctx.fill();

      // Label under the marker: CODE · distance (kept inside the screen).
      ctx.textBaseline = 'top';
      const ly = y + 22 * ui;
      const isDown = (wp.ny * 0.5 + 0.5) * H > H - my - 44 * ui - 2;
      const ty = isDown ? y - 22 * ui : ly;
      ctx.textBaseline = isDown ? 'bottom' : 'top';
      ctx.font = labelFont(10.5);
      ctx.fillStyle = 'rgba(224, 246, 255, 0.95)';
      const code = `${wp.label} · ${wp.name.toUpperCase()}`;
      const codeW = ctx.measureText(code).width;
      ctx.font = font(12, 700);
      const distW = ctx.measureText(distTxt).width;
      const total = codeW + distW + 8 * ui;
      const tx = clamp(x - total / 2, 8, W - total - 8);
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(224, 246, 255, 0.95)';
      ctx.font = labelFont(10.5);
      ctx.fillText(code, tx, ty);
      ctx.fillStyle = GO;
      ctx.font = font(12, 700);
      ctx.fillText(distTxt, tx + codeW + 8 * ui, ty);
    } else {
      // Off-screen: chevron on an ellipse around the HUD centre.
      const rx = W * 0.5 - 74 * ui;
      const ry = H * 0.5 - 118 * ui;
      const ca = Math.cos(wp.angle);
      const sa = Math.sin(wp.angle);
      const x = cx + ca * rx;
      const y = cy + sa * ry;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(wp.angle);
      // Glow halo so the arrow reads over bright cloud and dark night alike.
      ctx.fillStyle = 'rgba(6, 14, 24, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 0, 19 * ui, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(95, 225, 255, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 19 * ui, 0, Math.PI * 2);
      ctx.stroke();
      // Chevron pointing along +X (the rotate turns it toward the airport).
      ctx.fillStyle = GO;
      ctx.beginPath();
      ctx.moveTo(11 * ui, 0);
      ctx.lineTo(-3 * ui, -8.5 * ui);
      ctx.lineTo(0.5 * ui, 0);
      ctx.lineTo(-3 * ui, 8.5 * ui);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Distance tag just inside the ellipse, opposite the arrow side.
      const text = distTxt;
      ctx.font = font(12, 700);
      ctx.textAlign = 'center';
      ctx.textBaseline = ca >= 0 ? 'middle' : 'middle';
      const lx = clamp(x - ca * 42 * ui, 34, W - 34);
      const ly = clamp(y - sa * 24 * ui, 30, H - 30);
      ctx.fillStyle = 'rgba(6, 14, 24, 0.6)';
      const tw = ctx.measureText(text).width + 14 * ui;
      ctx.beginPath();
      ctx.rect(lx - tw / 2, ly - 9 * ui, tw, 18 * ui);
      ctx.fill();
      ctx.fillStyle = GO;
      ctx.fillText(text, lx, ly + 0.5 * ui);
    }
    ctx.restore();
  }
}
