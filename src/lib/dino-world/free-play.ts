// Free Play: in a clearing past the end of the trail, every letter calls its
// dinosaur onto the stage. The three newest stay; older ones trot off left.

import { dinoHTML, play } from './sheets';
import { audio } from './audio';
import { dinoFor, type Dino } from './dinos';
import type { Effects } from './effects';

const MAX_ON_STAGE = 3;
const NUDGE_MS = 20000;
const PROMPT_FLASH_MS = 1800;

export interface FreePlayHooks {
  /** World-unit height of a dinosaur of each size. */
  height(d: Dino): number;
  roar(d: Dino): void;
  showPrompt(letter: string): void;
  hidePrompt(): void;
  /** Whether a spoken "press any letter" nudge is welcome right now. */
  canNudge(): boolean;
}

export class FreePlay {
  /** Center of the clearing, in world units. */
  x = 0;
  private onStage: HTMLElement[] = [];
  private nudgeTimer = 0;
  private promptTimer = 0;

  constructor(
    private world: HTMLElement,
    private fx: Effects,
    private hooks: FreePlayHooks,
  ) {}

  start(x: number): void {
    this.x = x;
    void audio.say('vo_free_play', 3);
    this.armNudge();
  }

  stop(): void {
    clearTimeout(this.nudgeTimer);
    clearTimeout(this.promptTimer);
    this.onStage = [];
  }

  call(letter: string): void {
    const d = dinoFor(letter);
    this.armNudge();
    this.makeRoom();

    const h = this.hooks.height(d), w = h * 1.25;
    const startX = this.x + 900;
    const endX = this.x - w / 2 + 260;
    const el = document.createElement('div');
    el.className = 'spot free-dino';
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.left = '0px';
    el.style.transition = 'transform .7s cubic-bezier(.3,1.2,.5,1), opacity .6s';
    el.dataset.x = String(endX);
    el.style.transform = `translateX(${startX}px)`;
    el.innerHTML = `<div class="dino" style="width:${w}px;height:${h}px">${dinoHTML(d, w, h, 'walk')}</div>`;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.play(`sfx_roar_${d.size}`);
      void audio.say(`vo_name_${d.id}`, 2);
    });
    this.world.appendChild(el);
    this.onStage.push(el);

    audio.play(`sfx_footstep_${d.size}`);
    requestAnimationFrame(() => requestAnimationFrame(() => (el.style.transform = `translateX(${endX}px)`)));
    setTimeout(() => {
      el.classList.add('bounce');
      play(el, 'cheer', 'idle');
      this.hooks.roar(d);
      const top = this.fx.pointOn(el, 0);
      this.fx.stars({ x: top.x, y: top.y + 20 }, 4);
    }, 650);

    // The card only flashes here, so it never hides a dinosaur's head.
    this.hooks.showPrompt(letter);
    clearTimeout(this.promptTimer);
    this.promptTimer = window.setTimeout(() => this.hooks.hidePrompt(), PROMPT_FLASH_MS);
    void audio.sayAll([`vo_isfor_${letter.toLowerCase()}`, `vo_fact_${d.id}`], 2);
  }

  /** Shift everyone left and send the oldest off stage. */
  private makeRoom(): void {
    for (const old of this.onStage) {
      const x = parseFloat(old.dataset.x ?? '0') - 270;
      old.dataset.x = String(x);
      old.style.transform = `translateX(${x}px)`;
    }
    while (this.onStage.length >= MAX_ON_STAGE) {
      const gone = this.onStage.shift();
      if (!gone) break;
      gone.style.transform = `translateX(${parseFloat(gone.dataset.x ?? '0') - 1400}px)`;
      gone.style.opacity = '0';
      setTimeout(() => gone.remove(), 900);
    }
  }

  private armNudge(): void {
    clearTimeout(this.nudgeTimer);
    this.nudgeTimer = window.setTimeout(() => {
      if (this.hooks.canNudge()) void audio.say('vo_free_play', 1);
      this.armNudge();
    }, NUDGE_MS);
  }
}
