/**
 * Machline chill radio — 100 relaxing pieces, synthesised live with WebAudio,
 * no audio files.
 *
 * Every track is a deterministic recipe (see `makeTrack`): its own key (major
 * or aeolian minor, eight tonics each), a lush progression from a pool of
 * extended-chord loops (maj9 / m9 / 6-9 voicings built in scale thirds), tempo
 * between 60 and 84 BPM, a pentatonic melody register, bell register, synth
 * palette (pad wave + filter, sub bass, e-piano plucks, glass bells, optional
 * soft heartbeat pulse and eighth-note arpeggio) and its own delay settings.
 * Tracks run 16–24 bars (about 50–100 s each) and auto-advance through a
 * shuffled order, so the radio plays for hours without repeating.
 *
 * Voices:
 *   • warm pad    five detuned voices per chord through a slow low-pass
 *   • sub bass    long sine roots under each chord, fifth halfway through
 *   • e-piano     soft triangle+sine plucks wandering the pentatonic scale
 *   • glass bells sparse high sparkles fed into a filtered feedback delay
 *   • heartbeat   optional soft sine thump on beats 1 and 3 (lo-fi pulse)
 *   • arpeggio    optional quiet eighth-note sparkles on chord tones
 *
 * A lookahead scheduler queues notes a few hundred milliseconds before they
 * sound, so timing stays tight even when the frame rate dips.
 */

export const TRACK_COUNT = 100;

export interface TrackChord {
  /** Bass root (MIDI note, octave 2). */
  bass: number;
  /** Pad voicing (MIDI notes). */
  pad: number[];
}

export interface TrackDef {
  index: number;
  title: string;
  keyLabel: string;
  bpm: number;
  bars: number;
  barsPerChord: number;
  chords: TrackChord[];
  melody: number[];
  bells: number[];
  padWave: 'triangle' | 'sawtooth' | 'sine';
  padCutoff: number;
  padLevel: number;
  bassLevel: number;
  melodyLevel: number;
  bellLevel: number;
  melodyDensity: number;
  bellDensity: number;
  arpDensity: number;
  /** Heartbeat thump level (0 = off). */
  pulse: number;
  delayTime: number;
  delayFeedback: number;
  delayWet: number;
}

const TITLES: string[] = [
  'Weightless', 'Sea of Clouds', 'Pine Smoke', 'Golden Hour Glide', 'Slow Drift',
  'Velvet Sky', 'Glass Lake', 'Warm Static', 'Lullaby for Jets', 'Midnight Harbor',
  'Paper Planes', 'Soft Horizon', 'Silver Contrails', 'Amber Dusk', 'Quiet Altitude',
  'Floating Fields', 'Moonlit Runway', 'Gentle Ascent', 'Satin Breeze', 'Cloud Café',
  'Blue Hour', 'Featherlight', 'Cinnamon Skies', 'Star Ladder', 'Soft Focus',
  'Honey Light', 'Slow Motion Sunrise', 'Dew Point', 'Mist Over Alpine', 'Hushed Tundra',
  'Satellites at Rest', 'Low Tide Dreams', 'Lantern Bay', 'Smoke Ring', 'Chamomile',
  'Velvet Horizon', 'Afterglow', 'Driftwood', 'Paper Moon', 'Summer Rain',
  'Slow Wave', 'Wan Light', 'Painted Dunes', 'Quiet Coastline', 'Soft Landing',
  'Memory Foam', 'Cloudberry', 'Pillow Clouds', 'Breathing Room', 'Glasswing',
  'Sunday Static', 'Marshmallow Sky', 'Slow Bloom', 'Northern Glow', 'Honeydew',
  'Cumulus', 'Warm Water', 'Evening Tide', 'Cotton Haze', 'Cirrus Sleep',
  'Milky Way Lounge', 'Lavender Altitude', 'Tangerine Dusk', 'Fog Light', 'Feather Bed',
  'Soft Orbit', 'Sunset Delay', 'Willow Wind', 'Pale Blue Dot', 'Dreamliner',
  'Slow Circle', 'Horizon Bath', 'Nimbus', 'Still Air', 'Overcast Glow',
  'Bedroom Planet', 'Trampoline Clouds', 'Tape Hiss', 'Glacier Milk', 'Sunlit Snow',
  'Slow Balloon', 'Apricot Skies', 'Moon Pool', 'Night Bus Home', 'Windows Down',
  'Quiet Engine', 'Runway Lights', 'Final Approach', 'Lagoon', 'Cloud Atlas',
  'Dream Current', 'Silk Wind', 'Zero-G Lullaby', 'Soft Rain on Glass', 'Blue Velvet',
  'Starlit Drift', 'Home Frequency', 'Endless Summer', 'Aura', 'Goodnight, Sky'
];

