// Dino Letters: the game loop.
//
// Astro walks an alphabet trail. At each stop a dinosaur hides behind a bush
// and its key glows on the on-screen keyboard (which mirrors a real one).
// Pressing that key makes the dinosaur jump out, say its letter and a fun
// fact, and drop an egg into the egg row. Every other key still gets a happy
// answer: a musical note, a letter bubble and its name, and the hidden
// dinosaur giggles. There is no way to fail, no timer and no score.

import { bushSVG, dinoSVG, eggSVG, farLayer, gateSVG, handSVG, nearLayer, propSVG, speakerSVG, spriteOr, stoneSVG } from './art';
import { audio } from './audio';
import { ZONES, dinoFor, zoneFor, type Dino, type Zone } from './dinos';
import { Dinodex } from './dinodex';
import { byId, replay } from './dom';
import { Effects, type Point } from './effects';
import { FreePlay } from './free-play';
import { burst, cellStyle, dinoHTML, has, meta, play, sheetHTML, url } from './sheets';
import { DELIVERED, SPRITE_BASE } from './sprites';
import { portrait } from './portrait';
import { GrownUpPanel, loadSettings, lockScreen, type Settings } from './grown-up';
import { alphabet, lang, setLang, words, zoneName } from './language';
import { loadObject, save } from './storage';

type State = 'title' | 'intro' | 'hiding' | 'reveal' | 'walking' | 'free' | 'party';

interface Progress {
  /** Letters in the order the trail visits them. */
  order: string[];
  found: string[];
}

/** Each language keeps its own trail, so switching never loses a child's place. */
const progressKey = (): string => (lang() === 'es' ? 'dinoLetters:progress:es' : 'dinoLetters:progress');

// World geometry, in world units (the world is 600 units tall, scaled to fit).
const WORLD_H = 600;
const FIRST_X = 900;
const SPACING = 780;
const EXPLORER_GAP = 360;
/** Width over which one zone's ground fades into the next. */
const GROUND_BLEND = 420;
/** Height of the plant clusters that cover a zone seam. */
const SEAM_H = 250;
const WALK_SPEED = 330; // units per second
/**
 * Rough real standing height of each dinosaur in metres, head to toe, in the pose the sheets
 * draw (sauropods with necks up). The explorer counts as about 1 m tall.
 */
const REAL_M: Record<string, number> = {
  juravenator: 0.5, velociraptor: 0.6, oviraptor: 0.9, zuniceratops: 1.3, kentrosaurus: 1.5, nodosaurus: 1.5,
  ankylosaurus: 1.7, fukuiraptor: 1.8, gallimimus: 1.9, utahraptor: 2, xenoceratops: 2, ceratosaurus: 2.5,
  maiasaura: 2.5, qianzhousaurus: 2.5, rajasaurus: 2.5, wuerhosaurus: 2.5, hadrosaurus: 3, yutyrannus: 3,
  edmontosaurus: 3.5, iguanodon: 3.5, lambeosaurus: 3.5, parasaurolophus: 3.5, stegosaurus: 4, tyrannosaurus: 4,
  diplodocus: 5, brachiosaurus: 12,
};
/** On-screen height of the explorer's art, which stands in for 1 m. */
const EXPLORER_PX = 120;
/**
 * Height of a dinosaur's box in world pixels. Sizes keep their real order and are compressed
 * (height^0.55) so the tiny raptors stay findable and Brachiosaurus still fits the screen.
 * The sheets pad their cells differently, so the box is grown until the drawn dinosaur
 * itself (not its cell) reaches that height.
 */
function dinoH(d: Dino): number {
  const shown = EXPLORER_PX * Math.pow(REAL_M[d.id] ?? 2, 0.55);
  const m = meta(`dino_${d.id}_sheet`);
  const drawn = m ? 1 - (m.top ?? 0) - (m.foot ?? 0) : 1;
  return Math.round(shown / drawn);
}
// Where the top of each placeholder body sits, as a fraction of its height.
const HEAD_TOP: Record<Dino['body'], number> = { sauropod: 0.06, theropod: 0.2, raptor: 0.16, ceratopsian: 0.26, armored: 0.45, plated: 0.3, hadrosaur: 0.12 };

const QWERTY = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const ABC = ['ABCDEFGHI', 'JKLMNOPQR', 'STUVWXYZ'];
// Spanish keyboards put Ñ where US ones have the semicolon key, so the game does too.
const QWERTY_ES = ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'];
const ABC_ES = ['ABCDEFGHI', 'JKLMNÑOPQ', 'RSTUVWXYZ'];
// Typing-tutor finger groups for QWERTY (left pinky … right pinky).
const FINGER: Record<string, number> = {
  Q: 0, A: 0, Z: 0, W: 1, S: 1, X: 1, E: 2, D: 2, C: 2, R: 3, F: 3, V: 3, T: 3, G: 3, B: 3,
  Y: 4, H: 4, N: 4, U: 4, J: 4, M: 4, I: 5, K: 5, O: 6, L: 6, P: 7,
};

// Camera follow: the share of the gap closed each 60 fps frame.
const CAMERA_FOLLOW = 0.12;

/** Thrown at a scene's next step once a restart has made it stale. */
const CANCELLED = Symbol('cancelled');
type Step = <T>(p: Promise<T>) => Promise<T>;

