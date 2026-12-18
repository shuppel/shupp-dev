// The name pop-up: when a dinosaur is found or picked, its portrait bounces in
// with its name ("Ankylosaurus!") and moves its mouth while the voice talks,
// then smiles and slides away.
//
// Portraits come two ways. Expression sheets (4 × 2) have eight faces:
// smile, talking, laughing, surprised, unsure, smug, wink, excited.
// Older strips (4 × 1) have four mouth shapes: closed, open, wide, smile.
// Faces are asked for by name, and strips stand in with their nearest shape.

import { audio } from './audio';
import type { Dino } from './dinos';
import { words } from './language';
import { cellStyle, has, meta } from './sheets';

export type Face = 'smile' | 'talk' | 'laugh' | 'surprised' | 'unsure' | 'smug' | 'wink' | 'excited';
const EIGHT: Record<Face, number> = { smile: 0, talk: 1, laugh: 2, surprised: 3, unsure: 4, smug: 5, wink: 6, excited: 7 };
const FOUR: Record<Face, number> = { smile: 0, talk: 1, laugh: 3, surprised: 2, unsure: 0, smug: 3, wink: 3, excited: 2 };

/** How the pop-up opens and closes: found on the trail, tapped, or picked in the Dinodex. */
export type Mood = 'found' | 'tap' | 'dex';
const OPEN: Record<Mood, Face> = { found: 'surprised', tap: 'laugh', dex: 'excited' };
const CLOSE: Record<Mood, Face> = { found: 'laugh', tap: 'wink', dex: 'smug' };
/** Faces the mouth moves between while the voice talks. */
const LIPS: Face[] = ['smile', 'talk', 'excited'];
const OPEN_MS = 450;

const TALK_MS = 130;
/** The shortest time on screen, for when no voice line is playing. */
const MIN_MS = 1800;
const SMILE_MS = 900;

class PortraitPop {
  private el: HTMLElement | null = null;
  private face: HTMLElement | null = null;
  private name: HTMLElement | null = null;
  private timer = 0;
  private hideTimer = 0;
  private token = 0;

  private id = '';

  /**
   * Show a dinosaur's portrait and name. It hides itself after the voice.
   * `side` puts it in the Dinodex holo screen's corner.
   */
  show(d: Dino, side = false, mood: Mood = side ? 'dex' : 'found'): void {
    const id = `dino_${d.id}_portrait`;
    if (!has(id)) return;
    const root = document.querySelector<HTMLElement>('.dw');
    if (!root) return;
    if (!this.el) this.build(root);
    const el = this.el as HTMLElement;
    const face = this.face as HTMLElement;
    const token = ++this.token;
    clearInterval(this.timer);
    clearTimeout(this.hideTimer);
    this.id = id;

    face.setAttribute('style', cellStyle(id, 0, 0));
    face.setAttribute('aria-label', words(d).name);
    this.setFace(OPEN[mood]);
    (this.name as HTMLElement).innerHTML = [...`${words(d).name}!`]
      .map((c, i) => `<span style="--i:${i}">${c}</span>`)
      .join('');
    el.classList.toggle('side', side);
    el.hidden = false;
    // Restart the bounce-in when it is already showing.
    el.classList.remove('in');
    void el.offsetWidth;
    el.classList.add('in');

    const t0 = performance.now();
    let last: Face = 'smile';
    this.timer = window.setInterval(() => {
      if (token !== this.token) return;
      const now = performance.now() - t0;
      if (now < OPEN_MS) return; // hold the opening face for a beat
      const talking = audio.speaking || now < MIN_MS;
      if (talking) {
        // Never the same mouth twice in a row.
        let f = LIPS[Math.floor(Math.random() * LIPS.length)];
        if (f === last) f = LIPS[(LIPS.indexOf(f) + 1) % LIPS.length];
        last = f;
        this.setFace(f);
        return;
      }
      clearInterval(this.timer);
      this.setFace(CLOSE[mood]);
      this.hideTimer = window.setTimeout(() => this.hide(), SMILE_MS);
    }, TALK_MS);
  }

  private setFace(f: Face): void {
    const m = meta(this.id);
    if (!m || !this.face) return;
    const [cols, rows] = m.grid;
    const i = rows > 1 ? EIGHT[f] : FOUR[f];
    const pct = (k: number, n: number): number => (n > 1 ? (k / (n - 1)) * 100 : 0);
    this.face.style.backgroundPosition = `${pct(i % cols, cols)}% ${pct(Math.floor(i / cols), rows)}%`;
  }

  hide(): void {
    if (!this.el || this.el.hidden) return;
    clearInterval(this.timer);
    clearTimeout(this.hideTimer);
    const el = this.el;
    const token = this.token;
    el.classList.remove('in');
    el.classList.add('out');
    window.setTimeout(() => {
      el.classList.remove('out');
      if (token === this.token) el.hidden = true;
    }, 320);
  }

  private build(root: HTMLElement): void {
    const el = document.createElement('div');
    el.className = 'portrait-pop';
    el.hidden = true;
    el.innerHTML = '<div class="pp-card"><div class="pp-face" role="img"></div></div><div class="pp-name" aria-live="polite"></div>';
    el.addEventListener('pointerdown', () => this.hide());
    root.appendChild(el);
    this.el = el;
    this.face = el.querySelector<HTMLElement>('.pp-face');
    this.name = el.querySelector<HTMLElement>('.pp-name');
  }
}

export const portrait = new PortraitPop();