const PC_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MAJOR_PC = [2, 0, 5, 7, 9, 10, 4, 3]; // D C F G A Bb E Eb
const MINOR_PC = [9, 4, 11, 2, 7, 0, 6, 5]; // A E B D G C F# F
const MAJOR_STEPS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_STEPS = [0, 2, 3, 5, 7, 8, 10];
const PENTA_MAJOR = [0, 2, 4, 7, 9];
const PENTA_MINOR = [0, 3, 5, 7, 10];

/** Scale-degree chord loops (0 = tonic). Four-chord loops hold 4–6 bars each, eight-chord loops 2. */
const MAJOR_PROGS: number[][] = [
  [0, 5, 3, 4],
  [0, 4, 5, 3],
  [3, 0, 4, 5],
  [0, 3, 5, 4],
  [5, 3, 0, 4],
  [0, 1, 3, 4],
  [0, 3, 1, 4],
  [0, 5, 1, 4, 3, 2, 3, 4],
  [0, 3, 1, 4, 5, 3, 4, 4],
  [5, 3, 0, 4, 1, 4, 3, 4]
];
const MINOR_PROGS: number[][] = [
  [0, 5, 2, 6],
  [0, 3, 5, 6],
  [0, 6, 5, 3],
  [0, 5, 3, 4],
  [5, 6, 0, 0],
  [0, 2, 6, 3],
  [0, 5, 2, 3],
  [0, 5, 6, 3, 0, 5, 2, 6],
  [0, 3, 0, 6, 5, 3, 6, 6],
  [0, 6, 5, 6, 0, 3, 6, 4]
];

const hz = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

/** Note at a scale degree (may run past an octave); MIDI = 12*(octave+1) + pitch class. */
function scaleNote(tonicPc: number, steps: number[], degree: number, baseOctave: number): number {
  const n = steps.length;
  const o = Math.floor(degree / n);
  const d = ((degree % n) + n) % n;
  return 12 * (baseOctave + 1) + tonicPc + steps[d] + 12 * o;
}

function buildChords(tonicPc: number, steps: number[], degrees: number[]): TrackChord[] {
  return degrees.map((deg) => {
    const root = ((deg % 7) + 7) % 7;
    // Fold the bass root into the A1–A2 octave so every chord sits evenly low.
    let bass = scaleNote(tonicPc, steps, root, 2);
    while (bass > 45) bass -= 12;
    while (bass < 33) bass += 12;
    return {
      bass,
      // 1-3-5-7-9 stacked in scale thirds: maj9 / m9 / 6-9 style voicings.
      pad: [root, root + 2, root + 4, root + 6, root + 8].map((d) => scaleNote(tonicPc, steps, d, 3))
    };
  });
}

