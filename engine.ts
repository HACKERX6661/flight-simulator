/**
 * WebAudio engine soundscape for Machline — fully synthesised, no assets.
 *
 * Layers:
 *   • turbine whine   two detuned saw/triangle oscillators through a low-pass
 *   • core rumble     low-passed, lightly saturated noise tied to throttle/AB
 *   • airflow rush    band-passed noise whose centre frequency and level follow speed
 *   • sonic boom      noise crack + sub-bass sweep transient crossfaded at Mach 1
 *   • stall buffet    low thrum gated by the stall flag
 *
 * Browsers only allow audio after a user gesture, so `start()` is called from
 * the TAKE OFF click; everything else is safe to call before that (no-ops).
 */

export interface AudioTelemetry {
  speed: number;
  afterburner: number;
  throttle: number;
  vaporOpacity: number;
  stalled: boolean;
  agl: number;
}

const MASTER_LEVEL = 0.55;

function makeNoiseBuffer(ctx: AudioContext, seconds: number, seed: number): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let s = seed >>> 0;
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < len; i++) {
    // xorshift → white, then a cheap pink-ish filter cascade.
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    const white = ((s >>> 0) / 4294967296) * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.22;
  }
  return buf;
}

export class EngineAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private oscA!: OscillatorNode;
  private oscB!: OscillatorNode;
  private turbineFilter!: BiquadFilterNode;
  private turbineGain!: GainNode;
  private coreGain!: GainNode;
  private coreFilter!: BiquadFilterNode;
  private windFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private stallGain!: GainNode;
  private boomNoiseGain: GainNode | null = null;
  private enabled = true;
  private started = false;

  get isStarted(): boolean {
    return this.started;
  }
  get isEnabled(): boolean {
    return this.enabled;
  }

  /** Create/resume the audio graph. Must be called from a user gesture. */
  start(): void {
    if (this.started) {
      void this.ctx?.resume();
      return;
    }
    type WinAudio = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };
    const AC = window.AudioContext ?? (window as WinAudio).webkitAudioContext;
    if (!AC) return;
    let ctx: AudioContext;
    try {
      ctx = new AC();
    } catch {
      return;
    }
    this.ctx = ctx;
    this.started = true;

    this.master = ctx.createGain();
    this.master.gain.value = this.enabled ? MASTER_LEVEL : 0;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 5;
    comp.attack.value = 0.008;
    comp.release.value = 0.22;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    // ——— Turbine whine ———
    this.oscA = ctx.createOscillator();
    this.oscA.type = 'sawtooth';
    this.oscA.frequency.value = 180;
    this.oscB = ctx.createOscillator();
    this.oscB.type = 'triangle';
    this.oscB.frequency.value = 273;
    this.turbineFilter = ctx.createBiquadFilter();
    this.turbineFilter.type = 'lowpass';
    this.turbineFilter.frequency.value = 900;
    this.turbineFilter.Q.value = 2.2;
    this.turbineGain = ctx.createGain();
    this.turbineGain.gain.value = 0.0;
    const mixA = ctx.createGain();
    mixA.gain.value = 0.42;
    const mixB = ctx.createGain();
    mixB.gain.value = 0.3;
    this.oscA.connect(mixA).connect(this.turbineFilter);
    this.oscB.connect(mixB).connect(this.turbineFilter);
    this.turbineFilter.connect(this.turbineGain).connect(this.master);
    this.oscA.start();
    this.oscB.start();

    // ——— Core rumble (noise → low-pass) ———
    const coreSrc = ctx.createBufferSource();
    coreSrc.buffer = makeNoiseBuffer(ctx, 3.2, 0x51f15e);
    coreSrc.loop = true;
    this.coreFilter = ctx.createBiquadFilter();
    this.coreFilter.type = 'lowpass';
    this.coreFilter.frequency.value = 180;
    this.coreFilter.Q.value = 0.8;
    this.coreGain = ctx.createGain();
    this.coreGain.gain.value = 0;
    coreSrc.connect(this.coreFilter).connect(this.coreGain).connect(this.master);
    coreSrc.start();

    // ——— Airflow rush (noise → band-pass) ———
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = makeNoiseBuffer(ctx, 3.7, 0x0a1f10);
    windSrc.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 520;
    this.windFilter.Q.value = 0.55;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master);
    windSrc.start();

    // ——— Stall buffet thrum ———
    const stallSrc = ctx.createBufferSource();
    stallSrc.buffer = makeNoiseBuffer(ctx, 2.3, 0x57a11);
    stallSrc.loop = true;
    const stallFilter = ctx.createBiquadFilter();
    stallFilter.type = 'bandpass';
    stallFilter.frequency.value = 95;
    stallFilter.Q.value = 1.4;
    this.stallGain = ctx.createGain();
    this.stallGain.gain.value = 0;
    stallSrc.connect(stallFilter).connect(this.stallGain).connect(this.master);
    stallSrc.start();

    void ctx.resume();
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(on ? MASTER_LEVEL : 0, t, 0.05);
    }
  }

  toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  private glide(param: AudioParam, value: number, tau = 0.08): void {
    if (!this.ctx) return;
    param.setTargetAtTime(value, this.ctx.currentTime, tau);
  }

  /** Called every frame with smoothed telemetry. */
  update(dt: number, t: AudioTelemetry): void {
    if (!this.ctx || !this.enabled) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    void dt;
    const ab = t.afterburner;
    const sp = t.speed;
    const mach = sp / 320;

    // Turbine pitch climbs with speed and reheat; air thins with altitude (muffled).
    const altitudeMuffle = 1 - Math.min(1, Math.max(0, t.agl) / 9000) * 0.45;
    const f = 150 + sp * 0.24 + ab * 120;
    this.glide(this.oscA.frequency, f, 0.12);
    this.glide(this.oscB.frequency, f * 1.515, 0.12);
    this.glide(this.turbineFilter.frequency, (700 + ab * 1500 + sp * 1.4) * altitudeMuffle, 0.15);
    this.glide(this.turbineGain.gain, (0.075 + ab * 0.075 + t.throttle * 0.025) * altitudeMuffle, 0.15);

    this.glide(this.coreFilter.frequency, 130 + ab * 420 + mach * 90, 0.12);
    this.glide(this.coreGain.gain, 0.32 + ab * 0.5 + t.throttle * 0.12, 0.12);

    // Airflow: quiet at low speed, roaring transonic/supersonic rush.
    const rush = Math.min(1, sp / 440);
    this.glide(this.windFilter.frequency, 260 + rush * rush * 2600 + 140, 0.15);
    this.glide(this.windGain.gain, rush * rush * 0.42 + t.vaporOpacity * 0.16, 0.15);

    this.glide(this.stallGain.gain, t.stalled ? 0.85 : 0, 0.06);
  }

  /** Sonic boom transient: sharp crack + sub-bass drop + short tail. */
  boom(): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled) return;
    const t0 = ctx.currentTime;

    // Crack layer.
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, 1.1, 0xb00a);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, t0);
    bp.frequency.exponentialRampToValueAtTime(240, t0 + 0.5);
    bp.Q.value = 0.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(1.5, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.95);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + 1.2);
    this.boomNoiseGain = g;
    src.onended = () => {
      if (this.boomNoiseGain === g) this.boomNoiseGain = null;
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };

    // Sub drop layer (the double-report "boom-boom" character).
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(110, t0);
    sub.frequency.exponentialRampToValueAtTime(34, t0 + 0.7);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t0);
    sg.gain.exponentialRampToValueAtTime(0.95, t0 + 0.02);
    sg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.9);
    sub.connect(sg).connect(this.master);
    sub.start(t0);
    sub.stop(t0 + 1.0);
    sub.onended = () => {
      try {
        sg.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** Cannon round: tiny dry crack + thump. Called per shot (cheap one-shot nodes). */
  gun(): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled) return;
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, 0.09, 0x6011);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1500, t0);
    bp.frequency.exponentialRampToValueAtTime(520, t0 + 0.07);
    bp.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.42, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.085);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + 0.1);
    src.onended = () => {
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, t0);
    osc.frequency.exponentialRampToValueAtTime(58, t0 + 0.06);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.28, t0);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.07);
    osc.connect(og).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + 0.08);
    osc.onended = () => {
      try {
        og.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** Bird call: a few quick sine chirps. `vol` 0..1 by distance to the flock. */
  chirp(vol = 1): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || vol <= 0.02) return;
    const t0 = ctx.currentTime;
    const notes = 2 + (Math.random() < 0.5 ? 1 : 0);
    for (let i = 0; i < notes; i++) {
      const start = t0 + i * (0.085 + Math.random() * 0.04);
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      const base = 2300 + Math.random() * 900;
      osc.frequency.setValueAtTime(base, start);
      osc.frequency.exponentialRampToValueAtTime(base * 1.45, start + 0.035);
      osc.frequency.exponentialRampToValueAtTime(base * 0.92, start + 0.085);
      const g = ctx.createGain();
      const peak = Math.min(0.12, 0.075 * vol);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(peak, start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.09);
      osc.connect(g).connect(this.master);
      osc.start(start);
      osc.stop(start + 0.1);
      const gg = g;
      osc.onended = () => {
        try {
          gg.disconnect();
        } catch {
          /* already disconnected */
        }
      };
    }
  }

  /** Explosion: low-passed noise blast + sub sweep; `vol` 0..1 by distance. */
  explosion(scale = 1, vol = 1): void {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || vol <= 0.01) return;
    const t0 = ctx.currentTime;
    const dur = 0.9 + scale * 0.7;
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, dur + 0.2, 0xe771 + Math.floor(scale * 31));
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1800 + scale * 600, t0);
    lp.frequency.exponentialRampToValueAtTime(90, t0 + dur);
    lp.Q.value = 0.7;
    const g = ctx.createGain();
    const peak = Math.min(1.2, (0.5 + scale * 0.55) * vol);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(lp).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.1);
    src.onended = () => {
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(86, t0);
    sub.frequency.exponentialRampToValueAtTime(28, t0 + 0.55);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t0);
    sg.gain.exponentialRampToValueAtTime(0.6 * vol * Math.min(1, scale + 0.3), t0 + 0.02);
    sg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.7);
    sub.connect(sg).connect(this.master);
    sub.start(t0);
    sub.stop(t0 + 0.8);
    sub.onended = () => {
      try {
        sg.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }
}
