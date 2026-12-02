// Dino Letters: the game loop.
//
// Astro walks an alphabet trail. At each stop a dinosaur hides behind a bush
// and its key glows on the on-screen keyboard (which mirrors a real one).
// Pressing that key makes the dinosaur jump out, say its letter and a fun
// fact, and drop an egg into the egg row. Every other key still gets a happy
// answer: a musical note, a letter bubble and its name, and the hidden
// dinosaur giggles. There is no way to fail, no timer and no score.

import { audio } from './audio';
import { DINOS, LETTERS, ZONES, dinoFor, zoneFor, type Dino, type Zone } from './dinos';
import { bushSVG, dinoSVG, eggSVG, explorerSVG, farLayer, nearLayer, propSVG, spriteOr, stoneSVG } from './art';

type Mode = 'trail' | 'mixed' | 'free';
type State = 'title' | 'intro' | 'hiding' | 'reveal' | 'walking' | 'free' | 'party';

interface Settings {
  mode: Mode;
  layout: 'qwerty' | 'abc';
  lower: boolean;
  fingers: boolean;
  letters: string;
  voice: boolean;
  music: boolean;
  sound: boolean;
  lock: boolean;
}

interface Progress {
  /** Letters in the order the trail visits them. */
  order: string[];
  found: string[];
}

const SETTINGS_KEY = 'dinoLetters:settings';
const PROGRESS_KEY = 'dinoLetters:progress';
const DEX_KEY = 'dinoLetters:dex';
const DEFAULTS: Settings = { mode: 'trail', layout: 'qwerty', lower: false, fingers: false, letters: '', voice: true, music: true, sound: true, lock: false };

// World geometry, in world units (the world is 600 units tall, scaled to fit).
const WORLD_H = 600;
const FIRST_X = 900;
const SPACING = 780;
const EXPLORER_GAP = 360;
const WALK_SPEED = 330; // units per second
const DINO_H: Record<Dino['size'], number> = { small: 150, medium: 200, large: 245, huge: 300 };
// Where the top of each placeholder body sits, as a fraction of its height.
const HEAD_TOP: Record<Dino['body'], number> = { sauropod: 0.06, theropod: 0.2, raptor: 0.16, ceratopsian: 0.26, armored: 0.45, plated: 0.3, hadrosaur: 0.12 };

const QWERTY = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ABC = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ'];
// Typing-tutor finger groups for QWERTY (left pinky … right pinky).
const FINGER: Record<string, number> = {
  Q: 0, A: 0, Z: 0, W: 1, S: 1, X: 1, E: 2, D: 2, C: 2, R: 3, F: 3, V: 3, T: 3, G: 3, B: 3,
  Y: 4, H: 4, N: 4, U: 4, J: 4, M: 4, I: 5, K: 5, O: 6, L: 6, P: 7,
};

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const pick = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const hue = (letter: string) => `hsl(${Math.round((LETTERS.indexOf(letter) * 360) / 26)} 75% 58%)`;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null && raw !== '' ? { ...fallback, ...(JSON.parse(raw) as Partial<T>) } : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode: play on without saving */
  }
}

class Game {
  settings: Settings = load(SETTINGS_KEY, DEFAULTS);
  progress: Progress = { order: [], found: [] };
  state: State = 'title';

  // DOM
  root = $('dw');
  stage = $('stage');
  world = $('world');
  fx = $('fx');
  kb = $('kb');
  eggs = $('eggs');
  prompt = $('prompt');
  banner = $('banner');
  sky = $('sky');
  far = $('far');
  near = $('near');
  explorer!: HTMLElement;
  spots = new Map<string, HTMLElement>();
  keys = new Map<string, HTMLElement>();

  // Motion
  scale = 1;
  cam = 0;
  explorerX = FIRST_X - EXPLORER_GAP - 500;
  walkFrom = 0;
  walkTo = 0;
  walkStart = 0;
  walkDur = 0;
  lastStep = 0;
  zone: Zone = ZONES[0];

  // Turn state
  index = 0;
  misses = 0;
  otherKeys = 0;
  saidSpace = false;
  lastPraise = -1;
  idleTimer = 0;
  idleWait = 8000;
  repromptTimer = 0;
  freeX = 0;
  freeOnStage: HTMLElement[] = [];
  dexTimer = 0;
  freePromptTimer = 0;
  titleTimer = 0;
  sessionGen = 0;

  // ── Setup ──────────────────────────────────────────────────────────────
  init(): void {
    audio.settings = { sound: this.settings.sound, music: this.settings.music, voice: this.settings.voice };
    this.loadProgress();
    this.buildTitle();
    this.buildKeyboard();
    this.buildWorld();
    this.buildEggs();
    this.setZone(this.zoneAt(0), true);
    this.bindInput();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    requestAnimationFrame((t) => this.frame(t));
    this.prompt.classList.remove('show');
  }

  letters(): string[] {
    const only = [...new Set(this.settings.letters.toUpperCase().replace(/[^A-Z]/g, '').split(''))];
    return only.length ? LETTERS.filter((l) => only.includes(l)) : [...LETTERS];
  }

  loadProgress(): void {
    const p = load<Progress>(PROGRESS_KEY, { order: [], found: [] });
    const want = this.letters();
    const sameSet = p.order.length === want.length && want.every((l) => p.order.includes(l));
    const orderOk = this.settings.mode !== 'trail' || p.order.join('') === want.join('');
    if (sameSet && orderOk && p.found.length < p.order.length) {
      this.progress = p;
    } else {
      this.progress = { order: this.newOrder(), found: [] };
      save(PROGRESS_KEY, this.progress);
    }
    this.index = this.progress.order.findIndex((l) => !this.progress.found.includes(l));
    if (this.index < 0) this.index = 0;
  }