/** Deterministic PRNG per track so every launch plays the same 100 compositions. */
function trackRng(i: number): () => number {
  let a = (Math.imul(i + 1, 0x9e3779b1) ^ 0x5f3759df) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Build the recipe for track `i` (0…99). Pure and deterministic. */
export function makeTrack(i: number): TrackDef {
  const r = trackRng(i);
  const minor = r() < 0.42;
  const pcList = minor ? MINOR_PC : MAJOR_PC;
  const tonicPc = pcList[Math.floor(r() * pcList.length)];
  const steps = minor ? MINOR_STEPS : MAJOR_STEPS;
  const progs = minor ? MINOR_PROGS : MAJOR_PROGS;
  const prog = progs[Math.floor(r() * progs.length)];
  const four = prog.length === 4;
  const bpm = Math.round(60 + r() * 24);
  const barsPerChord = four ? (r() < 0.4 ? 6 : 4) : 2;
  const bars = prog.length * barsPerChord;
  const chords = buildChords(tonicPc, steps, prog);

  // Pentatonic melody register: nine notes climbing from the tonic. If the top
  // would ring above Bb6 the whole scale is tucked down an octave, so every
  // piece stays in the warm F4–Bb6 band.
  const penta = minor ? PENTA_MINOR : PENTA_MAJOR;
  const melody: number[] = [];
  for (let k = 0; k < 9; k++) {
    const deg = k % 5;
    const oct = Math.floor(k / 5);
    melody.push(12 * 6 + tonicPc + penta[deg] + 12 * oct);
  }
  if (melody[melody.length - 1] > 94) {
    for (let k = 0; k < melody.length; k++) melody[k] -= 12;
  }
  const bells = melody.slice(3);

  // ——— Palette ———
  const waveRoll = r();
  const padWave: TrackDef['padWave'] = waveRoll < 0.55 ? 'triangle' : waveRoll < 0.82 ? 'sine' : 'sawtooth';
  const soft = padWave === 'sawtooth';
  const padCutoff = soft ? 400 + r() * 280 : 560 + r() * 400;
  const padLevel = soft ? 0.045 + r() * 0.02 : 0.065 + r() * 0.03;
  const bassLevel = 0.24 + r() * 0.1;
  const melodyLevel = 0.14 + r() * 0.07;
  const bellLevel = 0.04 + r() * 0.035;
  const melodyDensity = 0.45 + r() * 0.3;
  const bellDensity = 0.2 + r() * 0.32;
  const arpDensity = r() < 0.45 ? 0 : 0.12 + r() * 0.2;
  const pulse = r() < 0.3 ? 0.18 + r() * 0.1 : 0;
  const delayTime = 0.34 + r() * 0.2;
  const delayFeedback = 0.32 + r() * 0.16;
  const delayWet = 0.4 + r() * 0.25;

  return {
    index: i,
    title: TITLES[i % TITLES.length],
    keyLabel: `${PC_NAMES[tonicPc]} ${minor ? 'minor' : 'major'}`,
    bpm,
    bars,
    barsPerChord,
    chords,
    melody,
    bells,
    padWave,
    padCutoff,
    padLevel,
    bassLevel,
    melodyLevel,
    bellLevel,
    melodyDensity,
    bellDensity,
    arpDensity,
    pulse,
    delayTime,
    delayFeedback,
    delayWet
  };
}

/** All 100 tracks, in radio order (a fixed shuffle so consecutive pieces differ in key and tempo). */
export const TRACKS: TrackDef[] = (() => {
  const order = Array.from({ length: TRACK_COUNT }, (_, i) => (i * 37 + 11) % TRACK_COUNT);
  return order.map((src) => makeTrack(src));
})();

export interface TrackInfo {
  /** Position in the radio order, 0-based. */
  order: number;
  total: number;
  title: string;
  keyLabel: string;
  bpm: number;
  sourceIndex: number;
}

type WinAudio = Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext };

export class ChillMusic {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private padIn!: GainNode;
  private padFilter!: BiquadFilterNode;
  private spaceIn!: GainNode;
  private delay!: DelayNode;
  private delayFb!: GainNode;
  private delayWet!: GainNode;
  private timer: number | null = null;
  private enabled = true;
  private orderPos = 0;
  private track: TrackDef = TRACKS[0];
  private beatIndex = 0;
  private nextTime = 0;
  private melIdx = 4;
  private seed = 0x9e3779b9;
  private readonly level: number;