const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const hue = (letter: string): string => `hsl(${Math.round((alphabet().indexOf(letter) * 360) / alphabet().length)} 75% 58%)`;

class Game {
  settings: Settings = loadSettings();
  progress: Progress = { order: [], found: [] };
  state: State = 'title';
  lastGiggleKenzo = false;

  // DOM
  root = byId('dw');
  stage = byId('stage');
  world = byId('world');
  kb = byId('kb');
  eggs = byId('eggs');
  prompt = byId('prompt');
  banner = byId('banner');
  sky = byId('sky');
  far = byId('far');
  near = byId('near');
  fore = byId('fore');
  flyer = byId('flyer');
  explorer!: HTMLElement;
  spots = new Map<string, HTMLElement>();
  keys = new Map<string, HTMLElement>();

  // Parts
  fx = new Effects(this.stage, byId('fx'));
  dex = new Dinodex({
    cased: (l) => this.cased(l),
    foundOnTrail: () => this.progress.found,
    onClose: () => {
      if (this.state === 'hiding') this.repeatPrompt();
    },
  });
  grownUp = new GrownUpPanel({
    current: () => this.settings,
    onOpen: () => clearTimeout(this.idleTimer),
    onClose: (settings, restart) => this.applySettings(settings, restart),
  });
  free = new FreePlay(this.world, this.fx, {
    height: (d) => dinoH(d),
    roar: (d) => this.roar(d),
    showPrompt: (l) => this.showPrompt(l),
    hidePrompt: () => this.prompt.classList.remove('show'),
    canNudge: () => this.state === 'free' && !this.dex.isOpen && !this.grownUp.isOpen,
  });

  // Motion
  scale = 1;
  cam = 0;
  lastFrame = 0;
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
  titleTimer = 0;
  sessionGen = 0;

  // ── Setup ──────────────────────────────────────────────────────────────
  init(): void {
    setLang(this.settings.lang);
    this.applyAudioSettings();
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
    const only = [...new Set(this.settings.letters.toUpperCase().replace(/[^A-ZÑ]/g, '').split(''))];
    return only.length ? alphabet().filter((l) => only.includes(l)) : [...alphabet()];
  }