  newOrder(): string[] {
    const ls = this.letters();
    if (this.settings.mode !== 'mixed') return ls;
    for (let i = ls.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ls[i], ls[j]] = [ls[j], ls[i]];
    }
    return ls;
  }

  zoneAt(i: number): Zone {
    const order = this.progress.order;
    i = Math.max(0, i);
    if (this.settings.mode === 'trail' && order.length === 26) return zoneFor(dinoFor(order[Math.min(i, 25)]).zone);
    const n = Math.max(1, order.length);
    return ZONES[Math.min(4, Math.floor((Math.min(i, n - 1) * 5) / n))];
  }

  stationX(i: number): number {
    return FIRST_X + i * SPACING;
  }

  buildTitle(): void {
    document.querySelectorAll<HTMLElement>('.logo span').forEach((s, i) => {
      s.style.setProperty('--c', hue(LETTERS[(i * 5) % 26]));
      s.style.setProperty('--i', String(i));
    });
    const td = $('titleDinos');
    td.innerHTML = ['T', 'B', 'S', 'P'].map((l, i) => `<div class="td" style="animation-delay:${i * 0.3}s">${dinoSVG(dinoFor(l))}</div>`).join('');
    const cap = document.querySelector('.press-cap') as HTMLElement;
    let i = 0;
    const cycle = () => {
      cap.textContent = this.cased(LETTERS[i++ % 26]);
    };
    cycle();
    this.titleTimer = window.setInterval(cycle, 1200);
  }

  cased(l: string): string {
    return this.settings.lower ? l.toLowerCase() : l;
  }

  buildKeyboard(): void {
    const rows = this.settings.layout === 'abc' ? ABC : QWERTY;
    this.kb.innerHTML = '';
    this.keys.clear();
    for (const row of rows) {
      const r = document.createElement('div');
      r.className = 'kb-row';
      for (const l of row) {
        const k = document.createElement('button');
        k.type = 'button';
        k.className = 'key';
        if (this.settings.layout === 'qwerty' && (l === 'F' || l === 'J')) k.classList.add('bump');
        if (this.settings.fingers && this.settings.layout === 'qwerty') k.classList.add(`f${FINGER[l]}`);
        k.dataset.letter = l;
        k.textContent = this.cased(l);
        k.setAttribute('aria-label', l);
        k.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          this.unlock();
          this.press(l);
        });
        r.appendChild(k);
        this.keys.set(l, k);
      }
      // QWERTY stagger, like a real keyboard.
      if (this.settings.layout === 'qwerty') r.style.marginLeft = `calc(var(--kw) * ${[0, 0.5, 1.4][rows.indexOf(row)]})`;
      this.kb.appendChild(r);
    }
    const sr = document.createElement('div');
    sr.className = 'kb-row';
    const space = document.createElement('button');
    space.type = 'button';
    space.className = 'key space';
    space.setAttribute('aria-label', 'Space bar: hear it again');
    space.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h8l10-8v28l-10-8H8z" fill="currentColor"/><path d="M32 16q6 8 0 16M37 11q10 13 0 26" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
    space.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.unlock();
      this.pressSpace();
    });
    sr.appendChild(space);
    this.kb.appendChild(sr);
    this.keys.set(' ', space);
    if (this.state === 'hiding') this.setTarget(this.target());
  }

  buildWorld(): void {
    this.world.innerHTML = '';
    this.spots.clear();
    const order = this.progress.order;
    const n = order.length;
    const end = this.stationX(n) + 1200;
    // Ground, one segment per zone, with the trail on top.
    let segStart = -2000;
    for (let i = 0; i <= n; i++) {
      const zNow = this.zoneAt(i - 1), zNext = this.zoneAt(i);
      if (i === n || (i > 0 && zNow.id !== zNext.id)) {
        const segEnd = i === n ? end + 4000 : this.stationX(i) - SPACING / 2;
        this.addGround(segStart, segEnd, i === 0 ? zNext : zNow);
        if (i < n) this.addGate(segEnd);
        segStart = segEnd;
      }
    }
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = '-2000px';
    trail.style.width = `${end + 6000}px`;
    this.world.appendChild(trail);

    // Props between stations (seeded, so the trail looks the same each visit).
    let seed = 7;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let x = -1500; x < end + 3000; x += 170 + rand() * 220) {
      const i = Math.round((x - FIRST_X) / SPACING);
      const z = this.zoneAt(Math.max(0, Math.min(n - 1, i)));
      const nearStation = Math.abs(x - this.stationX(i)) < 210 || Math.abs(x - (this.stationX(i) - EXPLORER_GAP)) < 90;
      if (nearStation) continue;
      const p = document.createElement('div');
      p.className = rand() < 0.3 ? 'prop front' : 'prop';
      p.style.left = `${x}px`;
      p.innerHTML = propSVG(z, Math.floor(rand() * 1000));
      this.world.appendChild(p);
    }

    // Stations: a letter stone, a bush and a dinosaur behind it.
    order.forEach((l, i) => {
      const d = dinoFor(l);
      const x = this.stationX(i);
      const z = this.zoneAt(i);
      const stone = document.createElement('div');
      stone.className = 'stone';
      stone.innerHTML = stoneSVG(this.cased(l));
      stone.dataset.letter = l;

      const h = DINO_H[d.size];
      const w = h * 1.25;
      const spot = document.createElement('div');
      spot.className = 'spot';
      spot.style.left = `${x - w / 2}px`;
      spot.style.width = `${w}px`;
      spot.style.height = `${h}px`;
      spot.dataset.letter = l;
      // The bush covers the lower part; slide the dinosaur down until only the
      // top of its head and its eyes peek over.
      const bushH = Math.max(120, h * 0.62), bushW = Math.max(190, bushH * 1.7);
      const bushTop = (h - bushH + 10) / h; // fraction from the top of the spot
      const hide = Math.max(0, bushTop - 0.2 - HEAD_TOP[d.body]) * h;
      spot.style.setProperty('--hide-y', `${hide}px`);
      spot.innerHTML =
        `<div class="dino" style="width:${w}px;height:${h}px">${spriteOr(`dino_${d.id}_sheet`, dinoSVG(d), d.name)}</div>` +
        `<div class="bush" style="width:${bushW}px;height:${bushH}px;left:${(w - bushW) / 2}px">${bushSVG(z.near)}</div>`;
      if (this.progress.found.includes(l)) {
        spot.classList.add('done');
        stone.classList.add('lit');
        (spot.querySelector('.bush') as HTMLElement).style.display = 'none';
      } else {
        spot.classList.add('hiding');
      }
      spot.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.unlock();
        this.tapDino(l);
      });
      this.world.appendChild(spot);
      stone.style.left = `${x - Math.max(w, bushW) / 2 - 40}px`;
      this.world.appendChild(stone);
      this.spots.set(l, spot);
    });

    this.explorer = document.createElement('div');
    this.explorer.className = 'explorer';
    this.explorer.innerHTML = spriteOr('astro_sheet', explorerSVG(), 'Astro');
    this.world.appendChild(this.explorer);
    this.explorerX = this.index > 0 ? this.stationX(this.index) - EXPLORER_GAP : FIRST_X - EXPLORER_GAP - 520;
    this.walkTo = this.explorerX;
  }

  addGround(from: number, to: number, z: Zone): void {
    const g = document.createElement('div');
    g.className = 'ground';
    g.style.left = `${from}px`;
    g.style.width = `${to - from}px`;
    g.style.background = z.ground;
    g.style.setProperty('--edge', z.groundEdge);
    this.world.appendChild(g);
  }

  addGate(x: number): void {
    const g = document.createElement('div');
    g.className = 'gate';
    g.style.left = `${x - 85}px`;
    g.innerHTML = `<svg viewBox="0 0 170 230" aria-hidden="true"><path d="M20,230 L20,90 Q85,-10 150,90 L150,230" stroke="#5c8f3a" stroke-width="22" fill="none" stroke-linecap="round"/><g fill="#7cc35a">${[30, 50, 85, 120, 140].map((x, i) => `<circle cx="${x}" cy="${[110, 50, 28, 50, 110][i]}" r="16"/>`).join('')}</g><g fill="#ff7aa8">${[40, 85, 130].map((x, i) => `<circle cx="${x}" cy="${[80, 26, 80][i]}" r="7"/>`).join('')}</g></svg>`;
    this.world.appendChild(g);
  }

  buildEggs(): void {
    this.eggs.innerHTML = '';
    for (const l of this.progress.order) {
      const e = document.createElement('div');
      e.className = 'egg';
      e.dataset.letter = l;
      const d = dinoFor(l);
      e.innerHTML = `<div class="egg-shell">${eggSVG()}</div><div class="egg-dino">${spriteOr(`dino_${d.id}_icon`, dinoSVG(d), d.name)}</div><span class="egg-letter">${this.cased(l)}</span>`;
      if (this.progress.found.includes(l)) e.classList.add('found');
      this.eggs.appendChild(e);
    }
    this.markNextEgg();
  }

  markNextEgg(): void {
    this.eggs.querySelectorAll('.egg').forEach((e) => e.classList.remove('next'));
    if (this.settings.mode === 'free' || this.state === 'free') return;
    this.eggs.querySelector(`.egg[data-letter="${this.target()}"]`)?.classList.add('next');
  }

  setZone(z: Zone, instant = false): void {
    const changed = z.id !== this.zone.id;
    this.zone = z;
    const fade = (host: HTMLElement, css: string, prop: 'background' | 'backgroundImage') => {
      const layer = document.createElement('div');
      layer.style[prop] = css;
      if (host === this.sky) {
        layer.className = 'sky-fade';
      }
      layer.style.opacity = instant ? '1' : '0';
      host.appendChild(layer);
      requestAnimationFrame(() => (layer.style.opacity = '1'));
      const old = [...host.children].slice(0, -1);
      setTimeout(() => old.forEach((o) => o.remove()), instant ? 0 : 1500);
    };
    fade(this.sky, `linear-gradient(${z.skyTop}, ${z.skyBottom} 70%)`, 'background');
    fade(this.far, farLayer(z), 'backgroundImage');
    fade(this.near, nearLayer(z), 'backgroundImage');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', z.skyTop);
    if (changed && !instant) audio.music(`music_${z.id}`);
  }

  resize(): void {
    // Size the keyboard tray from the window, never from its own contents.
    const vh = window.innerHeight;
    const kbH = Math.round(vh < 500 ? vh * 0.5 : Math.min(360, Math.max(150, vh * 0.38)));
    document.documentElement.style.setProperty('--kb-h', `${kbH}px`);
    const rows = this.kb.querySelectorAll('.kb-row').length || 4;
    const maxRow = this.settings.layout === 'abc' ? 9 : 11.5; // QWERTY top row plus stagger
    const kw = Math.min((window.innerWidth - 24) / (maxRow * 1.1), (kbH - 26) / (rows * 1.1 + 0.1), 110);
    document.documentElement.style.setProperty('--kw', `${Math.max(24, Math.floor(kw))}px`);
    const stageH = this.stage.clientHeight;
    this.scale = Math.max(0.35, stageH / WORLD_H);
    this.world.style.transform = `translateX(${-this.cam * this.scale}px) scale(${this.scale})`;
    const portraitPhone = window.innerWidth < window.innerHeight && window.innerWidth < 600;
    const rot = $('rotate');
    if (portraitPhone && rot.dataset.dismissed !== '1') {
      rot.hidden = false;
      rot.onclick = () => {
        rot.hidden = true;
        rot.dataset.dismissed = '1';
      };
    } else rot.hidden = true;
  }

  spot(l: string): HTMLElement {
    const el = this.spots.get(l);
    if (!el) throw new Error(`No spot for ${l}`);
    return el;
  }

  // ── Frame loop ─────────────────────────────────────────────────────────
  frame(t: number): void {
    if (this.walkDur > 0) {
      const p = Math.min(1, (t - this.walkStart) / this.walkDur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      this.explorerX = this.walkFrom + (this.walkTo - this.walkFrom) * ease;
      if (t - this.lastStep > 320 && p < 0.97) {
        this.lastStep = t;
        audio.play('sfx_footstep_explorer');
      }
      if (p >= 1) this.walkDur = 0;
    }
    const viewW = this.stage.clientWidth / this.scale;
    // Keep Astro in the left third and the next dinosaur in view.
    const want = (this.state === 'free' ? this.freeX - viewW / 2 : this.explorerX - viewW * 0.22);
    this.cam += (want - this.cam) * Math.min(1, 0.12);
    this.explorer.style.transform = `translateX(${this.explorerX}px)`;
    this.world.style.transform = `translateX(${-this.cam * this.scale}px) scale(${this.scale})`;
    const px = this.cam * this.scale;
    this.far.style.backgroundPositionX = `${-px * 0.15}px`;
    this.near.style.backgroundPositionX = `${-px * 0.45}px`;
    requestAnimationFrame((tt) => this.frame(tt));
  }

  walkTo_(x: number): Promise<void> {
    const dist = Math.abs(x - this.explorerX);
    this.walkFrom = this.explorerX;
    this.walkTo = x;
    this.walkStart = performance.now();
    this.walkDur = Math.max(600, (dist / WALK_SPEED) * 1000);
    this.explorer.classList.add('walking');
    return wait(this.walkDur).then(() => {
      this.explorer.classList.remove('walking');
    });
  }

  // ── Input ──────────────────────────────────────────────────────────────
  bindInput(): void {
    window.addEventListener('keydown', (e) => this.onKey(e), { capture: true });
    window.addEventListener('keyup', (e) => {
      const l = this.letterOf(e);
      if (l !== null) this.keys.get(l)?.classList.remove('down');
      if (e.key === ' ') this.keys.get(' ')?.classList.remove('down');
    });
    $('startBtn').addEventListener('click', () => void this.begin());
    $('title').addEventListener('pointerdown', (e) => {
      if (this.state === 'title') {
        e.preventDefault();
        void this.begin();
      }
    });
    $('speakerBtn').addEventListener('click', () => this.repeatPrompt());
    $('bookBtn').addEventListener('click', () => {
      this.unlock();
      this.openDex();
    });
    $('dexClose').addEventListener('click', () => this.closeDex());
    $('dex').addEventListener('pointerdown', (e) => {
      if (e.target === $('dex')) this.closeDex();
    });
    this.bindGrownUp();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        audio.stopVoice();
        audio.duck(true);
      } else audio.duck(false);
    });
    // Long presses and right clicks shouldn't open menus under little fingers.
    window.addEventListener('contextmenu', (e) => {
      if (!(e.target as HTMLElement).closest('.grown')) e.preventDefault();
    });
  }

  letterOf(e: KeyboardEvent): string | null {
    if (e.key && /^[a-z]$/i.test(e.key)) return e.key.toUpperCase();
    if (e.code && /^Key[A-Z]$/.test(e.code)) return e.code.slice(3);
    return null;
  }

  onKey(e: KeyboardEvent): void {
    if (!$('grown').hidden) {
      if (e.key === 'Escape') this.closeGrownUp();
      return; // let grown-ups type in the panel
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return; // leave browser shortcuts alone
    e.preventDefault();
    if (e.repeat) return; // a leaning hand shouldn't machine-gun sounds
    this.unlock();
    if (this.state === 'title') {
      void this.begin();
      return;
    }
    const l = this.letterOf(e);
    if (!$('dex').hidden) {
      if (l !== null) this.dexLetter(l);
      else if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') this.closeDex();
      return;
    }
    if (l !== null) {
      this.keys.get(l)?.classList.add('down');
      this.press(l);
    } else if (e.key === ' ' || e.key === 'Enter') {
      this.keys.get(' ')?.classList.add('down');
      this.pressSpace();
    } else {
      this.pressOther();
    }
  }

  unlock(): void {
    audio.unlock();
  }

  // ── Starting ───────────────────────────────────────────────────────────
  async begin(): Promise<void> {
    if (this.state !== 'title') return;
    clearInterval(this.titleTimer);
    this.unlock();
    if (this.settings.lock) void this.lockScreen();
    audio.play('ui_start');
    this.root.dataset.state = 'intro';
    this.state = 'intro';
    const gen = ++this.sessionGen;
    if (this.settings.mode === 'free') {
      this.startFree();
      return;
    }
    audio.music(`music_${this.zoneAt(this.index).id}`);
    const fresh = this.progress.found.length === 0;
    if (fresh) {
      this.explorer.classList.add('point');
      void audio.say('vo_intro', 3);
      await this.walkTo_(this.stationX(this.index) - EXPLORER_GAP);
      if (gen !== this.sessionGen) return;
      this.explorer.classList.remove('point');
      await this.waitVoice(9000);
    } else {
      void audio.say('vo_welcome_back', 3);
      await wait(2200);
    }
    if (gen !== this.sessionGen) return;
    this.arrive(true);
  }

  async waitVoice(max: number): Promise<void> {
    const t0 = performance.now();
    while (audio.speaking && performance.now() - t0 < max) await wait(150);
  }

  async lockScreen(): Promise<void> {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      const kbApi = (navigator as unknown as { keyboard?: { lock?: (codes?: string[]) => Promise<void> } }).keyboard;
      await kbApi?.lock?.();
    } catch {
      /* not supported or refused: keep playing */
    }
  }

  // ── The trail ──────────────────────────────────────────────────────────
  target(): string {
    return this.progress.order[this.index];
  }

  arrive(first = false): void {
    const l = this.target();
    const z = this.zoneAt(this.index);
    const newZone = z.id !== this.zone.id;
    if (newZone || first) {
      if (newZone) this.setZone(z);
      else audio.music(`music_${z.id}`);
      if (newZone) {
        this.showBanner(z.name);
        audio.play('sfx_zone_arrive');
      }
    }
    this.state = 'hiding';
    this.root.dataset.state = 'hiding';
    this.misses = 0;
    this.idleWait = 8000;
    const spot = this.spot(l);
    spot.querySelector('.bush')?.classList.add('rustle');
    setTimeout(() => spot.querySelector('.bush')?.classList.remove('rustle'), 600);
    audio.play('sfx_bush_rustle');
    this.showPrompt(l);
    this.setTarget(l);
    this.markNextEgg();
    const lines = newZone ? [`vo_zone_${z.id}`, `vo_press_${l.toLowerCase()}`] : [`vo_press_${l.toLowerCase()}`];
    void audio.sayAll(lines, 2);
    this.armIdle();
  }

  showPrompt(l: string): void {
    $('promptUp').textContent = l;
    $('promptLo').textContent = l.toLowerCase();
    this.prompt.classList.add('show');
    this.prompt.classList.remove('pulse');
    void this.prompt.offsetWidth;
    this.prompt.classList.add('pulse');
  }

  showBanner(text: string): void {
    this.banner.textContent = text;
    this.banner.classList.add('show');
    setTimeout(() => this.banner.classList.remove('show'), 2400);
  }

  setTarget(l: string | null, level = 0): void {
    this.keys.forEach((k) => {
      k.classList.remove('target', 'hint1', 'hint2');
      k.querySelector('.hand')?.remove();
    });
    if (l === null) return;
    const k = this.keys.get(l);
    if (!k) return;
    k.classList.add('target');
    if (level >= 1) k.classList.add('hint1');
    if (level >= 2) {
      k.classList.add('hint2');
      const hand = document.createElement('div');
      hand.className = 'hand';
      hand.innerHTML = '<svg viewBox="0 0 64 64"><path d="M26 58c3 0 5-2 5-5V35l3 1c3 1 6-1 6-4l4 1c3 0 5-2 5-4h3c3 0 5-2 5-5v-8C57 8 51 2 43 2H34c-5 0-9 3-11 7L14 24c-2 3 0 6 3 6 2 0 3-1 4-2l1-2v27c0 3 2 5 4 5z" fill="#f2c9a0" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round" transform="rotate(180 32 32)"/></svg>';
      k.appendChild(hand);
    }
  }

  hintLevel(): number {
    return this.misses >= 6 ? 2 : this.misses >= 3 ? 1 : 0;
  }

  armIdle(): void {
    clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      if (this.state !== 'hiding' || !$('dex').hidden) return this.armIdle();
      // Idle is a gentle nudge, not a miss.
      const l = this.target();
      const lvl = Math.max(1, this.hintLevel());
      this.setTarget(l, lvl);
      this.showPrompt(l);
      void audio.say(lvl >= 2 ? `vo_here_${l.toLowerCase()}` : `vo_find_${l.toLowerCase()}`, 2);
      this.wiggle();
      this.idleWait = Math.min(30000, this.idleWait + 6000);
      this.armIdle();
    }, this.idleWait);
  }

  press(l: string): void {
    this.otherKeys = 0;
    this.keyFx(l);
    switch (this.state) {
      case 'hiding':
        if (l === this.target()) void this.found(l);
        else this.miss(l);
        break;
      case 'free':
        this.callDino(l);
        break;
      case 'party':
        break;
      default:
        // Walking or celebrating: still a happy note, bubble and the letter's name.
        void audio.say(`vo_letter_${l.toLowerCase()}`, 1);
        if (this.progress.found.includes(l)) this.bounceDino(l);
    }
  }

  /** What every letter press does, wherever you are. */
  keyFx(l: string): void {
    audio.play(`sfx_note_${l.toLowerCase()}`);
    audio.play('sfx_letter_pop');
    const k = this.keys.get(l);
    if (k) {
      k.classList.add('down');
      setTimeout(() => k.classList.remove('down'), 160);
    }
    this.bubble(l);
  }

  bubble(l: string): void {
    const k = this.keys.get(l);
    const sr = this.stage.getBoundingClientRect();
    let x = sr.width / 2, y = sr.height - 10;
    if (k) {
      const r = k.getBoundingClientRect();
      x = r.left + r.width / 2 - sr.left;
      y = Math.min(sr.height - 30, r.top - sr.top);
    }
    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = this.cased(l);
    b.style.left = `${x}px`;
    b.style.top = `${y}px`;
    b.style.setProperty('--c', hue(l));
    b.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
    b.style.setProperty('--dy', `${-(sr.height * (0.45 + Math.random() * 0.3))}px`);
    this.fx.appendChild(b);
    const all = this.fx.querySelectorAll('.bubble');
    if (all.length > 10) all[0].remove();
    setTimeout(() => {
      b.classList.add('burst');
      audio.play('sfx_bubble_burst');
      setTimeout(() => b.remove(), 260);
    }, 1800);
  }

  miss(l: string): void {
    this.misses++;
    void audio.say(`vo_letter_${l.toLowerCase()}`, 1);
    this.wiggle();
    if (this.progress.found.includes(l)) this.bounceDino(l);
    this.setTarget(this.target(), this.hintLevel());
    this.armIdle();
    // After a pause in the key presses, gently say what to look for again.
    clearTimeout(this.repromptTimer);
    if (this.misses >= 2) {
      this.repromptTimer = window.setTimeout(() => {
        if (this.state !== 'hiding') return;
        const t = this.target().toLowerCase();
        const lvl = this.hintLevel();
        this.showPrompt(this.target());
        void audio.say(lvl >= 2 ? `vo_here_${t}` : lvl >= 1 ? `vo_find_${t}` : `vo_press_${t}`, 2);
      }, 1600);
    }
  }

  wiggle(): void {
    const spot = this.spots.get(this.target());
    if (!spot) return;
    spot.classList.remove('giggle');
    void spot.offsetWidth;
    spot.classList.add('giggle');
    audio.play('sfx_giggle_wiggle');
    if (Math.random() < 0.3) void audio.say(`vo_hiding_${dinoFor(this.target()).id}`, 0);
    setTimeout(() => spot.classList.remove('giggle'), 520);
  }

  bounceDino(l: string): void {
    const spot = this.spots.get(l);
    if (spot?.classList.contains('done') !== true) return;
    spot.classList.remove('bounce');
    void spot.offsetWidth;
    spot.classList.add('bounce');
    setTimeout(() => spot.classList.remove('bounce'), 1100);
  }

  pressSpace(): void {
    audio.play('sfx_space_bar');
    if (!this.saidSpace && this.state !== 'free') {
      this.saidSpace = true;
      void audio.say('vo_space', 2).then(() => this.repeatPrompt());
      return;
    }
    this.repeatPrompt();
  }

  pressOther(): void {
    audio.play('sfx_other_key');
    this.otherKeys++;
    const sr = this.stage.getBoundingClientRect();
    this.stars(sr.width * (0.2 + Math.random() * 0.6), sr.height * 0.9, 3);
    if (this.otherKeys === 3) void audio.say('vo_other_key', 1);
  }

  repeatPrompt(): void {
    if (this.state === 'hiding') {
      const l = this.target();
      this.showPrompt(l);
      void audio.say(`vo_press_${l.toLowerCase()}`, 2);
      this.armIdle();
    } else if (this.state === 'free') {
      void audio.say('vo_free_play', 2);
    }
  }

  async found(l: string): Promise<void> {
    this.state = 'reveal';
    this.root.dataset.state = 'reveal';
    const gen = this.sessionGen;
    clearTimeout(this.idleTimer);
    clearTimeout(this.repromptTimer);
    const d = dinoFor(l);
    const spot = this.spot(l);
    const k = this.keys.get(l);
    this.setTarget(null);
    k?.classList.add('yay');
    setTimeout(() => k?.classList.remove('yay'), 1400);
    this.prompt.classList.remove('show');
    audio.stopVoice();
    audio.play('sfx_correct');
    audio.play('sfx_bush_poof');
    spot.classList.remove('hiding', 'giggle');
    spot.classList.add('found');
    this.explorer.classList.add('cheer');
    const sr = spot.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
    const cx = sr.left + sr.width / 2 - st.left, cy = sr.top + sr.height * 0.3 - st.top;
    this.confetti(cx, cy, 26);
    this.stars(cx, cy, 6);
    await wait(650);
    audio.play('sfx_reveal_tada');
    audio.play(`sfx_roar_${d.size}`);
    if (d.size === 'huge') this.shake();
    if (d.id === 'parasaurolophus') audio.play('sfx_toot');
    if (d.zone === 'river_delta' && this.settings.mode === 'trail') audio.play('sfx_splash');
    this.progress.found.push(l);
    save(PROGRESS_KEY, this.progress);
    this.recordDex(l);
    this.flyEgg(l, cx, cy);
    const stone = this.world.querySelector(`.stone[data-letter="${l}"]`);
    stone?.classList.add('lit');
    audio.play('sfx_stone_light');
    await wait(500);
    let p = Math.floor(Math.random() * 6);
    if (p === this.lastPraise) p = (p + 1) % 6;
    this.lastPraise = p;
    await audio.sayAll([`vo_praise_${p + 1}`, `vo_isfor_${l.toLowerCase()}`, `vo_fact_${d.id}`], 3);
    if (gen !== this.sessionGen) return;
    this.explorer.classList.remove('cheer');
    spot.classList.remove('found');
    spot.classList.add('done');
    (spot.querySelector('.bush') as HTMLElement).style.display = 'none';
    const count = this.progress.found.length;
    if (count === this.progress.order.length) {
      void this.party();
      return;
    }
    if (count % 5 === 0 && this.progress.order.length >= 10) {
      audio.play('sfx_milestone');
      this.confetti(st.width / 2, st.height * 0.3, 40);
      if (count <= 20) await audio.say(`vo_milestone_${count}`, 3);
    }
    if (gen !== this.sessionGen) return;
    this.index = this.progress.order.findIndex((x) => !this.progress.found.includes(x));
    this.state = 'walking';
    this.root.dataset.state = 'walking';
    this.markNextEgg();
    void audio.say(`vo_go_${1 + Math.floor(Math.random() * 4)}`, 2);
    await this.walkTo_(this.stationX(this.index) - EXPLORER_GAP);
    if (gen !== this.sessionGen) return;
    this.arrive();
  }

  flyEgg(l: string, x: number, y: number): void {
    const slot = this.eggs.querySelector<HTMLElement>(`.egg[data-letter="${l}"]`);
    if (!slot) return;
    const st = this.stage.getBoundingClientRect();
    const r = slot.getBoundingClientRect();
    const egg = document.createElement('div');
    egg.className = 'flying-egg';
    egg.innerHTML = eggSVG('#fff3c4', '#ffcf3f');
    egg.style.left = `${x}px`;
    egg.style.top = `${y}px`;
    this.fx.appendChild(egg);
    audio.play('sfx_egg_fly');
    requestAnimationFrame(() => {
      egg.style.transform = `translate(${r.left + r.width / 2 - st.left - x}px, ${r.top + r.height / 2 - st.top - y}px) scale(.6)`;
    });
    setTimeout(() => {
      egg.remove();
      audio.play('sfx_egg_land');
      slot.classList.add('found');
      slot.classList.remove('next');
      audio.play('sfx_egg_hatch');
      $('bookBtn').classList.add('sparkle');
      setTimeout(() => $('bookBtn').classList.remove('sparkle'), 1600);
    }, 1050);
  }

  confetti(x: number, y: number, n: number): void {
    audio.play('sfx_confetti');
    const colors = ['#ff7aa8', '#ffd166', '#06d6a0', '#4cc9f0', '#b48ae6', '#ff9f1c'];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('div');
      c.className = 'confetto';
      c.style.left = `${x}px`;
      c.style.top = `${y}px`;
      c.style.background = pick(colors);
      const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 220;
      c.style.setProperty('--dx', `${Math.cos(a) * r}px`);
      c.style.setProperty('--dy', `${Math.sin(a) * r + 120}px`);
      c.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
      this.fx.appendChild(c);
      setTimeout(() => c.remove(), 1700);
    }
  }

  stars(x: number, y: number, n: number): void {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('div');
      s.className = 'star';
      s.textContent = pick(['⭐', '✨', '💛', '🌟']);
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, r = 60 + Math.random() * 120;
      s.style.setProperty('--dx', `${Math.cos(a) * r}px`);
      s.style.setProperty('--dy', `${Math.sin(a) * r}px`);
      s.style.setProperty('--r', `${Math.random() * 90 - 45}deg`);
      this.fx.appendChild(s);
      setTimeout(() => s.remove(), 1050);
    }
  }

  shake(): void {
    this.stage.classList.remove('shake');
    void this.stage.offsetWidth;
    this.stage.classList.add('shake');
    audio.play('sfx_footstep_huge');
  }

  tapDino(l: string): void {
    const d = dinoFor(l);
    if (this.state === 'hiding' && l === this.target()) {
      // Tapping the bush shows where the key is, rather than skipping the key.
      this.misses = Math.max(this.misses, 3);
      this.setTarget(l, 2);
      this.wiggle();
      void audio.say(`vo_here_${l.toLowerCase()}`, 2);
      return;
    }
    if (this.progress.found.includes(l) || this.state === 'free') {
      this.bounceDino(l);
      audio.play(`sfx_roar_${d.size}`);
      void audio.say(`vo_name_${d.id}`, 2);
    }
  }

  // ── Free play ──────────────────────────────────────────────────────────
  startFree(): void {
    this.state = 'free';
    this.root.dataset.state = 'free';
    this.setTarget(null);
    this.prompt.classList.remove('show');
    this.markNextEgg();
    // A clearing past the end of the trail.
    this.freeX = this.stationX(this.progress.order.length) + 600;
    this.explorerX = this.freeX - 560;
    this.walkTo = this.explorerX;
    this.setZone(ZONES[0]);
    audio.music('music_free_play');
    void audio.say('vo_free_play', 3);
    clearTimeout(this.idleTimer);
    const nudge = () => {
      this.idleTimer = window.setTimeout(() => {
        if (this.state === 'free' && $('dex').hidden) void audio.say('vo_free_play', 1);
        nudge();
      }, 20000);
    };
    nudge();
  }

  callDino(l: string): void {
    const d = dinoFor(l);
    clearTimeout(this.idleTimer);
    this.startFree_nudgeReset();
    // Older dinosaurs trot off to the left; keep at most three on stage.
    for (const old of this.freeOnStage) {
      const x = parseFloat(old.dataset.x ?? '0') - 270;
      old.dataset.x = String(x);
      old.style.transform = `translateX(${x}px)`;
    }
    while (this.freeOnStage.length >= 3) {
      const gone = this.freeOnStage.shift();
      if (!gone) break;
      gone.style.transform = `translateX(${parseFloat(gone.dataset.x ?? '0') - 1400}px)`;
      gone.style.opacity = '0';
      setTimeout(() => gone.remove(), 900);
    }
    const h = DINO_H[d.size], w = h * 1.25;
    const el = document.createElement('div');
    el.className = 'spot free-dino';
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.left = '0px';
    el.style.transition = 'transform .7s cubic-bezier(.3,1.2,.5,1), opacity .6s';
    const startX = this.freeX + 900;
    const endX = this.freeX - w / 2 + 260;
    el.dataset.x = String(endX);
    el.style.transform = `translateX(${startX}px)`;
    el.innerHTML = `<div class="dino" style="width:${w}px;height:${h}px">${spriteOr(`dino_${d.id}_sheet`, dinoSVG(d), d.name)}</div>`;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.play(`sfx_roar_${d.size}`);
      void audio.say(`vo_name_${d.id}`, 2);
    });
    this.world.appendChild(el);
    this.freeOnStage.push(el);
    audio.play(`sfx_footstep_${d.size}`);
    requestAnimationFrame(() => requestAnimationFrame(() => (el.style.transform = `translateX(${endX}px)`)));
    setTimeout(() => {
      el.classList.add('bounce');
      audio.play(`sfx_roar_${d.size}`);
      if (d.size === 'huge') this.shake();
      if (d.id === 'parasaurolophus') audio.play('sfx_toot');
      const r = el.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
      this.stars(r.left + r.width / 2 - st.left, r.top - st.top + 20, 4);
    }, 650);
    // In Free Play the card only flashes, so it never hides a dinosaur's head.
    this.showPrompt(l);
    clearTimeout(this.freePromptTimer);
    this.freePromptTimer = window.setTimeout(() => this.prompt.classList.remove('show'), 1800);
    void audio.sayAll([`vo_isfor_${l.toLowerCase()}`, `vo_fact_${d.id}`], 2);
  }

  startFree_nudgeReset(): void {
    clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      if (this.state === 'free') void audio.say('vo_free_play', 1);
      this.startFree_nudgeReset();
    }, 20000);
  }

  // ── The finale ─────────────────────────────────────────────────────────
  async party(): Promise<void> {
    this.state = 'party';
    this.root.dataset.state = 'party';
    const gen = this.sessionGen;
    this.setTarget(null);
    audio.music('');
    audio.play('music_celebration');
    const party = $('party');
    party.innerHTML = this.progress.order
      .map((l, i) => `<div class="pd" style="--i:${i}">${dinoSVG(dinoFor(l))}<b>${this.cased(l)}</b></div>`)
      .join('');
    party.hidden = false;
    const st = this.stage.getBoundingClientRect();
    for (let i = 0; i < 4; i++) setTimeout(() => this.confetti(st.width * (0.2 + i * 0.2), st.height * 0.3, 40), i * 400);
    audio.play('sfx_chick_peep');
    this.explorer.classList.add('cheer');
    await audio.say('vo_all_found', 3);
    await wait(2500);
    if (gen !== this.sessionGen) return;
    party.hidden = true;
    this.explorer.classList.remove('cheer');
    // Next time the trail starts over; for now, every letter calls a friend.
    this.progress = { order: this.newOrder(), found: [] };
    save(PROGRESS_KEY, this.progress);
    this.startFree();
  }

  // ── Dinodex ────────────────────────────────────────────────────────────
  openDex(): void {
    const dex = $('dex');
    if (!dex.hidden) return;
    audio.play('ui_dinodex_open');
    audio.duck(true);
    const grid = $('dexGrid');
    const found = new Set(this.allFound());
    grid.innerHTML = DINOS.map((d) => {
      const ok = found.has(d.letter);
      return `<button type="button" class="dex-slot ${ok ? 'found' : 'locked'}" data-letter="${d.letter}" aria-label="${ok ? d.name : `${d.letter}, still hiding`}"><div class="mini">${spriteOr(`dino_${d.id}_card`, dinoSVG(d), '')}</div><b>${this.cased(d.letter)}</b></button>`;
    }).join('');
    grid.querySelectorAll<HTMLElement>('.dex-slot').forEach((b) =>
      b.addEventListener('click', () => this.dexLetter(b.dataset.letter ?? 'A')),
    );
    $('dexCard').hidden = true;
    dex.hidden = false;
    void audio.say(found.size ? 'vo_dinodex_open' : 'vo_dinodex_empty', 2);
    this.armDexTimer();
  }

  /** Every dinosaur ever found. The book keeps them across trails and resets. */
  allFound(): string[] {
    let ever: string[] = [];
    try {
      ever = JSON.parse(localStorage.getItem(DEX_KEY) ?? '[]') as string[];
    } catch {
      /* ignore */
    }
    return [...new Set([...ever, ...this.progress.found])];
  }

  /** Save a find to the book the moment it happens, not when the book opens. */
  recordDex(l: string): void {
    save(DEX_KEY, [...new Set([...this.allFound(), l])]);
  }

  armDexTimer(): void {
    clearTimeout(this.dexTimer);
    this.dexTimer = window.setTimeout(() => this.closeDex(), 30000);
  }

  dexLetter(l: string): void {
    this.armDexTimer();
    audio.play(`sfx_note_${l.toLowerCase()}`);
    const d = dinoFor(l);
    const card = $('dexCard');
    $('dexGrid').querySelectorAll('.dex-slot').forEach((s) => s.classList.toggle('lit', (s as HTMLElement).dataset.letter === l));
    if (!this.allFound().includes(l)) {
      card.hidden = true;
      void audio.sayAll([`vo_letter_${l.toLowerCase()}`, 'vo_dinodex_locked'], 2);
      return;
    }
    audio.play('ui_page_turn');
    card.innerHTML = `<div class="big-letter">${l}<span style="color:#6b6b7a;font-size:.7em"> ${l.toLowerCase()}</span></div><div class="big-dino">${spriteOr(`dino_${d.id}_card`, dinoSVG(d), d.name)}</div><div class="name">${d.name}</div><div class="sayit">${d.sayIt}</div><div class="fact">“${d.fact}”</div>`;
    card.hidden = false;
    card.onclick = () => {
      card.hidden = true;
      audio.play('ui_page_turn');
    };
    void audio.sayAll([`vo_isfor_${l.toLowerCase()}`, `vo_fact_${d.id}`], 2);
  }

  closeDex(): void {
    const dex = $('dex');
    if (dex.hidden) return;
    clearTimeout(this.dexTimer);
    dex.hidden = true;
    audio.play('ui_dinodex_close');
    audio.duck(false);
    audio.stopVoice();
    if (this.state === 'hiding') this.repeatPrompt();
  }

  // ── Grown-ups ──────────────────────────────────────────────────────────
  bindGrownUp(): void {
    const btn = $('grownBtn');
    let timer = 0;
    const cancel = () => {
      clearTimeout(timer);
      btn.classList.remove('holding');
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.unlock();
      btn.classList.add('holding');
      audio.play('ui_grownup_hold');
      timer = window.setTimeout(() => {
        cancel();
        this.openGrownUp();
      }, 1500);
    });
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('pointercancel', cancel);
    // Keyboard users: Enter on the focused button opens it straight away.
    btn.addEventListener('click', (e) => {
      if ((e as MouseEvent).detail === 0) this.openGrownUp();
    });

    const form = $<HTMLFormElement>('grownForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.closeGrownUp();
    });
    form.addEventListener('change', () => audio.play('ui_toggle'));
    $('restartBtn').addEventListener('click', () => {
      this.progress = { order: [], found: [] };
      save(PROGRESS_KEY, this.progress);
      this.readForm();
      this.closeGrownUp(true);
    });
    $('fullBtn').addEventListener('click', () => void this.lockScreen());
  }

  openGrownUp(): void {
    audio.play('ui_grownup_open');
    audio.stopVoice();
    const f = $<HTMLFormElement>('grownForm');
    const s = this.settings;
    (f.querySelector(`input[name="mode"][value="${s.mode}"]`) as HTMLInputElement).checked = true;
    (f.querySelector(`input[name="layout"][value="${s.layout}"]`) as HTMLInputElement).checked = true;
    for (const k of ['lower', 'fingers', 'voice', 'music', 'sound', 'lock'] as const) (f.elements.namedItem(k) as HTMLInputElement).checked = s[k];
    (f.elements.namedItem('letters') as HTMLInputElement).value = s.letters;
    $('grown').hidden = false;
    clearTimeout(this.idleTimer);
  }

  readForm(): void {
    const f = $<HTMLFormElement>('grownForm');
    const fd = new FormData(f);
    this.settings = {
      mode: (fd.get('mode') as Mode) ?? 'trail',
      layout: (fd.get('layout') as 'qwerty' | 'abc') ?? 'qwerty',
      lower: fd.has('lower'),
      fingers: fd.has('fingers'),
      letters: String(fd.get('letters') ?? '').toUpperCase().replace(/[^A-Z]/g, ''),
      voice: fd.has('voice'),
      music: fd.has('music'),
      sound: fd.has('sound'),
      lock: fd.has('lock'),
    };
    save(SETTINGS_KEY, this.settings);
  }

  closeGrownUp(forceRestart = false): void {
    const before = JSON.stringify(this.settings);
    if (!forceRestart) this.readForm();
    const now = this.settings;
    const prev = JSON.parse(before) as Settings;
    $('grown').hidden = true;
    audio.settings = { sound: now.sound, music: now.music, voice: now.voice };
    audio.refreshMusic();
    const needsRestart = forceRestart || prev.mode !== now.mode || prev.letters !== now.letters;
    if (prev.layout !== now.layout || prev.lower !== now.lower || prev.fingers !== now.fingers) {
      this.buildKeyboard();
      this.resize();
    }
    if (needsRestart) {
      this.restart();
      return;
    }
    if (prev.lower !== now.lower) {
      this.buildEggs();
      this.world.querySelectorAll<HTMLElement>('.stone').forEach((s) => (s.innerHTML = stoneSVG(this.cased(s.dataset.letter ?? ''))));
    }
    if (this.state === 'hiding') {
      this.setTarget(this.target(), this.hintLevel());
      this.armIdle();
    }
  }

  restart(): void {
    this.sessionGen++;
    clearTimeout(this.idleTimer);
    clearTimeout(this.repromptTimer);
    audio.stopVoice();
    this.freeOnStage = [];
    this.loadProgress();
    this.buildWorld();
    this.buildEggs();
    this.setZone(this.zoneAt(this.index), true);
    this.cam = this.explorerX - 200;
    $('party').hidden = true;
    this.prompt.classList.remove('show');
    this.setTarget(null);
    if (this.state === 'title') return;
    this.state = 'title';
    void this.begin();
  }
}

export function start(): void {
  const g = new Game();
  g.init();
  (window as unknown as { __dino?: Game }).__dino = g;
}
