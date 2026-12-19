// Which language the game speaks and shows: English, or Latin American Spanish.
// The grown-up panel sets it; everything that names a letter, a dinosaur or a
// zone asks here, so no other module needs to know which language is on.

import { DINOS, LETTERS, dinoFor, type Dino, type Zone } from './dinos';
import { ES_DINOS, ES_LETTERS, ES_UI, ES_ZONES } from './spanish';

export type Lang = 'en' | 'es';

let current: Lang = 'en';

export const lang = (): Lang => current;

export function setLang(next: Lang): void {
  current = next;
  document.documentElement.lang = next;
}

/** The alphabet in play: Spanish adds Ñ after N. */
export const alphabet = (): string[] => (current === 'es' ? ES_LETTERS : LETTERS);

/** The dinosaurs in alphabet order, with the ñandú in Spanish. */
export const dinos = (): Dino[] => (current === 'es' ? ES_LETTERS.map(dinoFor) : DINOS);

/** A dinosaur's name, pronunciation guide and fact in the current language. */
export function words(d: Dino): { name: string; sayIt: string; fact: string } {
  return current === 'es' ? ES_DINOS[d.id] : d;
}

export const zoneName = (z: Zone): string => (current === 'es' ? ES_ZONES[z.id].name : z.name);

export const ui = {
  stillHiding: () => (current === 'es' ? ES_UI.stillHiding : 'Still hiding!'),
  findOnTrail: (letter: string) => (current === 'es' ? ES_UI.findOnTrail(letter) : `Find ${letter} on the trail.`),
  found: () => (current === 'es' ? ES_UI.found : 'FOUND'),
};