  loadProgress(): void {
    const p = loadObject<Progress>(progressKey(), { order: [], found: [] });
    const want = this.letters();
    const sameSet = p.order.length === want.length && want.every((l) => p.order.includes(l));
    const orderOk = this.settings.mode !== 'trail' || p.order.join('') === want.join('');
    if (sameSet && orderOk && p.found.length < p.order.length) {
      this.progress = p;
    } else {
      this.progress = { order: this.newOrder(), found: [] };
      save(progressKey(), this.progress);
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
    if (this.settings.mode === 'trail' && order.length === alphabet().length) return zoneFor(dinoFor(order[Math.min(i, order.length - 1)]).zone);
    // Any other trail is split evenly across the zones.
    const n = Math.max(1, order.length);
    return ZONES[Math.min(ZONES.length - 1, Math.floor((Math.min(i, n - 1) * ZONES.length) / n))];
  }

  stationX(i: number): number {
    return FIRST_X + i * SPACING;
  }

  buildTitle(): void {
    if (has('ui_logo')) {
      const logo = document.querySelector('.logo');
      if (logo) logo.innerHTML = `<img class="logo-art" src="${SPRITE_BASE}${DELIVERED.ui_logo}" alt="" draggable="false">`;
    }
    if (has('pterosaur_flyby')) byId('ptero').innerHTML = sheetHTML('pterosaur_flyby', 'flap');
    // Wing flaps each time the pterosaur crosses the sky, once the game is under way.
    const flyIn = () => this.state !== 'title' && audio.play('sfx_fly_in');
    byId('ptero').addEventListener('animationstart', flyIn);
    byId('ptero').addEventListener('animationiteration', flyIn);
    // Zone life: geyser puffs on Volcano Ridge, chicks peeping in Canyon Nest.
    window.setInterval(() => {
      if (this.state === 'title' || this.state === 'party' || document.hidden || Math.random() < 0.5) return;
      if (this.zone.id === 'volcano_ridge') audio.play('sfx_geyser');
      else if (this.zone.id === 'canyon_nest') audio.play('sfx_chick_peep');
    }, 7000);
    if (has('ui_rotate_hint')) {
      const rot = byId('rotate');
      rot.querySelector('svg')?.remove();
      rot.insertAdjacentHTML('afterbegin', sheetHTML('ui_rotate_hint', 'turn', 'rotate-art'));
    }
    document.querySelectorAll<HTMLElement>('.logo span').forEach((s, i) => {
      s.style.setProperty('--c', hue(alphabet()[(i * 5) % alphabet().length]));
      s.style.setProperty('--i', String(i));
    });
    // The title is a live Sunny Meadow scene: its layers, corners and butterfly,
    // with HD Astro waving on the path and two meadow dinosaurs.
    const title = byId('title');
    const m = (k: string) => (has(`meadow_${k}`) ? url(`meadow_${k}`) : 'none');
    const pal = (l: string, at: number) => {
      const d = dinoFor(l);
      const h = dinoH(d);
      return `<div class="title-dino" style="left:${at}%;width:${h * 1.25}px;height:${h}px;margin-left:${-h * 0.625}px">${dinoHTML(d, h * 1.25, h)}</div>`;
    };
    title.insertAdjacentHTML('afterbegin', `<div class="title-scene" aria-hidden="true">
      <div class="ts-sky" style="background:${m('sky')} center / cover no-repeat"></div>
      <div class="ts-far" style="background-image:${m('far')}"></div>
      <div class="ts-near" style="background-image:${m('near')}"></div>
      <div class="ts-ground" style="background-image:${m('ground')}"></div>
      ${pal('A', 66)}${pal('B', 84)}
      <div class="title-astro"><div class="astro-sheet" style="background-image:url(${SPRITE_BASE}${DELIVERED.astro_sheet})"></div></div>
      <div class="flyer">${has('meadow_flyer') ? sheetHTML('meadow_flyer', 'flap') : ''}</div>
      <div class="ts-fore" style="background:${m('fore_left')} left bottom / auto 100% no-repeat, ${m('fore_right')} right bottom / auto 100% no-repeat"></div>
    </div>`);
    this.fitTitleScene();
    const td = byId('titleDinos');
    td.innerHTML = ['T', 'B', 'S', 'P'].map((l, i) => `<div class="td" style="animation-delay:${i * 0.3}s">${this.titleDino(dinoFor(l))}</div>`).join('');
    const cap = document.querySelector('.press-cap') as HTMLElement;
    let i = 0;
    const cycle = () => {
      cap.textContent = this.cased(alphabet()[i++ % alphabet().length]);
    };
    cycle();
    // Say the title line on load and every 20 s, whenever the browser already allows sound.
    let n = 0;
    this.titleTimer = window.setInterval(() => {
      cycle();
      if (n++ % 17 === 1 && audio.running && this.state === 'title') void audio.say('vo_title', 2);
    }, 1200);
    audio.unlock();
  }

  /** Size Astro and the dinosaurs to the title height. */
  fitTitleScene(): void {
    const scene = document.querySelector<HTMLElement>('.title-scene');
    if (!scene) return;
    const title = byId('title');
    scene.style.setProperty('--astro-k', String(Math.min(title.clientHeight * 0.22, title.clientWidth * 0.2) / 126));
  }

  /** The title's hills and trees sway gently, so the scene feels alive without walking. */
  swayTitle(t: number): void {
    const s = t / 1000;
    const far = document.querySelector<HTMLElement>('.ts-far');
    const near = document.querySelector<HTMLElement>('.ts-near');
    if (far) far.style.backgroundPositionX = `${-s * 4}px`;
    if (near) near.style.backgroundPositionX = `${Math.sin(s / 6) * 30 - 200}px`;
  }

  cased(l: string): string {
    return this.settings.lower ? l.toLowerCase() : l;
  }

  buildKeyboard(): void {
    const es = lang() === 'es';
    const rows = this.settings.layout === 'abc' ? (es ? ABC_ES : ABC) : es ? QWERTY_ES : QWERTY;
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
        // Until the child's keyboard has an Ñ sticker, the ; shows which real key it is.
        if (l === 'Ñ' && this.settings.layout === 'qwerty') k.insertAdjacentHTML('beforeend', '<small class="also">;</small>');
        k.setAttribute('aria-label', l);
        k.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          this.unlock();
          audio.play('ui_card_tap');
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
    if (has('ui_keycap_wide')) space.classList.add('art');
    space.innerHTML = speakerSVG();
    space.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.unlock();
      audio.play('ui_card_tap');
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
        this.addGround(segStart, segEnd, i === 0 ? zNext : zNow, segStart > -2000);
        if (i < n) this.addGate(segEnd, zNow, zNext);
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
      const seedN = Math.floor(rand() * 1000);
      const art = `${z.id}_props`;
      if (has(art)) p.setAttribute('style', `left:${x}px;${cellStyle(art, seedN % (meta(art)?.grid[0] ?? 6))}`);
      else p.innerHTML = propSVG(z, seedN);
      this.world.appendChild(p);
    }

    // Stations: a letter stone, a bush and a dinosaur behind it.
    order.forEach((l, i) => {
      const d = dinoFor(l);
      const x = this.stationX(i);
      const z = this.zoneAt(i);
      const stone = document.createElement('div');
      stone.className = 'stone';
      const stoneArt = `stone_${l.toLowerCase()}`;
      if (has(stoneArt) && !this.settings.lower) {
        stone.classList.add('art');
        stone.setAttribute('style', cellStyle(stoneArt));
      } else {
        stone.innerHTML = stoneSVG(this.cased(l));
      }
      stone.dataset.letter = l;

      const h = dinoH(d);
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
      // Sprite heads are bigger than the placeholders', so less needs to show.
      const art = meta(`dino_${d.id}_sheet`);
      // Small sheets have empty space on top, so a sprite may be lifted (negative) to peek.
      const hide = art ? (bushTop - 0.13 - (art.top ?? 0)) * h : Math.max(0, bushTop - 0.2 - HEAD_TOP[d.body]) * h;
      // Painted bushes dip in the middle; small dinosaurs would show whole there, so sink them a little.
      const dip = has(`${z.id}_bush`) && d.size === 'small' ? bushH * 0.2 : 0;
      spot.style.setProperty('--hide-y', `${hide + dip}px`);
      spot.innerHTML = `<div class="dino" style="width:${w}px;height:${h}px">${dinoHTML(d, w, h)}</div>` + this.bushHTML(z, w, bushW, bushH);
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
    const astro = DELIVERED.astro_sheet;
    this.explorer.innerHTML = `<div class="astro-sheet" role="img" aria-label="Astro" style="background-image:url(${SPRITE_BASE}${astro})"></div>`;
    this.world.appendChild(this.explorer);
    this.explorerX = this.index > 0 ? this.stationX(this.index) - EXPLORER_GAP : FIRST_X - EXPLORER_GAP - 520;
    this.walkTo = this.explorerX;
  }

  /**
   * One zone's ground strip. Neighbouring strips overlap by GROUND_BLEND and the later one
   * fades in across it, so grass turns into sand (or rock) instead of switching at a hard edge.
   */
  addGround(from: number, to: number, z: Zone, blendIn: boolean): void {
    const g = document.createElement('div');
    g.className = 'ground';
    const left = blendIn ? from - GROUND_BLEND / 2 : from;
    g.style.left = `${left}px`;
    g.style.width = `${to + GROUND_BLEND / 2 - left}px`;
    const art = `${z.id}_ground`;
    const fadeIn = `linear-gradient(to right, transparent, #000 ${GROUND_BLEND}px)`;
    if (has(art)) {
      // Art that rises above the walking line (grass tips, rocks) starts higher than the band.
      const top = meta(art)?.top ?? 0;
      g.style.background = 'transparent';
      g.innerHTML = `<div class="ground-art" style="top:${(-top / (1 - top)) * 100}%;background:${url(art)} 0 0 / auto 100% repeat-x${blendIn ? `;-webkit-mask-image:${fadeIn};mask-image:${fadeIn}` : ''}"></div>`;
    } else {
      g.style.background = z.ground;
      if (blendIn) g.style.maskImage = fadeIn;
    }
    g.style.setProperty('--edge', has(art) ? 'transparent' : z.groundEdge);
    this.world.appendChild(g);
  }

  /**
   * Where one land hands over to the next: the leaving land's right-hand foreground plants
   * and the arriving land's left-hand ones meet over the ground blend and hide the seam.
   */
  addGate(x: number, from: Zone, to: Zone): void {
    const g = document.createElement('div');
    const plant = (id: string, side: 'left' | 'right') => {
      const m = meta(id);
      if (!m) return '';
      const w = (SEAM_H * m.cell[0]) / m.cell[1];
      // Each cluster leans in toward the seam and overlaps it a little.
      const pos = side === 'right' ? `right:${-w * 0.25}px` : `left:${-w * 0.25}px`;
      return `<div class="seam-plant" style="${pos};width:${w}px;background:${url(id)} ${side} bottom / auto 100% no-repeat"></div>`;
    };
    const html = plant(`${from.id}_fore_right`, 'right') + plant(`${to.id}_fore_left`, 'left');
    if (html) {
      g.className = 'seam';
      g.style.left = `${x}px`;
      g.innerHTML = html;
    } else if (has('zone_gate')) {
      // No foreground art for either land: fall back to the gate arch.
      g.className = 'gate';
      g.setAttribute('style', `left:${x - 85}px;${cellStyle('zone_gate', 1)}`);
    } else {
      g.className = 'gate';
      g.style.left = `${x - 85}px`;
      g.innerHTML = gateSVG();
    }
    this.world.appendChild(g);
  }

  buildEggs(): void {
    this.eggs.innerHTML = '';
    this.eggs.dataset.total = String(this.progress.order.length);
    for (const l of this.progress.order) {
      const e = document.createElement('div');
      e.className = 'egg';
      e.dataset.letter = l;
      const d = dinoFor(l);
      const eggArt = has('ui_egg_slot');
      const shell = eggArt ? `<div class="egg-art" style="${cellStyle('ui_egg_slot', 1, 0)}"></div>` : eggSVG();
      const nest = eggArt ? `<div class="egg-nest" style="${cellStyle('ui_egg_slot', 0, 0)}"></div>` : '';
      // Found dinosaurs show their high-res portrait (the happy face) in a circle, ringed in their zone's colour.
      const pid = `dino_${d.id}_portrait`;
      const face = has(pid)
        ? `<div class="egg-face" role="img" aria-label="${words(d).name}"><div style="${cellStyle(pid, 1, 0)}"></div></div>`
        : `<div class="egg-dino">${spriteOr(`dino_${d.id}_icon`, dinoSVG(d), words(d).name)}</div>`;
      e.style.setProperty('--ring', zoneFor(d.zone).groundEdge);
      e.innerHTML = `${nest}<div class="egg-shell">${shell}</div>${face}<span class="egg-letter">${this.cased(l)}</span>`;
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
    const art = (k: string) => (has(`${z.id}_${k}`) ? url(`${z.id}_${k}`) : '');
    fade(this.sky, art('sky') ? `${art('sky')} center / cover no-repeat, ${z.skyBottom}` : `linear-gradient(${z.skyTop}, ${z.skyBottom} 70%)`, 'background');
    fade(this.far, art('far') || farLayer(z), 'backgroundImage');
    fade(this.near, art('near') || nearLayer(z), 'backgroundImage');
    const corners = [art('fore_left') && `${art('fore_left')} left bottom / auto 100% no-repeat`, art('fore_right') && `${art('fore_right')} right bottom / auto 100% no-repeat`];
    fade(this.fore, corners.filter(Boolean).join(', ') || 'none', 'background');
    if (changed || instant) this.flyer.innerHTML = has(`${z.id}_flyer`) ? sheetHTML(`${z.id}_flyer`, 'flap') : '';
    document.querySelector('.sun')?.classList.toggle('hide', !!art('sky'));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', z.skyTop);
    if (changed && !instant) audio.music(`music_${z.id}`);
    if (changed && !instant) audio.ambience(`amb_${z.id}`);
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
    this.fitTitleScene();
    const stageH = this.stage.clientHeight;
    this.scale = Math.max(0.35, stageH / WORLD_H);
    this.world.style.transform = `translateX(${-this.cam * this.scale}px) scale(${this.scale})`;
    const portraitPhone = window.innerWidth < window.innerHeight && window.innerWidth < 600;
    const rot = byId('rotate');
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
    if (this.state === 'title') this.swayTitle(t);
    const dt = Math.min(100, t - this.lastFrame);
    this.lastFrame = t;
    if (this.walkDur > 0) {
      const p = Math.min(1, (t - this.walkStart) / this.walkDur);
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      this.explorerX = this.walkFrom + (this.walkTo - this.walkFrom) * ease;
      if (t - this.lastStep > 320 && p < 0.97) {
        this.lastStep = t;
        audio.play('sfx_footstep_explorer');
      }
      if (p >= 1) this.walkDur = 0;
      this.crossSeam();
    }
    const viewW = this.stage.clientWidth / this.scale;
    // Keep Astro in the left third and the next dinosaur in view.
    const want = this.state === 'free' ? this.free.x - viewW / 2 : this.explorerX - viewW * 0.22;
    // Ease by elapsed time, so the camera keeps the same pace at any refresh rate.
    this.cam += (want - this.cam) * (1 - Math.pow(1 - CAMERA_FOLLOW, dt / (1000 / 60)));
    this.explorer.style.transform = `translateX(${this.explorerX}px)`;
    this.world.style.transform = `translateX(${-this.cam * this.scale}px) scale(${this.scale})`;
    const px = this.cam * this.scale;
    this.far.style.backgroundPositionX = `${-px * 0.15}px`;
    this.near.style.backgroundPositionX = `${-px * 0.45}px`;
    requestAnimationFrame((tt) => this.frame(tt));
  }

  walk(x: number): Promise<void> {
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
    byId('startBtn').addEventListener('click', () => void this.begin());
    byId('title').addEventListener('pointerdown', (e) => {
      if (this.state === 'title') {
        e.preventDefault();
        void this.begin();
      }
    });
    byId('speakerBtn').addEventListener('click', () => this.repeatPrompt());
    byId('bookBtn').addEventListener('click', () => {
      this.unlock();
      this.dex.open();
    });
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
    if (lang() === 'es' && (e.key === 'ñ' || e.key === 'Ñ' || e.code === 'Semicolon')) return 'Ñ';
    if (e.key && /^[a-z]$/i.test(e.key)) return e.key.toUpperCase();
    if (e.code && /^Key[A-Z]$/.test(e.code)) return e.code.slice(3);
    return null;
  }

  onKey(e: KeyboardEvent): void {
    if (this.grownUp.isOpen) {
      if (e.key === 'Escape') this.grownUp.close();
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
    if (this.dex.isOpen) {
      if (l !== null) this.dex.show(l);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') this.dex.turn(e.key === 'ArrowLeft' ? -1 : 1);
      else if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') this.dex.close();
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
  begin(): Promise<void> {
    if (this.state !== 'title') return Promise.resolve();
    clearInterval(this.titleTimer);
    this.unlock();
    if (this.settings.lock) void lockScreen();
    audio.play('ui_start');
    this.enter('intro');
    this.sessionGen++;
    if (this.settings.mode === 'free') {
      this.startFree();
      return Promise.resolve();
    }

    return this.scene(async (step) => {
      audio.music(`music_${this.zoneAt(this.index).id}`);
      audio.ambience(`amb_${this.zoneAt(this.index).id}`);
      if (this.progress.found.length === 0) {
        this.explorer.classList.add('point');
        void audio.say('vo_intro', 3);
        await step(this.walk(this.stationX(this.index) - EXPLORER_GAP));
        this.explorer.classList.remove('point');
        await step(this.waitVoice(9000));
      } else {
        void audio.say('vo_welcome_back', 3);
        await step(wait(2200));
      }
      this.arrive(true);
    });
  }

  /**
   * Run an async scene. A restart makes the scene stale, and `step` then stops
   * it at its next await, so stale scenes never touch the new trail.
   */
  scene(body: (step: Step) => Promise<void>): Promise<void> {
    const gen = this.sessionGen;
    const step: Step = async (p) => {
      const value = await p;
      if (gen !== this.sessionGen) throw CANCELLED;
      return value;
    };
    return body(step).catch((e: unknown) => {
      if (e !== CANCELLED) throw e;
    });
  }

  enter(state: State): void {
    const fromTitle = this.state === 'title';
    this.state = state;
    this.root.dataset.state = state;
    // The title is full screen; the keyboard tray appears once play starts.
    if (fromTitle && state !== 'title') this.resize();
  }

  async waitVoice(max: number): Promise<void> {
    const t0 = performance.now();
    while (audio.speaking && performance.now() - t0 < max) await wait(150);
  }

  // ── The trail ──────────────────────────────────────────────────────────
  target(): string {
    return this.progress.order[this.index];
  }

  /**
   * Swap the sky, backgrounds, corners, music and banner as Astro walks over a zone seam,
   * so the scenery always matches the ground underfoot (instead of waiting for the next stop).
   */
  private pendingWelcome = '';

  crossSeam(): void {
    if (this.settings.mode !== 'trail' || this.state === 'title') return;
    const n = this.progress.order.length;
    const i = Math.max(0, Math.min(n - 1, Math.round((this.explorerX + 120 - FIRST_X) / SPACING)));
    const z = this.zoneAt(i);
    if (z.id === this.zone.id) return;
    this.setZone(z);
    this.showBanner(zoneName(z));
    audio.play('sfx_zone_arrive');
    // The narrator's "Welcome to …" still plays at the next stop, before "Press …".
    this.pendingWelcome = z.id;
  }

  arrive(first = false): void {
    const l = this.target();
    const z = this.zoneAt(this.index);
    const newZone = z.id !== this.zone.id;
    if (newZone || first) {
      if (newZone) this.setZone(z);
      else {
        audio.music(`music_${z.id}`);
        audio.ambience(`amb_${z.id}`);
      }
      if (newZone) {
        this.showBanner(zoneName(z));
        audio.play('sfx_zone_arrive');
      }
    }
    this.enter('hiding');
    this.misses = 0;
    this.idleWait = 8000;
    const spot = this.spot(l);
    spot.querySelector('.bush')?.classList.add('rustle');
    play(spot.querySelector('.bush-art'), 'rustle', 'sway');
    setTimeout(() => spot.querySelector('.bush')?.classList.remove('rustle'), 600);
    audio.play('sfx_bush_rustle');
    this.showPrompt(l);
    this.setTarget(l);
    this.markNextEgg();
    const welcome = newZone || this.pendingWelcome === z.id;
    this.pendingWelcome = '';
    const lines = welcome ? [`vo_zone_${z.id}`, `vo_press_${l.toLowerCase()}`] : [`vo_press_${l.toLowerCase()}`];
    void audio.sayAll(lines, 2);
    this.armIdle();
  }

  showPrompt(l: string): void {
    byId('promptUp').textContent = l;
    byId('promptLo').textContent = l.toLowerCase();
    this.prompt.classList.add('show');
    replay(this.prompt, 'pulse');
  }

  showBanner(text: string): void {
    this.banner.textContent = text;
    const art = `${this.zone.id}_banner`;
    this.banner.classList.toggle('art', has(art));
    this.banner.style.backgroundImage = has(art) ? url(art) : '';
    this.banner.classList.add('show');
    setTimeout(() => this.banner.classList.remove('show'), 2400);
  }

  setTarget(l: string | null, level = 0): void {
    this.keys.forEach((k) => {
      k.classList.remove('target', 'hint1', 'hint2');
      k.querySelector('.hand')?.remove();
      k.querySelector('.ring-fx')?.remove();
    });
    if (l === null) return;
    const k = this.keys.get(l);
    if (!k) return;
    k.classList.add('target');
    if (has('fx_hint_ring') && !k.querySelector('.ring-fx')) k.insertAdjacentHTML('beforeend', sheetHTML('fx_hint_ring', 'play', 'ring-fx'));
    if (level >= 1) k.classList.add('hint1');
    if (level >= 2) {
      k.classList.add('hint2');
      const hand = document.createElement('div');
      hand.className = 'hand';
      hand.innerHTML = has('fx_hint_hand') ? sheetHTML('fx_hint_hand', 'play', 'hand-sheet') : handSVG();
      k.appendChild(hand);
    }
  }

  hintLevel(): number {
    return this.misses >= 6 ? 2 : this.misses >= 3 ? 1 : 0;
  }

  armIdle(): void {
    clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      if (this.state !== 'hiding' || this.dex.isOpen) return this.armIdle();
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
        this.free.call(l);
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
    audio.play(`sfx_note_${l.replace('Ñ', 'N').toLowerCase()}`);
    audio.play('sfx_letter_pop');
    const k = this.keys.get(l);
    if (k) {
      k.classList.add('down');
      setTimeout(() => k.classList.remove('down'), 160);
      const r = k.getBoundingClientRect();
      burst(document.body, 'fx_key_sparkle', r.left + r.width / 2, r.top + r.height / 2, r.width * 1.4);
    }
    this.fx.bubble(this.cased(l), hue(l), k);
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
    replay(spot, 'giggle');
    play(spot.querySelector('.bush-art'), 'rustle', 'sway');
    replay(this.explorer, 'giggle');
    audio.play('sfx_giggle_wiggle');
    if (Math.random() < 0.3) {
      // The hidden dinosaur giggles in the voice for its size. Now and then (1 in 5, never twice
      // in a row) it is the special Kenzo line instead.
      const kenzo = !this.lastGiggleKenzo && Math.random() < 0.2;
      this.lastGiggleKenzo = kenzo;
      void audio.say(kenzo ? 'vo_hiding_kenzo' : `vo_hiding_${dinoFor(this.target()).size}`, 0);
    }
    setTimeout(() => {
      spot.classList.remove('giggle');
      this.explorer.classList.remove('giggle');
    }, 520);
  }

  bounceDino(l: string): void {
    const spot = this.spots.get(l);
    if (spot?.classList.contains('done') !== true) return;
    replay(spot, 'bounce');
    play(spot, 'happy_bounce', 'idle');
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
    const { width, height } = this.fx.size;
    this.fx.stars({ x: width * (0.2 + Math.random() * 0.6), y: height * 0.9 }, 3);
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

  /** The right key: the dinosaur jumps out, the egg flies home, Astro walks on. */
  found(l: string): Promise<void> {
    this.enter('reveal');
    clearTimeout(this.idleTimer);
    clearTimeout(this.repromptTimer);

    return this.scene(async (step) => {
      const at = this.reveal(l);
      await step(wait(650));
      this.record(l, at);
      await step(wait(500));
      await step(this.praise(l));
      this.settle(l);

      if (this.progress.found.length === this.progress.order.length) {
        void this.party();
        return;
      }
      await step(this.milestone());
      await step(this.walkOn());
      this.arrive();
    });
  }

  /** The bush poofs and the dinosaur pops up. Returns where, for the egg. */
  reveal(l: string): Point {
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
    play(spot, 'jump_out', 'talk');
    this.explorer.classList.add('cheer');
    const at = this.fx.pointOn(spot, 0.3);
    this.fx.sheet('fx_leaf_burst', this.fx.pointOn(spot, 0.8), 260);
    this.fx.sheet('fx_star_burst', at, 300);
    this.fx.confetti(at, 26);
    this.fx.stars(at, 6);
    return at;
  }

  /** Roar, save the find and send its egg to the egg row. */
  record(l: string, at: Point): void {
    const d = dinoFor(l);
    audio.play('sfx_reveal_tada');
    this.roar(d);
    if (d.zone === 'river_delta' && this.settings.mode === 'trail') {
      audio.play('sfx_splash');
      this.fx.sheet('fx_splash', this.fx.pointOn(this.spot(l), 0.95), 200);
    }
    if (d.size === 'huge') this.fx.sheet('fx_ground_thump', this.fx.pointOn(this.spot(l), 1), 420);
    play(this.spot(l), 'cheer', 'talk');
    portrait.show(d);
    this.progress.found.push(l);
    save(progressKey(), this.progress);
    this.dex.record(l);
    this.flyEgg(l, at);
    const stone = this.world.querySelector<HTMLElement>(`.stone[data-letter="${l}"]`);
    stone?.classList.add('lit');
    if (stone) this.fx.sheet('fx_stone_glow', this.fx.pointOn(stone), 140);
    audio.play('sfx_stone_light');
  }

  praise(l: string): Promise<void> {
    let p = Math.floor(Math.random() * 6);
    if (p === this.lastPraise) p = (p + 1) % 6;
    this.lastPraise = p;
    return audio.sayAll([`vo_praise_${p + 1}`, `vo_isfor_${l.toLowerCase()}`, `vo_fact_${dinoFor(l).id}`], 3);
  }

  /** The found dinosaur stays out in the open for the rest of the trail. */
  settle(l: string): void {
    const spot = this.spot(l);
    this.explorer.classList.remove('cheer');
    spot.classList.remove('found');
    spot.classList.add('done');
    play(spot, 'idle');
    (spot.querySelector('.bush') as HTMLElement).style.display = 'none';
  }

  /**
   * The zone's hiding bush, swaying, and its strip of front leaves, which stays
   * at the dinosaur's feet after the bush poofs. The placeholder bush otherwise.
   */
  bushHTML(z: Zone, w: number, bushW: number, bushH: number): string {
    const id = `${z.id}_bush`;
    const m = meta(id);
    if (!m) return `<div class="bush" style="width:${bushW}px;height:${bushH}px;left:${(w - bushW) / 2}px">${bushSVG(z.near)}</div>`;
    // The sheet has room on top for flying leaves: the body fills the bottom of the cell.
    const eh = bushH / (1 - (m.top ?? 0));
    const ew = (eh * m.cell[0]) / m.cell[1];
    let html = `<div class="bush art" style="width:${ew}px;height:${eh}px;left:${(w - ew) / 2}px">${sheetHTML(id, 'sway', 'bush-art')}</div>`;
    const fm = meta(`${id}_front`);
    if (fm) {
      const fw = ew * 1.08, fh = (fw * fm.cell[1]) / fm.cell[0];
      html += `<div class="bush-front" style="width:${fw}px;height:${fh}px;left:${(w - fw) / 2}px;${cellStyle(`${id}_front`)}"></div>`;
    }
    return html;
  }

  /** A finale dinosaur: its head icon when delivered. */
  partyDino(d: Dino): string {
    return spriteOr(`dino_${d.id}_icon`, dinoSVG(d), words(d).name);
  }

  /** A title-screen dinosaur: its sheet in a box, or the placeholder. */
  titleDino(d: Dino): string {
    const id = `dino_${d.id}_sheet`;
    const m = meta(id);
    if (!m) return dinoSVG(d);
    // The box is 5:4; the sheet fills its height, feet on the bottom.
    const wPct = ((m.cell[0] / m.cell[1]) * 100) / 1.25;
    return sheetHTML(id, 'idle', 'dino-sheet', `height:100%;width:${wPct}%;left:${(100 - wPct) / 2}%;bottom:${-(m.foot ?? 0) * 100}%`, words(d).name);
  }

  /** A bigger cheer every fifth find on longer trails. */
  async milestone(): Promise<void> {
    const count = this.progress.found.length;
    if (count % 5 !== 0 || this.progress.order.length < 10) return;
    audio.play('sfx_milestone');
    const { width, height } = this.fx.size;
    this.fx.confetti({ x: width / 2, y: height * 0.3 }, 40);
    if (count <= 20) await audio.say(`vo_milestone_${count}`, 3);
  }

  walkOn(): Promise<void> {
    this.index = this.progress.order.findIndex((x) => !this.progress.found.includes(x));
    this.enter('walking');
    this.markNextEgg();
    void audio.say(`vo_go_${1 + Math.floor(Math.random() * 4)}`, 2);
    return this.walk(this.stationX(this.index) - EXPLORER_GAP);
  }

  /** A dinosaur's big moment: its roar, plus a shake or a toot for some. */
  roar(d: Dino): void {
    audio.play(`sfx_roar_${d.size}`);
    if (d.size === 'huge') this.fx.shake();
    if (d.id === 'parasaurolophus') audio.play('sfx_toot');
  }

  flyEgg(l: string, at: Point): void {
    const slot = this.eggs.querySelector<HTMLElement>(`.egg[data-letter="${l}"]`);
    if (!slot) return;
    const home = this.fx.pointOn(slot);
    const egg = this.fx.place('flying-egg', at);
    if (has('ui_egg_slot')) egg.innerHTML = `<div class="egg-art" style="${cellStyle('ui_egg_slot', 1, 0)}"></div>`;
    else egg.innerHTML = eggSVG('#fff3c4', '#ffcf3f');
    audio.play('sfx_egg_fly');
    requestAnimationFrame(() => {
      egg.style.transform = `translate(${home.x - at.x}px, ${home.y - at.y}px) scale(.6)`;
    });
    setTimeout(() => {
      egg.remove();
      audio.play('sfx_egg_land');
      slot.classList.add('found');
      slot.classList.remove('next');
      audio.play('sfx_egg_hatch');
      const book = byId('bookBtn');
      book.classList.add('sparkle');
      setTimeout(() => book.classList.remove('sparkle'), 1600);
    }, 1050);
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
      const top = this.fx.pointOn(this.spot(l), 0.15);
      this.fx.sheet('fx_hearts', top, 120);
      audio.play(`sfx_roar_${d.size}`);
      void audio.say(`vo_name_${d.id}`, 2);
      portrait.show(d, false, 'tap');
    }
  }

  // ── Free play ──────────────────────────────────────────────────────────
  startFree(): void {
    this.enter('free');
    this.setTarget(null);
    this.prompt.classList.remove('show');
    this.markNextEgg();
    clearTimeout(this.idleTimer);
    // A clearing past the end of the trail.
    const x = this.stationX(this.progress.order.length) + 600;
    this.explorerX = x - 560;
    this.walkTo = this.explorerX;
    this.setZone(ZONES[0]);
    audio.music('music_free_play');
    audio.ambience(`amb_${ZONES[0].id}`);
    this.free.start(x);
  }

  // ── The finale ─────────────────────────────────────────────────────────
  party(): Promise<void> {
    this.enter('party');
    this.setTarget(null);
    audio.music('');
    audio.ambience('');
    audio.play('music_celebration');
    const party = byId('party');
    party.innerHTML = this.progress.order
      .map((l, i) => `<div class="pd" style="--i:${i}">${this.partyDino(dinoFor(l))}<b>${this.cased(l)}</b></div>`)
      .join('');
    party.hidden = false;
    const { width, height } = this.fx.size;
    for (let i = 0; i < 4; i++) setTimeout(() => this.fx.confetti({ x: width * (0.2 + i * 0.2), y: height * 0.3 }, 40), i * 400);
    audio.play('sfx_chick_peep');
    this.explorer.classList.add('dance');

    return this.scene(async (step) => {
      await step(audio.say('vo_all_found', 3));
      await step(wait(2500));
      party.hidden = true;
      this.explorer.classList.remove('dance');
      // Next time the trail starts over; for now, every letter calls a friend.
      this.progress = { order: this.newOrder(), found: [] };
      save(progressKey(), this.progress);
      this.startFree();
    });
  }

  // ── Settings ───────────────────────────────────────────────────────────
  applyAudioSettings(): void {
    const { sound, music, voice } = this.settings;
    audio.settings = { sound, music, voice };
  }

  /** Called when the grown-up panel closes with its new settings. */
  applySettings(next: Settings, restartAsked: boolean): void {
    const prev = this.settings;
    this.settings = next;
    const newLang = prev.lang !== next.lang;
    if (newLang) {
      setLang(next.lang);
      audio.languageChanged();
    }
    this.applyAudioSettings();
    audio.refreshMusic();
    audio.refreshAmbience();
    if (restartAsked) {
      this.progress = { order: [], found: [] };
      save(progressKey(), this.progress);
    }

    if (newLang || prev.layout !== next.layout || prev.lower !== next.lower || prev.fingers !== next.fingers) {
      this.buildKeyboard();
      this.resize();
    }
    if (restartAsked || newLang || prev.mode !== next.mode || prev.letters !== next.letters) {
      this.restart();
      return;
    }
    if (prev.lower !== next.lower) {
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
    this.free.stop();
    this.loadProgress();
    this.buildWorld();
    this.buildEggs();
    this.setZone(this.zoneAt(this.index), true);
    this.cam = this.explorerX - 200;
    byId('party').hidden = true;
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
