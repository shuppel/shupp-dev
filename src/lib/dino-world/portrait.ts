// The name pop-up: when a dinosaur is found or picked, its portrait bounces in
// with its name ("Ankylosaurus!") and moves its mouth while the voice talks,
// then smiles and slides away.
//
// Portrait strips have four mouth shapes: closed, open, wide, smile.

import { audio } from './audio';
import type { Dino } from './dinos';
import { cellStyle, has } from './sheets';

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

  /**
   * Show a dinosaur's portrait and name. It hides itself after the voice.
   * `side` puts it at the left, clear of the Dinodex page's own picture.
   */
  show(d: Dino, side = false): void {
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

    face.setAttribute('style', cellStyle(id, 0, 0));
    face.setAttribute('aria-label', d.name);
    (this.name as HTMLElement).innerHTML = [...`${d.name}!`]
      .map((c, i) => `<span style="--i:${i}">${c}</span>`)
      .join('');
    el.classList.toggle('side', side);
    el.hidden = false;
    // Restart the bounce-in when it is already showing.
    el.classList.remove('in');
    void el.offsetWidth;
    el.classList.add('in');

    const t0 = performance.now();
    let last = 0;
    this.timer = window.setInterval(() => {
      if (token !== this.token) return;
      const talking = audio.speaking || performance.now() - t0 < MIN_MS;
      if (talking) {
        // Closed, open and wide, never the same twice in a row.
        let f = Math.floor(Math.random() * 3);
        if (f === last) f = (f + 1) % 3;
        last = f;
        face.style.backgroundPosition = `${(f / 3) * 100}% 0%`;
        return;
      }
      clearInterval(this.timer);
      face.style.backgroundPosition = '100% 0%';
      this.hideTimer = window.setTimeout(() => this.hide(), SMILE_MS);
    }, TALK_MS);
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
