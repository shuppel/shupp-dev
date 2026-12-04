// Bubbles, confetti, stars and screen shake, drawn on the stage's fx layer.
// Every effect cleans itself up when its animation ends.

import { audio } from './audio';
import { replay } from './dom';
import { burst } from './sheets';

export interface Point {
  x: number;
  y: number;
}

const CONFETTI_COLORS = ['#ff7aa8', '#ffd166', '#06d6a0', '#4cc9f0', '#b48ae6', '#ff9f1c'];
const STAR_GLYPHS = ['⭐', '✨', '💛', '🌟'];
const MAX_BUBBLES = 10;

const pick = <T>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];

export class Effects {
  constructor(
    private stage: HTMLElement,
    private layer: HTMLElement,
  ) {}

  get size(): { width: number; height: number } {
    return this.stage.getBoundingClientRect();
  }

  /** An element's horizontal center, `fy` of the way down it, in stage coordinates. */
  pointOn(el: Element, fy = 0.5): Point {
    const r = el.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
    return { x: r.left + r.width / 2 - st.left, y: r.top + r.height * fy - st.top };
  }

  /** A letter bubble that floats up from its key (or the bottom middle) and pops. */
  bubble(text: string, color: string, from?: HTMLElement): void {
    const sr = this.stage.getBoundingClientRect();
    let x = sr.width / 2, y = sr.height - 10;
    if (from) {
      const r = from.getBoundingClientRect();
      x = r.left + r.width / 2 - sr.left;
      y = Math.min(sr.height - 30, r.top - sr.top);
    }

    const b = this.place('bubble', { x, y });
    // The sphere wobbles inside the floating wrapper; the letter sits in it.
    b.innerHTML = '<div class="bb"><span></span></div>';
    (b.querySelector('span') as HTMLElement).textContent = text;
    b.style.setProperty('--w', `${0.8 + Math.random() * 0.5}s`);
    b.style.setProperty('--c', color);
    b.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
    b.style.setProperty('--dy', `${-(sr.height * (0.45 + Math.random() * 0.3))}px`);
    const all = this.layer.querySelectorAll('.bubble');
    if (all.length > MAX_BUBBLES) all[0].remove();

    setTimeout(() => {
      b.classList.add('burst');
      audio.play('sfx_bubble_burst');
      const r = b.getBoundingClientRect(), st = this.stage.getBoundingClientRect();
      this.sheet('fx_bubble_pop', { x: r.left + r.width / 2 - st.left, y: r.top + r.height / 2 - st.top }, 130);
      setTimeout(() => b.remove(), 260);
    }, 1800);
  }

  confetti(at: Point, n: number): void {
    audio.play('sfx_confetti');
    for (let i = 0; i < n; i++) {
      const c = this.place('confetto', at);
      c.style.background = pick(CONFETTI_COLORS);
      const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 220;
      c.style.setProperty('--dx', `${Math.cos(a) * r}px`);
      c.style.setProperty('--dy', `${Math.sin(a) * r + 120}px`);
      c.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
      setTimeout(() => c.remove(), 1700);
    }
  }

  stars(at: Point, n: number): void {
    for (let i = 0; i < n; i++) {
      const s = this.place('star', at);
      s.textContent = pick(STAR_GLYPHS);
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, r = 60 + Math.random() * 120;
      s.style.setProperty('--dx', `${Math.cos(a) * r}px`);
      s.style.setProperty('--dy', `${Math.sin(a) * r}px`);
      s.style.setProperty('--r', `${Math.random() * 90 - 45}deg`);
      setTimeout(() => s.remove(), 1050);
    }
  }

  /** A one-shot sprite-sheet effect, when the art is delivered. */
  sheet(id: string, at: Point, size: number): void {
    burst(this.layer, id, at.x, at.y, size);
  }

  shake(): void {
    replay(this.stage, 'shake');
    audio.play('sfx_footstep_huge');
  }

  /** A new element on the fx layer, positioned at `at`. */
  place(className: string, at: Point): HTMLElement {
    const el = document.createElement('div');
    el.className = className;
    el.style.left = `${at.x}px`;
    el.style.top = `${at.y}px`;
    this.layer.appendChild(el);
    return el;
  }
}
