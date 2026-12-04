// The Dinodex: a book of every dinosaur ever found. It keeps its pages across
// trails and resets, and closes itself after a quiet half minute.

import { dinoSVG, spriteOr } from './art';
import { audio } from './audio';
import { DINOS, dinoFor, type Dino } from './dinos';
import { byId } from './dom';
import { portrait } from './portrait';
import { cellStyle, has, meta } from './sheets';
import { loadList, save } from './storage';

/** The card illustration; without one, the first idle frame of the dinosaur's sheet. */
function cardArt(d: Dino, alt: string): string {
  const sheet = `dino_${d.id}_sheet`;
  if (has(`dino_${d.id}_card`) || !has(sheet)) return spriteOr(`dino_${d.id}_card`, dinoSVG(d), alt);
  const idle = meta(sheet)?.anims.idle ?? [0];
  return `<div role="img" aria-label="${alt}" style="width:100%;height:100%;${cellStyle(sheet, 0, idle[0])}"></div>`;
}

const DEX_KEY = 'dinoLetters:dex';
const AUTO_CLOSE_MS = 30000;

export interface DinodexHooks {
  /** How a letter is shown (upper or lower case). */
  cased(letter: string): string;
  /** Letters found on the current trail, which may not be saved to the book yet. */
  foundOnTrail(): string[];
  onClose(): void;
}

export class Dinodex {
  private el = byId('dex');
  private grid = byId('dexGrid');
  private card = byId('dexCard');
  private closeTimer = 0;

  constructor(private hooks: DinodexHooks) {
    byId('dexClose').addEventListener('click', () => this.close());
    this.el.addEventListener('pointerdown', (e) => {
      if (e.target === this.el) this.close();
    });
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  /** Save a find to the book the moment it happens, not when the book opens. */
  record(letter: string): void {
    save(DEX_KEY, [...new Set([...this.found(), letter])]);
  }

  open(): void {
    if (this.isOpen) return;
    audio.play('ui_dinodex_open');
    audio.duck(true);

    const found = new Set(this.found());
    this.grid.innerHTML = DINOS.map((d) => {
      const ok = found.has(d.letter);
      const label = ok ? d.name : `${d.letter}, still hiding`;
      return `<button type="button" class="dex-slot ${ok ? 'found' : 'locked'}" data-letter="${d.letter}" aria-label="${label}"><div class="mini">${cardArt(d, '')}</div><b>${this.hooks.cased(d.letter)}</b></button>`;
    }).join('');
    this.grid.querySelectorAll<HTMLElement>('.dex-slot').forEach((b) =>
      b.addEventListener('click', () => this.show(b.dataset.letter ?? 'A')),
    );

    this.card.hidden = true;
    this.el.hidden = false;
    void audio.say(found.size ? 'vo_dinodex_open' : 'vo_dinodex_empty', 2);
    this.armAutoClose();
  }

  /** Turn to a letter's page, or say it is still hiding. */
  show(letter: string): void {
    this.armAutoClose();
    audio.play(`sfx_note_${letter.toLowerCase()}`);
    this.grid.querySelectorAll<HTMLElement>('.dex-slot').forEach((s) => s.classList.toggle('lit', s.dataset.letter === letter));

    if (!this.found().includes(letter)) {
      this.card.hidden = true;
      void audio.sayAll([`vo_letter_${letter.toLowerCase()}`, 'vo_dinodex_locked'], 2);
      return;
    }

    const d = dinoFor(letter);
    audio.play('ui_page_turn');
    this.card.innerHTML = `<div class="big-letter">${letter}<span style="color:#6b6b7a;font-size:.7em"> ${letter.toLowerCase()}</span></div><div class="big-dino">${cardArt(d, d.name)}</div><div class="name">${d.name}</div><div class="sayit">${d.sayIt}</div><div class="fact">“${d.fact}”</div>`;
    this.card.hidden = false;
    this.card.onclick = () => {
      this.card.hidden = true;
      audio.play('ui_page_turn');
    };
    void audio.sayAll([`vo_isfor_${letter.toLowerCase()}`, `vo_fact_${d.id}`], 2);
    portrait.show(d, true);
  }

  close(): void {
    if (!this.isOpen) return;
    clearTimeout(this.closeTimer);
    this.el.hidden = true;
    portrait.hide();
    audio.play('ui_dinodex_close');
    audio.duck(false);
    audio.stopVoice();
    this.hooks.onClose();
  }

  private found(): string[] {
    return [...new Set([...loadList(DEX_KEY), ...this.hooks.foundOnTrail()])];
  }

  private armAutoClose(): void {
    clearTimeout(this.closeTimer);
    this.closeTimer = window.setTimeout(() => this.close(), AUTO_CLOSE_MS);
  }
}