  constructor(level = 0.5) {
    this.level = level;
  }

  get isStarted(): boolean {
    return this.ctx !== null;
  }

  /** Current track (for the lobby / toast / checks). */
  get info(): TrackInfo {
    const total = TRACKS.length;
    const order = ((this.orderPos % total) + total) % total;
    return { order, total, title: this.track.title, keyLabel: this.track.keyLabel, bpm: this.track.bpm, sourceIndex: this.track.index };
  }

  /** Create/resume the audio graph. Must be called from a user gesture. */
  start(): void {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as WinAudio).webkitAudioContext;
    if (!AC) return;
    let ctx: AudioContext;
    try {
      ctx = new AC();
    } catch {
      return;
    }
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = this.enabled ? this.level : 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 22;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.35;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    // ——— Pad bus: voices → low-pass → master (with a little send to the delay) ———
    this.padIn = ctx.createGain();
    this.padIn.gain.value = 0.5;
    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.Q.value = 0.4;
    this.padIn.connect(this.padFilter);
    this.padFilter.connect(this.master);
    const padSend = ctx.createGain();
    padSend.gain.value = 0.22;
    this.padFilter.connect(padSend);
    this.spaceIn = ctx.createGain();
    this.spaceIn.gain.value = 1;
    padSend.connect(this.spaceIn);

    // ——— Space: filtered feedback delay (tuned per track) ———
    this.delay = ctx.createDelay(1.5);
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 2100;
    this.delayFb = ctx.createGain();
    this.delayWet = ctx.createGain();
    this.spaceIn.connect(this.delay);
    this.delay.connect(damp);
    damp.connect(this.delayFb);
    this.delayFb.connect(this.delay);
    damp.connect(this.delayWet);
    this.delayWet.connect(this.master);

