// The Dinodex: the Holo Field Journal. One dinosaur at a time: a parchment
// page with its letter and fact, and a holo screen that projects it. Arrows,
// the dots or a letter key turn the pages. It keeps its pages across trails
// and resets, and closes itself after a quiet half minute.

import { dinoSVG, speakerSVG } from './art';
import { audio } from './audio';
import { dinoFor, type Dino } from './dinos';
import { dinos, ui, words } from './language';
import { byId } from './dom';
import { portrait } from './portrait';
import { has, sheetHTML } from './sheets';
import { DELIVERED, SPRITE_BASE } from './sprites';
import { loadList, save } from './storage';

/** The dinosaur on the holo screen: its sheet, cheering then idle, or the placeholder. */
function holoArt(d: Dino, found: boolean): string {
  const id = `dino_${d.id}_sheet`;
  if (!has(id)) return dinoSVG(d);
  const html = sheetHTML(id, found ? 'cheer' : 'idle', '', '', found ? words(d).name : '');
  return found ? html.replace('data-anim="cheer"', 'data-anim="cheer" data-then="idle"') : html;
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
  private page = byId('dexPage');
  private holo = byId('dexHolo');
  private dots = byId('dexDots');
  private closeTimer = 0;
  private current = 'A';
  /** The music to go back to when the book closes. */
  private zoneMusic = '';

  constructor(private hooks: DinodexHooks) {
    byId('dexClose').addEventListener('click', () => this.close());
    byId('dexPrev').addEventListener('click', () => this.turn(-1));
    byId('dexNext').addEventListener('click', () => this.turn(1));
    this.el.addEventListener('pointerdown', (e) => {
      if (e.target === this.el) this.close();
    });
    this.dots.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('.dj-dot');
      if (!b) return;
      audio.play('ui_card_tap');
      this.show(b.dataset.letter ?? 'A');
    });
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  /** Save a find to the book the moment it happens, not when the book opens. */
  record(letter: string): void {
    save(DEX_KEY, [...new Set([...this.found(), letter])]);
  }

  /** Opens on the newest find, or on A when the book is empty. */
  open(): void {
    if (this.isOpen) return;
    audio.play('ui_dinodex_open');
    this.zoneMusic = audio.currentMusic;
    audio.music('music_dinodex');
    const found = this.found();
    this.current = found.length ? found[found.length - 1] : 'A';
    this.el.hidden = false;
    this.render(false);
    void audio.say(found.length ? 'vo_dinodex_open' : 'vo_dinodex_empty', 2);
    this.armAutoClose();
  }

  /** Turn to a letter's page and say it. */
  show(letter: string): void {
    this.armAutoClose();
    this.current = letter;
    audio.play(`sfx_note_${letter.toLowerCase()}`);
    audio.play('ui_page_turn');
    const d = this.render(true);
    if (!this.found().includes(letter)) {
      portrait.hide();
      void audio.sayAll([`vo_letter_${letter.toLowerCase()}`, 'vo_dinodex_locked'], 2);
      return;
    }
    void audio.sayAll([`vo_isfor_${letter.toLowerCase()}`, `vo_fact_${d.id}`], 2);
    portrait.show(d, true);
  }

  /** The next or previous page, wrapping round the alphabet. */
  turn(step: number): void {
    const all = dinos();
    const i = all.findIndex((d) => d.letter === this.current);
    this.show(all[(i + step + all.length) % all.length].letter);
  }

  private render(animate: boolean): Dino {
    const l = this.current;
    const d = dinoFor(l);
    const w = words(d);
    const found = new Set(this.found());
    const ok = found.has(l);
    const cased = this.hooks.cased(l);
    const astro = DELIVERED.astro_sheet;
    // Ñ's tilde rises above the capitals, so its page gives it room.
    this.page.innerHTML = `<div class="dj-letter${l === 'Ñ' ? ' tall' : ''}">${l}<span> ${l.toLowerCase()}</span></div>`
      + (ok
        ? `<div class="dj-name">${w.name}</div><div class="dj-sayit">${w.sayIt}</div><div class="dj-fact">“${w.fact}”</div>`
        : `<div class="dj-name">${ui.stillHiding()}</div><div class="dj-fact">${ui.findOnTrail(cased)}</div>`)
      + `<div class="dj-row"><button type="button" class="dj-hear" aria-label="Hear it again">${speakerSVG()}</button><div class="dj-stamp${ok ? (animate ? ' in' : '') : ' locked'}">${ok ? ui.found() : '?'}</div></div>`
      + `<div class="dj-astro" aria-hidden="true"><div class="astro-sheet" style="background-image:url(${SPRITE_BASE}${astro})"></div></div>`;
    (this.page.querySelector('.dj-hear') as HTMLElement).addEventListener('click', () => this.show(l));
    this.holo.querySelector('.dj-dino')?.remove();
    this.holo.querySelector('.dj-hint')?.remove();
    this.holo.insertAdjacentHTML('beforeend', `<div class="dj-dino${ok ? '' : ' locked'}${animate ? ' in' : ''}">${holoArt(d, ok)}</div>${ok ? '' : '<div class="dj-hint">?</div>'}`);
    this.dots.innerHTML = dinos().map((x) => {
      const f = found.has(x.letter);
      const label = f ? words(x).name : `${x.letter}, still hiding`;
      return `<button type="button" class="dj-dot${f ? ' found' : ''}${x.letter === l ? ' on' : ''}" data-letter="${x.letter}" aria-label="${label}">${this.hooks.cased(x.letter)}</button>`;
    }).join('');
    return d;
  }

  close(): void {
    if (!this.isOpen) return;
    clearTimeout(this.closeTimer);
    this.el.hidden = true;
    portrait.hide();
    audio.play('ui_dinodex_close');
    audio.music(this.zoneMusic);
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
