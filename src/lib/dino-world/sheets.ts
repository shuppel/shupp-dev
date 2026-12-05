// Delivered sprite sheets: markup, single cells and frame playback.
//
// A sheet element carries data-sheet (its sprite id) and data-anim (a row
// name from delivered.ts). One shared loop steps every sheet on screen, and
// images load only when their element comes near the view, so the 26
// dinosaur sheets along the trail don't all download at the start.

import type { Dino } from './dinos';
import { SHEETS, type SheetMeta } from './delivered';
import { dinoSVG } from './art';

export const SPRITE_ROOT = '/dino-world/sprites/';

export const has = (id: string): boolean => id in SHEETS;
export const meta = (id: string): SheetMeta | undefined => (id in SHEETS ? SHEETS[id] : undefined);
export const url = (id: string): string => `url(${SPRITE_ROOT}${SHEETS[id].file})`;

const pct = (i: number, n: number) => (n > 1 ? `${(i / (n - 1)) * 100}%` : '0%');

/** Inline style that shows one cell of a sheet as the element's background. */
export function cellStyle(id: string, col = 0, row = 0): string {
  const m = SHEETS[id];
  const [cols, rows] = m.grid;
  return `background-image:${url(id)};background-size:${cols * 100}% ${rows * 100}%;background-position:${pct(col, cols)} ${pct(row, rows)};background-repeat:no-repeat`;
}

/** An animated sheet element. Its size comes from the caller's CSS or style. */
export function sheetHTML(id: string, anim: string, cls = '', style = '', label = ''): string {
  const [cols, rows] = SHEETS[id].grid;
  const a11y = label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"';
  ensureLoop();
  return `<div class="sheet ${cls}" data-sheet="${id}" data-anim="${anim}"${a11y} style="background-size:${cols * 100}% ${rows * 100}%;${style}"></div>`;
}

/** A dinosaur on the trail: its sheet when delivered, else the placeholder. */
export function dinoHTML(d: Dino, w: number, h: number, anim = 'idle'): string {
  const id = `dino_${d.id}_sheet`;
  const m = meta(id);
  if (m === undefined) return dinoSVG(d);
  const [cw, ch] = m.cell;
  const sw = (h * cw) / ch;
  // Feet on the bottom of the box, centred.
  return sheetHTML(id, anim, 'body dino-sheet', `width:${sw}px;height:${h}px;left:${(w - sw) / 2}px;bottom:${-(m.foot ?? 0) * h}px`, d.name);
}

/** Switch the sheet in (or under) an element to another animation. */
export function play(host: Element | null | undefined, anim: string, then?: string): void {
  const el = host?.matches('[data-sheet]') === true ? host : host?.querySelector('[data-sheet]');
  if (!(el instanceof HTMLElement)) return;
  el.dataset.anim = anim;
  if (then !== undefined) el.dataset.then = then;
  else delete el.dataset.then;
  state.delete(el);
}

// ── Playback ────────────────────────────────────────────────────────────
interface Run { anim: string; t0: number; frame: number }
const state = new WeakMap<HTMLElement, Run>();
const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
let running = false;
let lastLoadCheck = 0;

function ensureLoop(): void {
  if (running || typeof window === 'undefined') return;
  running = true;
  requestAnimationFrame(tick);
}

function tick(now: number): void {
  const els = document.querySelectorAll<HTMLElement>('[data-sheet]');
  const checkLoad = now - lastLoadCheck > 400;
  if (checkLoad) lastLoadCheck = now;
  const vw = window.innerWidth;
  for (const el of els) {
    const id = el.dataset.sheet ?? '';
    const m = meta(id);
    if (m === undefined) continue;
    if (checkLoad && !el.style.backgroundImage) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > -vw && r.left < vw * 2) el.style.backgroundImage = url(id);
    }
    const name = el.dataset.anim ?? '';
    const a = name in m.anims ? m.anims[name] : undefined;
    if (a === undefined) continue;
    let run = state.get(el);
    if (!run || run.anim !== name) {
      run = { anim: name, t0: now, frame: -1 };
      state.set(el, run);
    }
    const [row, frames, ms, loop] = a;
    let f = reduced || ms <= 0 ? 0 : Math.floor((now - run.t0) / ms);
    if (f >= frames && !loop) {
      f = frames - 1;
      const next = el.dataset.then;
      if (next !== undefined && next !== '') {
        delete el.dataset.then;
        el.dataset.anim = next;
      }
    }
    f %= frames;
    if (f !== run.frame) {
      run.frame = f;
      const [cols, rows] = m.grid;
      el.style.backgroundPosition = `${pct(f, cols)} ${pct(row, rows)}`;
    }
  }
  requestAnimationFrame(tick);
}

/** A one-shot effect sheet in a layer, removed when it finishes. */
export function burst(layer: HTMLElement, id: string, x: number, y: number, size: number): void {
  const m = meta(id);
  if (m === undefined) return;
  const name = Object.keys(m.anims)[0];
  const [, frames, ms] = m.anims[name];
  const [cw, ch] = m.cell;
  const w = size, h = (size * ch) / cw;
  const wrap = document.createElement('div');
  wrap.innerHTML = sheetHTML(id, name, 'fx-sheet', `left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;background-image:${url(id)}`);
  const el = wrap.firstElementChild as HTMLElement;
  layer.appendChild(el);
  setTimeout(() => el.remove(), frames * ms + 60);
}