    this.applyTrack(TRACKS[0], ctx.currentTime + 0.02);
    this.beatIndex = 0;
    this.nextTime = ctx.currentTime + 0.18;
    this.melIdx = 4;
    this.schedule();
    this.timer = window.setInterval(() => this.schedule(), 110);
    void ctx.resume();
  }

  setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.ctx) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(on ? this.level : 0, t, 0.12);
    }
  }

  dispose(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    void this.ctx?.close();
    this.ctx = null;
  }

  /** Skip to the next piece in the radio order. Returns the new track info. */
  next(): TrackInfo {
    return this.jump(1);
  }

  /** Go back to the previous piece. Returns the new track info. */
  prev(): TrackInfo {
    return this.jump(-1);
  }

  private jump(delta: number): TrackInfo {
    const total = TRACKS.length;
    this.orderPos = ((this.orderPos + delta) % total + total) % total;
    this.track = TRACKS[this.orderPos];
    this.beatIndex = 0;
    this.melIdx = 4;
    if (this.ctx) {
      // Start the new piece on the next free beat slot and retune the delay.
      const from = Math.max(this.ctx.currentTime, this.nextTime - 0.02);
      this.applyTrack(this.track, from);
      this.nextTime = from + 0.08;
    }
    return this.info;
  }

  /** Apply a track's palette to the shared graph nodes, gliding to the new values. */
  private applyTrack(tr: TrackDef, t: number): void {
    if (!this.ctx) return;
    const glide = (param: AudioParam, v: number, tau: number): void => {
      param.cancelScheduledValues(t);
      param.setTargetAtTime(v, t, tau);
    };
    glide(this.padFilter.frequency, tr.padCutoff, 0.25);
    glide(this.delay.delayTime, tr.delayTime, 0.25);
    glide(this.delayFb.gain, tr.delayFeedback, 0.25);
    glide(this.delayWet.gain, tr.delayWet, 0.25);
  }

  private rand(): number {
    let s = this.seed;
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    this.seed = s >>> 0;
    return this.seed / 4294967296;
  }

  /** Queue every beat that falls inside the lookahead window, advancing tracks at their end. */
  private schedule(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;
    // If the timer was throttled (background tab, long stall) the next beat
    // would land in the past; skip those and restart the piece from now so the
    // radio never fires a burst of late notes.
    if (this.nextTime < now - 0.2) {
      this.nextTime = now + 0.12;
      this.beatIndex = 0;
      this.applyTrack(this.track, now);
    }
    const horizon = now + 0.6;
    let guard = 0;
    while (this.nextTime < horizon && guard++ < 64) {
      const tr = this.track;
      this.scheduleBeat(tr, this.beatIndex, this.nextTime);
      this.beatIndex++;
      this.nextTime += 60 / tr.bpm;
      const trackBeats = tr.bars * 4;
      if (this.beatIndex >= trackBeats) {
        // Piece finished: roll straight into the next one with a soft reverb tail.
        this.orderPos = (this.orderPos + 1) % TRACKS.length;
        this.track = TRACKS[this.orderPos];
        this.beatIndex = 0;
        this.melIdx = Math.floor(this.rand() * 4) + 2;
        this.applyTrack(this.track, this.nextTime - 0.05);
      }
    }
  }

  private scheduleBeat(tr: TrackDef, beat: number, t: number): void {
    const beatLen = 60 / tr.bpm;
    const beatsPerChord = tr.barsPerChord * 4;
    const chordIdx = Math.floor(beat / beatsPerChord) % tr.chords.length;
    const inChord = beat % beatsPerChord;
    const bar = Math.floor(beat / 4);
    const chord = tr.chords[chordIdx];
    // Arrangement: pad + bass from bar 0; melody and bells ease in after the
    // first two bars; the final two bars thin out again for a gentle ending.
    const intro = bar < 2;
    const outro = bar >= tr.bars - 2;
    const full = intro || outro ? 0.5 : 1;

    // ——— Pad + bass: once per chord ———
    if (inChord === 0) {
      const dur = beatsPerChord * beatLen;
      for (let i = 0; i < chord.pad.length; i++) {
        this.padVoice(tr, hz(chord.pad[i]), t, dur, tr.padLevel * (i === 0 ? 1.25 : 1), -7 - i * 1.5);
        this.padVoice(tr, hz(chord.pad[i]), t, dur, tr.padLevel, 7 + i * 1.5);
      }
      // Sub bass: root, plus a softer fifth halfway through the chord.
      this.bassVoice(hz(chord.bass), t, dur * 0.55, tr.bassLevel);
      this.bassVoice(hz(chord.bass + 7), t + dur * 0.5, dur * 0.45, tr.bassLevel * 0.68);
    }

    // ——— Heartbeat pulse: soft thump on beats 1 and 3 for lo-fi pieces ———
    if (tr.pulse > 0 && (beat % 4 === 0 || beat % 4 === 2)) {
      this.pulseVoice(tr.pulse * (outro ? 0.7 : 1), t, chord.bass + 12);
    }

    // ——— E-piano melody: a lazy random walk on the pentatonic scale ———
    if (this.rand() < tr.melodyDensity * full) {
      const stepPick = this.rand();
      const step = stepPick < 0.3 ? -1 : stepPick < 0.62 ? 1 : stepPick < 0.8 ? -2 : stepPick < 0.94 ? 2 : 0;
      this.melIdx = Math.max(0, Math.min(tr.melody.length - 1, this.melIdx + step));
      const note = tr.melody[this.melIdx];
      const swing = beat % 2 === 1 ? beatLen * 0.08 : 0;
      this.pluckVoice(hz(note), t + swing, 1.5 + this.rand() * 0.9, tr.melodyLevel * (0.8 + this.rand() * 0.4));
      // Occasional soft upper harmony a scale step above.
      if (this.rand() < 0.22 && this.melIdx + 2 < tr.melody.length) {
        this.pluckVoice(hz(tr.melody[this.melIdx + 2]), t + swing + 0.02, 1.4, tr.melodyLevel * 0.45);
      }
    }

    // ——— Arpeggio: quiet eighth-note sparkles on chord tones ———
    if (tr.arpDensity > 0 && !outro && this.rand() < tr.arpDensity) {
      const off = beatLen * 0.5;
      const tone = chord.pad[(beat * 3 + chordIdx) % chord.pad.length] + 12;
      this.pluckVoice(hz(tone), t + off, 1.1, tr.melodyLevel * 0.5);
      if (this.rand() < 0.5) {
        const tone2 = chord.pad[(beat * 3 + chordIdx + 2) % chord.pad.length] + 12;
        this.pluckVoice(hz(tone2), t + off * 1.5, 1.0, tr.melodyLevel * 0.32);
      }
    }

    // ——— Bells: sparse high sparkles into the delay ———
    if (beat % 2 === 0 && this.rand() < tr.bellDensity * full) {
      const bell = tr.bells[Math.floor(this.rand() * tr.bells.length)];
      this.bellVoice(hz(bell), t + this.rand() * beatLen * 0.5, 2.4, tr.bellLevel * (0.8 + this.rand() * 0.5));
    }
  }

  /** Warm detuned pad voice: slow swell in and long tail out. */
  private padVoice(tr: TrackDef, f: number, t: number, dur: number, peak: number, detune: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = tr.padWave;
    osc.frequency.value = f;
    osc.detune.value = detune;
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = f * 0.5;
    sub.detune.value = detune * 0.6;
    const g = ctx.createGain();
    const subG = ctx.createGain();
    subG.gain.value = 0.45;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 2.4);
    g.gain.setValueAtTime(peak, t + Math.max(2.5, dur - 2.2));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 2.8);
    osc.connect(g);
    sub.connect(subG).connect(g);
    g.connect(this.padIn);
    osc.start(t);
    sub.start(t);
    osc.stop(t + dur + 3);
    sub.stop(t + dur + 3);
    osc.onended = () => {
      try {
        osc.disconnect();
        sub.disconnect();
        subG.disconnect();
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** Soft sine sub-bass with a velvety attack. */
  private bassVoice(f: number, t: number, dur: number, peak: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.25);
    g.gain.setValueAtTime(peak, t + Math.max(0.3, dur - 0.5));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.35);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.5);
    osc.onended = () => {
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** Heartbeat thump: a low sine with a quick downward pitch droop. */
  private pulseVoice(peak: number, t: number, bassNote: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const f = Math.max(42, hz(bassNote) * 0.5);
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f * 1.7, t);
    osc.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.48);
    osc.onended = () => {
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** E-piano style pluck: triangle + octave sine through a low-pass, exponential decay. */
  private pluckVoice(f: number, t: number, dur: number, peak: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = f;
    const shimmer = ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.value = f * 2.003;
    const shimG = ctx.createGain();
    shimG.gain.value = 0.22;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(4200, f * 5), t);
    lp.frequency.exponentialRampToValueAtTime(700, t + dur);
    lp.Q.value = 0.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(lp);
    shimmer.connect(shimG).connect(lp);
    lp.connect(g);
    g.connect(this.master);
    const send = ctx.createGain();
    send.gain.value = 0.34;
    g.connect(send).connect(this.spaceIn);
    osc.start(t);
    shimmer.start(t);
    osc.stop(t + dur + 0.05);
    shimmer.stop(t + dur + 0.05);
    osc.onended = () => {
      try {
        osc.disconnect();
        shimmer.disconnect();
        shimG.disconnect();
        lp.disconnect();
        g.disconnect();
        send.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }

  /** Glassy bell: pure sine with a long fade, mostly heard through the delay. */
  private bellVoice(f: number, t: number, dur: number, peak: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.master);
    g.connect(this.spaceIn);
    osc.start(t);
    osc.stop(t + dur + 0.05);
    osc.onended = () => {
      try {
        g.disconnect();
      } catch {
        /* already disconnected */
      }
    };
  }
}
