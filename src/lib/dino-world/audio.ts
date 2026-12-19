// Dino World audio: plays cues from sounds.ts.
//
// A cue with a delivered recording (listed in RECORDED) plays its file.
// Everything else uses a placeholder: a tiny Web Audio synth for music and
// effects, and the browser's speech voice for spoken lines. Nothing plays
// until the first key press or tap, because browsers block sound before that.

import { DINOS, LETTERS } from './dinos';
import { lang } from './language';
import { VOICE_TAKES, RECORDED, SOUND_BY_ID } from './sounds';

const BASE = '/dino-world/audio/';

// C major pentatonic over two octaves, so any key mash sounds like music.
const PENTA = [0, 2, 4, 7, 9];
function noteFreq(letter: string): number {
  // Ñ rings N's note: the scale has 26 steps and Ñ sits beside N.
  const i = Math.max(0, LETTERS.indexOf(letter.toUpperCase().replace('Ñ', 'N')));
  const step = i % 10;
  const semis = PENTA[step % 5] + 12 * Math.floor(step / 5);
  return 261.63 * Math.pow(2, semis / 12);
}

export interface AudioSettings {
  sound: boolean;
  music: boolean;
  voice: boolean;
}

/** Cues with more than one recorded take: each play picks one at random. */
const TAKES: Record<string, string[]> = {
  sfx_roar_large: ['sfx_roar_large', 'sfx_roar_large_2'],
  sfx_note_p: ['sfx_note_p', 'sfx_note_p_2'],
  ui_dinodex_open: ['ui_dinodex_open', 'ui_dinodex_open_2'],
  ...Object.fromEntries(VOICE_TAKES.map((id) => [id, [id, `${id}_2`]])),
};

/** The lines heard first, on the title and at the start of a game. */
const FIRST_HEARD = ['vo_title', 'vo_intro', 'vo_welcome_back', 'ui_start'];

/** How long a recorded line may still be downloading before the browser voice stands in. */
const LOAD_GRACE_MS = 4000;

type Priority = 0 | 1 | 2 | 3; // 0 chatter, 1 letter, 2 prompt, 3 must-say

class DinoAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private ambGain: GainNode | null = null;
  /** Sound effects and UI cues. */
  private sfxBus: GainNode | null = null;
  /** Narrator and dinosaur lines: never ducked. */
  private voiceBus: GainNode | null = null;
  /** Everything that is not a voice (music, ambience, effects): ducked while a line plays. */
  private bed: GainNode | null = null;
  private ambTrack = '';
  private ambLoop: AudioBufferSourceNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private musicTimer: number | null = null;
  private musicTrack = '';
  private musicStep = 0;
  private nextNoteTime = 0;
  private speakingPrio = -1;
  /** Bumped whenever new speech takes over, so older sequences stop. */
  private seq = 0;
  /** Bumped for every line spoken, so a cut line can tell it is no longer current. */
  private lineId = 0;
  private voiceName: SpeechSynthesisVoice | null = null;
  private recordedLoop: AudioBufferSourceNode | null = null;
  /** The recorded voice line playing now, if any. */
  private voiceLine: AudioBufferSourceNode | null = null;
  settings: AudioSettings = { sound: true, music: true, voice: true };

  /** Call from a key press or tap. Safe to call many times. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx === undefined) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.8;
    // A gentle compressor on the whole mix keeps loud moments (roars, confetti over music) in check.
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 6;
    comp.ratio.value = 3;
    comp.attack.value = 0.005;
    comp.release.value = 0.2;
    this.master.connect(comp).connect(this.ctx.destination);
    // The files are loudness-normalized (voice -16 LUFS, effects -19, notes -20, UI -22,
    // music -16, ambience -21), so these bus levels set the mix: voice on top.
    this.voiceBus = this.ctx.createGain();
    this.voiceBus.connect(this.master);
    this.bed = this.ctx.createGain();
    this.bed.connect(this.master);
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.8;
    this.sfxBus.connect(this.bed);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.5;
    this.musicGain.connect(this.bed);
    this.ambGain = this.ctx.createGain();
    this.ambGain.gain.value = 0.35;
    this.ambGain.connect(this.bed);
    this.pickVoice();
    if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => this.pickVoice();
    const music = [...RECORDED].filter((id) => id.startsWith('music_'));
    const amb = [...RECORDED].filter((id) => id.startsWith('amb_'));
    this.loadVoices();
    // Music and ambience files are big: the current ones first, then the rest one at a time.
    void (async () => {
      if (this.musicTrack) await this.load(this.musicTrack);
      if (this.ambTrack) await this.load(this.ambTrack);
      for (const id of [...music, ...amb]) await this.load(id);
    })();
  }

  /** Effects, and the recorded lines of the language in play. Music and ambience load separately. */
  private loadVoices(): void {
    // Skip the lines the other language plays: Spanish twins in English, and in
    // Spanish every English line that has a twin (recorded or spoken by the browser).
    const unheard = (id: string): boolean => (lang() === 'es' ? SOUND_BY_ID.has(`es:${id.replace(/_2$/, '')}`) : id.startsWith('es:'));
    // The opening lines go first, so they are not queued behind every other line.
    const first = FIRST_HEARD.flatMap((id) => [`es:${id}`, id]).filter((id) => RECORDED.has(id));
    for (const id of new Set([...first, ...RECORDED])) if (!id.startsWith('music_') && !id.startsWith('amb_') && !unheard(id)) void this.load(id);
  }

  /** Call after the language changes: its recordings load and the speech placeholder changes voice. */
  languageChanged(): void {
    this.pickVoice();
    if (this.ctx) this.loadVoices();
  }

  private pickVoice(): void {
    if (!('speechSynthesis' in window)) return;
    const voices = speechSynthesis.getVoices();
    if (lang() === 'es') {
      // Latin American first (Mexico, the US, the region code 419), then any Spanish.
      const es = voices.filter((v) => v.lang.startsWith('es'));
      this.voiceName = ['es-MX', 'es-US', 'es-419'].map((l) => es.find((v) => v.lang === l)).find(Boolean) ?? es[0] ?? null;
      return;
    }
    const en = voices.filter((v) => v.lang.startsWith('en'));
    const liked = ['Samantha', 'Google US English', 'Karen', 'Moira', 'Tessa', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Zira'];
    this.voiceName = liked.map((n) => en.find((v) => v.name.includes(n))).find(Boolean) ?? en[0] ?? null;
  }

  private loading = new Map<string, Promise<void>>();

  private load(id: string): Promise<void> {
    const cue = SOUND_BY_ID.get(id);
    if (!cue || !this.ctx || this.buffers.has(id)) return Promise.resolve();
    const running = this.loading.get(id);
    if (running) return running;
    const ctx = this.ctx;
    const p = (async () => {
      try {
        const res = await fetch(BASE + cue.file);
        if (!res.ok) return;
        this.buffers.set(id, await ctx.decodeAudioData(await res.arrayBuffer()));
        // A track that was asked for before it arrived starts now, in place of the synth.
        if (id === this.musicTrack && !this.recordedLoop) this.refreshMusic();
        if (id === this.ambTrack && !this.ambLoop) this.refreshAmbience();
      } catch {
        /* missing file: the placeholder plays instead */
      }
    })();
    this.loading.set(id, p);
    return p;
  }

  /** Where an MP3 loop really starts and ends: skips the encoder's silent padding so it loops without a gap. */
  private loopPoints(buf: AudioBuffer): [number, number] {
    const ch = buf.getChannelData(0);
    const maxSkip = Math.min(ch.length, Math.round(buf.sampleRate * 0.06));
    let i = 0;
    while (i < maxSkip && Math.abs(ch[i]) < 1e-4) i++;
    const start = i / buf.sampleRate;
    const whole = Math.round(buf.duration - start);
    const end = Math.abs(buf.duration - start - whole) < 0.1 ? start + whole : buf.duration;
    return [start, end];
  }

  private playBuffer(id: string, gain = 1, loop = false, dest?: AudioNode): AudioBufferSourceNode | null {
    const buf = this.buffers.get(id);
    if (!buf || !this.ctx || !this.master) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = loop;
    if (loop) [src.loopStart, src.loopEnd] = this.loopPoints(buf);
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(g).connect(dest ?? this.sfxBus ?? this.master);
    src.start(0, loop ? src.loopStart : 0);
    if (loop) this.loopGain.set(src, g);
    return src;
  }

  /** Play a sound effect or UI cue by id. */
  private held = new Map<string, AudioBufferSourceNode>();

  /** Stop a recorded one-shot early (the grown-up hold tone when let go). */
  stop(id: string): void {
    this.held.get(id)?.stop();
    this.held.delete(id);
  }

  play(id: string): void {
    if (!SOUND_BY_ID.has(id)) console.warn('[dino] unknown sound cue', id);
    const takes = TAKES[id]?.filter((t) => this.buffers.has(t));
    if (takes?.length) id = takes[Math.floor(Math.random() * takes.length)];
    if (!this.ctx) return;
    // A one-shot music cue (the celebration) follows the music switch, not the effects one.
    const isMusic = id.startsWith('music_');
    if (isMusic ? !this.settings.music : !this.settings.sound) return;
    if (isMusic && RECORDED.has(id) && !this.buffers.has(id)) void this.load(id);
    const src = this.playBuffer(id, isMusic ? 0.6 : 1, false, isMusic ? (this.musicGain ?? undefined) : undefined);
    if (src) {
      this.held.set(id, src);
      src.addEventListener('ended', () => this.held.get(id) === src && this.held.delete(id));
      return;
    }
    const cue = SOUND_BY_ID.get(id);
    if (cue?.synth !== undefined) this.synth(cue.synth);
  }

  /** Speak a voice cue. Higher priority lines cut off lower ones; lower ones wait their turn by being skipped. */
  say(id: string, prio: Priority = 2): Promise<void> {
    return this.speak(id, prio);
  }

  /** `seq` is the sequence this line belongs to; a lone line starts a new one. */
  private speak(id: string, prio: Priority, seq?: number, retry = false): Promise<void> {
    // In Spanish a line plays its `es:` twin; a line with no twin (the Kenzo giggle) stays as recorded.
    if (lang() === 'es' && SOUND_BY_ID.has(`es:${id}`)) id = `es:${id}`;
    const cue = SOUND_BY_ID.get(id);
    if (!cue) console.warn('[dino] unknown voice cue', id);
    if (!cue || !this.settings.voice) return Promise.resolve();
    const takes = TAKES[id]?.filter((t) => this.buffers.has(t));
    const buf = this.buffers.get(takes?.length ? takes[Math.floor(Math.random() * takes.length)] : id);
    // A recorded line that has not arrived yet waits for its file, not the browser voice.
    if (!buf && !retry && this.ctx && RECORDED.has(id)) return this.speakWhenLoaded(id, prio, seq);
    const text = cue.text;
    const synthOk = 'speechSynthesis' in window && text !== undefined && text !== '';
    if (!buf && !synthOk) return Promise.resolve();
    // Recorded and synthesized lines share one voice: a lower priority line
    // never talks over a higher one, and taking over ends the running sequence.
    if (this.speaking && prio < this.speakingPrio) return Promise.resolve();
    if (seq === undefined) this.seq++;
    this.cutVoice();
    this.speakingPrio = prio;
    const line = ++this.lineId;
    this.voiceDuck(true);

    return new Promise((resolve) => {
      let done = false;
      const finish = (): void => {
        if (done) return;
        done = true;
        // A cut line ends after its successor starts; leave the newer priority alone.
        if (this.lineId === line) {
          this.speakingPrio = -1;
          this.voiceDuck(false);
        }
        resolve();
      };

      if (buf) {
        const src = this.playBuffer(id, 1, false, this.voiceBus ?? undefined);
        if (!src) return finish();
        this.voiceLine = src;
        src.onended = () => {
          if (this.voiceLine === src) this.voiceLine = null;
          finish();
        };
        return;
      }

      const u = new SpeechSynthesisUtterance(text);
      u.lang = id.startsWith('es:') ? 'es-MX' : 'en-US';
      if (this.voiceName) u.voice = this.voiceName;
      const base = id.replace(/^es:/, '');
      // Spanish is a second language for most players: it goes a little slower, like the recordings.
      u.rate = (base.startsWith('vo_letter_') || base.startsWith('vo_phonics_') ? 0.85 : 0.92) * (id.startsWith('es:') ? 0.85 : 1);
      u.pitch = base.startsWith('vo_hello_') || base.startsWith('vo_fact_') || base.startsWith('vo_hiding_') ? pitchFor(base) : 1.15;
      u.onend = finish;
      u.onerror = finish;
      // Some browsers never fire onend; never let the game wait forever.
      setTimeout(finish, 900 + (text ?? '').length * 110);
      speechSynthesis.speak(u);
    });
  }

  /** Lines waiting on their file. They count as speaking, so the game waits for them. */
  private pending = 0;

  private async speakWhenLoaded(id: string, prio: Priority, seq?: number): Promise<void> {
    const asked = this.seq;
    this.pending++;
    try {
      await Promise.race([this.load(id), new Promise((r) => setTimeout(r, LOAD_GRACE_MS))]);
    } finally {
      this.pending--;
    }
    // Newer speech took over while it loaded: this line has nothing left to say.
    if (seq === undefined ? this.seq !== asked : seq !== this.seq) return;
    return this.speak(id, prio, seq, true);
  }

  /** Say several lines in a row (each waits for the one before). */
  async sayAll(ids: string[], prio: Priority = 3): Promise<void> {
    const seq = ++this.seq;
    for (const id of ids) {
      if (seq !== this.seq) return; // superseded by a newer line: stop here
      await this.speak(id, prio, seq);
    }
  }

  stopVoice(): void {
    this.cutVoice();
    this.voiceDuck(false);
    this.speakingPrio = -1;
    this.lineId++;
    this.seq++;
  }

  /** Drop music, ambience and effects about 9 dB while a line plays, so the narrator sits on top. */
  private voiceDuck(on: boolean): void {
    if (!this.bed || !this.ctx) return;
    this.bed.gain.setTargetAtTime(on ? 0.35 : 1, this.ctx.currentTime, on ? 0.04 : 0.25);
  }

  /** Silence the current line, recorded or synthesized. */
  private cutVoice(): void {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    // Stopping fires `ended`, which settles that line's promise.
    this.voiceLine?.stop();
    this.voiceLine = null;
  }

  /** True once the browser lets sound play (after a tap or key press, or a returning visit). */
  get running(): boolean {
    return this.ctx?.state === 'running';
  }

  get speaking(): boolean {
    return this.voiceLine !== null || this.pending > 0 || ('speechSynthesis' in window && speechSynthesis.speaking);
  }

  // ── Music ──────────────────────────────────────────────────────────────
  music(id: string): void {
    if (id && !SOUND_BY_ID.has(id)) console.warn('[dino] unknown music cue', id);
    if (this.musicTrack === id) return;
    this.musicTrack = id;
    this.fadeOutLoop();
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (!id || !this.ctx || !this.settings.music) return;
    if (RECORDED.has(id) && !this.buffers.has(id)) void this.load(id);
    const rec = this.playBuffer(id, 0, true, this.musicGain ?? undefined);
    if (rec) {
      // Crossfade: the old track fades out while this one fades in.
      const g = this.loopGain.get(rec);
      g?.gain.setTargetAtTime(0.6, this.ctx.currentTime, 0.35);
      this.recordedLoop = rec;
      return;
    }
    this.musicStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 50);
  }

  private loopGain = new WeakMap<AudioBufferSourceNode, GainNode>();

  private fadeOutLoop(): void {
    const old = this.recordedLoop;
    this.recordedLoop = null;
    if (!old || !this.ctx) return;
    const g = this.loopGain.get(old);
    if (!g) return old.stop();
    g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
    old.stop(this.ctx.currentTime + 1.5);
  }

  // ── Ambience: a quiet zone bed under the music, on the Sound effects switch ──
  ambience(id: string): void {
    if (id && !SOUND_BY_ID.has(id)) console.warn('[dino] unknown ambience cue', id);
    if (this.ambTrack === id && (this.ambLoop || !this.settings.sound)) return;
    this.ambTrack = id;
    const old = this.ambLoop;
    this.ambLoop = null;
    if (old && this.ctx) {
      // Crossfade at the gate: the old bed fades out over about 2 s.
      this.loopGain.get(old)?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.6);
      old.stop(this.ctx.currentTime + 3);
    }
    if (!id || !this.ctx || !this.settings.sound) return;
    if (!this.buffers.has(id)) return void this.load(id);
    const rec = this.playBuffer(id, 0, true, this.ambGain ?? undefined);
    if (!rec) return;
    this.loopGain.get(rec)?.gain.setTargetAtTime(1, this.ctx.currentTime, 0.6);
    this.ambLoop = rec;
  }

  refreshAmbience(): void {
    const t = this.ambTrack;
    this.ambTrack = '';
    this.ambience(this.settings.sound ? t : '');
    this.ambTrack = t;
  }

  /** The music cue asked for last, playing or not. */
  get currentMusic(): string {
    return this.musicTrack;
  }

  /** Lower the music (while a line plays or a book is open). */
  duck(on: boolean): void {
    if (!this.musicGain || !this.ctx) return;
    this.musicGain.gain.setTargetAtTime(on ? 0.18 : 0.5, this.ctx.currentTime, 0.2);
  }

  refreshMusic(): void {
    const t = this.musicTrack;
    this.musicTrack = '';
    this.music(this.settings.music ? t : '');
    if (!this.settings.music) this.musicTrack = t;
  }

  private scheduleMusic(): void {
    if (!this.ctx) return;
    const cue = SOUND_BY_ID.get(this.musicTrack);
    const recipe = (cue?.synth ?? 'music:meadow').split(':')[1];
    const tempo = { title: 108, meadow: 104, fern_forest: 96, river_delta: 92, volcano_ridge: 100, canyon_nest: 108, free: 90, dinodex: 80, celebration: 120 }[recipe] ?? 100;
    const root = { meadow: 0, fern_forest: -3, river_delta: 2, volcano_ridge: -5, canyon_nest: 4, dinodex: 7 }[recipe] ?? 0;
    const spb = 60 / tempo / 2; // eighth notes
    // A cheerful 16-step melody; -1 is a rest. Degrees index PENTA over two octaves.
    const melody = [0, 2, 4, 2, 5, -1, 4, -1, 3, 4, 2, 0, 1, -1, 0, -1];
    const bass = [0, -1, -1, -1, 3, -1, -1, -1, 4, -1, -1, -1, 3, -1, 4, -1];
    while (this.nextNoteTime < this.ctx.currentTime + 0.2) {
      const s = this.musicStep % 16;
      const m = melody[s];
      if (m >= 0 && recipe !== 'free') {
        const semis = root + PENTA[m % 5] + 12 * Math.floor(m / 5);
        this.tone(523.25 * Math.pow(2, semis / 12), 0.18, 'triangle', 0.05, this.nextNoteTime, this.musicGain);
      }
      if (bass[s] >= 0) {
        const semis = root + PENTA[bass[s]];
        this.tone(130.81 * Math.pow(2, semis / 12), 0.3, 'sine', 0.09, this.nextNoteTime, this.musicGain);
      }
      if (s % 4 === 2 && recipe !== 'dinodex') this.noise(0.04, 0.02, 6000, this.nextNoteTime, this.musicGain);
      this.nextNoteTime += spb;
      this.musicStep++;
    }
  }

  // ── Synth placeholders ─────────────────────────────────────────────────
  private tone(freq: number, dur: number, type: OscillatorType, gain: number, at?: number, dest?: AudioNode | null, slideTo?: number): void {
    if (!this.ctx || !this.master) return;
    const t = at ?? this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo !== undefined) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest ?? this.sfxBus ?? this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  private noise(dur: number, gain: number, freq: number, at?: number, dest?: AudioNode | null, q = 1): void {
    if (!this.ctx || !this.master) return;
    const t = at ?? this.ctx.currentTime;
    const len = Math.max(1, (this.ctx.sampleRate * dur) | 0);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(f).connect(g).connect(dest ?? this.sfxBus ?? this.master);
    src.start(t);
  }

  private roar(base: number, dur: number): void {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(base, t);
    o.frequency.linearRampToValueAtTime(base * 1.5, t + dur * 0.3);
    o.frequency.linearRampToValueAtTime(base * 0.9, t + dur);
    lfo.frequency.value = 18;
    lfoGain.gain.value = base * 0.08;
    lfo.connect(lfoGain).connect(o.frequency);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(base * 3, t);
    f.frequency.linearRampToValueAtTime(base * 8, t + dur * 0.3);
    f.frequency.linearRampToValueAtTime(base * 2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(this.sfxBus ?? this.master);
    o.start(t);
    lfo.start(t);
    o.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }

  private synth(recipe: string): void {
    if (!this.ctx) return;
    const [kind, arg] = recipe.split(':');
    const now = this.ctx.currentTime;
    switch (kind) {
      case 'note': {
        const f = noteFreq(arg);
        this.tone(f, 0.5, 'sine', 0.18);
        this.tone(f * 4, 0.12, 'sine', 0.04);
        break;
      }
      case 'correct':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.12, now + i * 0.09));
        this.tone(2093, 0.4, 'sine', 0.03, now + 0.36);
        break;
      case 'pop': this.tone(500, 0.12, 'sine', 0.1, now, null, 900); break;
      case 'burst': this.noise(0.06, 0.08, 3000); break;
      case 'wiggle': this.tone(300, 0.25, 'sine', 0.08, now, null, 600); this.tone(600, 0.2, 'sine', 0.06, now + 0.15, null, 300); break;
      case 'rustle': this.noise(0.4, 0.08, 2500, now, null, 0.6); break;
      case 'poof': this.noise(0.35, 0.15, 1200, now, null, 0.5); this.tone(200, 0.3, 'sine', 0.08, now, null, 800); break;
      case 'tada': this.tone(392, 0.12, 'square', 0.05, now); this.tone(523.25, 0.4, 'square', 0.05, now + 0.12); break;
      case 'roar': this.roar({ small: 420, medium: 220, large: 140, huge: 85 }[arg] ?? 200, arg === 'huge' ? 1.0 : 0.6); break;
      case 'toot': this.tone(233, 0.25, 'square', 0.06, now + 0.6); this.tone(233, 0.35, 'square', 0.06, now + 0.95); break;
      case 'whoosh': this.tone(400, 0.6, 'sine', 0.07, now, null, 1600); break;
      case 'plink': this.tone(1568, 0.3, 'sine', 0.08); break;
      case 'hatch': this.noise(0.05, 0.1, 4000); this.tone(1800, 0.1, 'sine', 0.05, now + 0.08, null, 2400); break;
      case 'shimmer': [1046.5, 1318.5, 1568, 2093].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.03, now + i * 0.06)); break;
      case 'step': {
        const f = { explorer: 140, small: 220, medium: 110, large: 80, huge: 55 }[arg] ?? 100;
        this.tone(f, arg === 'huge' ? 0.35 : 0.12, 'sine', arg === 'explorer' ? 0.05 : 0.12, now, null, f * 0.6);
        break;
      }
      case 'zone': [392, 523.25, 659.25].forEach((f, i) => this.tone(f, 0.5, 'triangle', 0.07, now + i * 0.15)); break;
      case 'confetti': this.noise(0.15, 0.15, 2000); this.noise(1.0, 0.03, 6000, now + 0.1, null, 0.3); break;
      case 'milestone': [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.08, now + i * 0.12)); break;
      case 'space': this.tone(330, 0.3, 'sine', 0.1); this.tone(330, 0.3, 'sine', 0.04, now + 0.15); break;
      case 'other': this.tone(180, 0.3, 'sine', 0.1, now, null, 520); break;
      case 'start': [261.63, 392, 523.25, 783.99].forEach((f, i) => this.tone(f, 0.4, 'triangle', 0.1, now + i * 0.07)); break;
      case 'book': this.noise(0.12, 0.15, arg === 'open' ? 400 : 300); break;
      case 'page': this.noise(0.2, 0.08, 3500, now, null, 0.5); break;
      case 'tap': this.tone(800, 0.05, 'sine', 0.06); break;
      case 'hold': this.tone(300, 1.5, 'sine', 0.05, now, null, 900); break;
      case 'open': case 'toggle': this.tone(1200, 0.04, 'square', 0.03); break;
      case 'flyin': for (let i = 0; i < 4; i++) this.noise(0.08, 0.04, 800, now + i * 0.18); break;
      case 'splash': this.noise(0.4, 0.12, 1500, now, null, 0.4); break;
      case 'geyser': this.noise(0.8, 0.04, 5000, now, null, 0.3); break;
      case 'peep': [0, 0.15, 0.3].forEach((d) => this.tone(2200, 0.08, 'sine', 0.04, now + d, null, 2800)); break;
      case 'music': {
        if (arg === 'celebration') [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.4, 'triangle', 0.1, now + i * 0.18));
        break;
      }
    }
  }
}

/** Placeholder voice pitch: big dinosaurs sound lower, small ones higher. */
function pitchFor(id: string): number {
  const name = id.replace(/^vo_(hello|fact|hiding)_/, '');
  const size = DINOS.find((d) => d.id === name)?.size;
  if (size === 'huge') return 0.6;
  if (size === 'small') return 1.7;
  return 1.0 + ((name.length * 7) % 5) / 10;
}

export const audio = new DinoAudio();
// Dev-only handle for checking the mix from the browser console.
if (import.meta.env.DEV && typeof window !== 'undefined') (window as unknown as { __dinoAudio?: DinoAudio }).__dinoAudio = audio;
