// Dino World: every sound the game can play, in one list.
//
// This list is the source of truth for the sound design brief
// (docs/dino-world/SOUND-LIST.md is generated from it by
// `npm run dino:lists`). The game only ever plays cues by id from here.
// Until a recording exists, each cue has a placeholder: a small Web Audio
// synth for music and effects, and the browser's speech voice for lines.
// When a file is delivered, drop it at `public/dino-world/audio/<file>` and
// add its id to RECORDED below; the game then plays the file instead.

import { DINOS, LETTERS, NANDU, PHONICS, LETTER_NAMES, ZONES, dinoFor } from './dinos';
import { ES_DINOS, ES_LETTERS, ES_LETTER_NAMES, ES_LINES, ES_ZONES, esLetterLine } from './spanish';

export type SoundGroup = 'music' | 'ambience' | 'sfx' | 'ui' | 'voice';

export interface SoundCue {
  id: string;
  group: SoundGroup;
  /** Path under public/dino-world/audio/. */
  file: string;
  /** When the game plays it. */
  when: string;
  /** Direction for the sound designer or voice actor. */
  notes: string;
  /** Voice lines only: the words. */
  text?: string;
  /** Loops seamlessly. */
  loop?: boolean;
  /** Placeholder synth recipe (see audio.ts) when there is no recording. */
  synth?: string;
}

/** Cue ids that have a delivered recording in public/dino-world/audio/. */
/** Letters whose "X is for ..." line is recorded. Add a letter here when its file arrives. */
const ISFOR_RECORDED = 'abcdefghijklmnopqrstuvwxyz';
/** Dinosaurs whose fact or hello line is not recorded yet. Remove an id here when its file arrives. */
const FACT_MISSING: string[] = [];
const HELLO_MISSING: string[] = [];
/** Per-letter narrator lines that are recorded, by kind. Add a letter here when its file arrives. */
const LETTER_RECORDED: Record<string, string> = { letter: 'abcdefghijklmnopqrstuvwxyz', phonics: 'abcdefghijklmnopqrstuvwxyz', press: 'abcdefghijklmnopqrstuvwxyz', find: 'abcdefghijklmnopqrstuvwxyz', here: 'abcdefghijklmnopqrstuvwxyz' };
/** Lines with a second take, played at random with the first (file name plus `_2`). */
export const VOICE_TAKES = ['vo_fact_xenoceratops', 'vo_fact_hadrosaurus', 'vo_hello_hadrosaurus', 'vo_hello_tyrannosaurus', 'vo_phonics_o'];

/** Spanish lines that are recorded, by cue id without the `es:` prefix: every Spanish twin.
 * The files play at 85% of the speed they were recorded at (ffmpeg atempo=0.85, pitch kept)
 * for second-language listeners; slow any new take the same way. */
const ES_RECORDED: string[] = [
  ...Object.keys(ES_LINES),
  ...ZONES.map((z) => `vo_zone_${z.id}`),
  ...['letter', 'press', 'find', 'here', 'isfor'].flatMap((kind) => ES_LETTERS.map((L) => `vo_${kind}_${L.toLowerCase()}`)),
  ...['name', 'hello', 'fact'].flatMap((kind) => [...DINOS, NANDU].map((d) => `vo_${kind}_${d.id}`)),
];

export const RECORDED: ReadonlySet<string> = new Set<string>([
  ...ES_RECORDED.map((id) => `es:${id}`),
  ...ISFOR_RECORDED.split('').map((l) => `vo_isfor_${l}`),
  ...DINOS.filter((d) => !FACT_MISSING.includes(d.id)).map((d) => `vo_fact_${d.id}`),
  ...DINOS.filter((d) => !HELLO_MISSING.includes(d.id)).map((d) => `vo_hello_${d.id}`),
  ...VOICE_TAKES.map((id) => `${id}_2`),
  ...Object.entries(LETTER_RECORDED).flatMap(([kind, ls]) => ls.split('').map((l) => `vo_${kind}_${l}`)),
  ...DINOS.map((d) => `vo_name_${d.id}`),
  'music_meadow', 'music_fern_forest', 'music_river_delta', 'music_volcano_ridge', 'music_canyon_nest',
  'music_free_play', 'music_dinodex', 'music_celebration',
  'amb_meadow', 'amb_fern_forest', 'amb_river_delta', 'amb_volcano_ridge', 'amb_canyon_nest',
  'ui_start', 'ui_dinodex_open', 'ui_dinodex_close', 'ui_page_turn', 'ui_card_tap', 'ui_grownup_hold', 'ui_grownup_open', 'ui_toggle', 'ui_dinodex_open_2',
  'vo_title', 'vo_intro', 'vo_welcome_back',
  'vo_hiding_small', 'vo_hiding_medium', 'vo_hiding_large', 'vo_hiding_huge', 'vo_hiding_kenzo',
  ...[1, 2, 3, 4, 5, 6].map((n) => `vo_praise_${n}`),
  ...[1, 2, 3, 4].map((n) => `vo_go_${n}`),
  ...ZONES.map((z) => `vo_zone_${z.id}`),
  'vo_milestone_5', 'vo_milestone_10', 'vo_milestone_15', 'vo_milestone_20', 'vo_all_found',
  'vo_space', 'vo_free_play', 'vo_other_key', 'vo_dinodex_open', 'vo_dinodex_empty', 'vo_dinodex_locked',
  'sfx_note_a', 'sfx_note_b', 'sfx_note_c', 'sfx_note_d', 'sfx_note_e', 'sfx_note_f', 'sfx_note_g', 'sfx_note_h', 'sfx_note_i', 'sfx_note_j', 'sfx_note_k', 'sfx_note_l', 'sfx_note_m', 'sfx_note_n', 'sfx_note_o', 'sfx_note_p', 'sfx_note_q', 'sfx_note_r', 'sfx_note_s', 'sfx_note_t', 'sfx_note_u', 'sfx_note_v', 'sfx_note_w', 'sfx_note_x', 'sfx_note_y', 'sfx_note_z', 'sfx_note_p_2',
  'sfx_roar_small', 'sfx_roar_medium', 'sfx_roar_large', 'sfx_roar_large_2', 'sfx_roar_huge', 'sfx_toot', 'sfx_bubble_burst',
  'sfx_giggle_wiggle', 'sfx_bush_rustle', 'sfx_bush_poof', 'sfx_reveal_tada', 'sfx_egg_fly', 'sfx_egg_land', 'sfx_egg_hatch', 'sfx_stone_light', 'sfx_footstep_explorer', 'sfx_footstep_small', 'sfx_footstep_medium', 'sfx_footstep_large', 'sfx_footstep_huge', 'sfx_zone_arrive', 'sfx_confetti', 'sfx_milestone', 'sfx_space_bar', 'sfx_other_key', 'sfx_fly_in', 'sfx_splash', 'sfx_geyser', 'sfx_chick_peep',
]);

const cues: SoundCue[] = [];
const add = (c: SoundCue) => cues.push(c);

// ── Music ────────────────────────────────────────────────────────────────
add({ id: 'music_title', group: 'music', file: 'music/title.ogg', loop: true, synth: 'music:title', when: 'Title screen, until the first key press', notes: 'Bright, bouncy, 100 to 110 BPM, marimba, ukulele and soft kick. 30 to 45 s seamless loop. Nothing sudden or loud; a toddler may be right next to the speaker.' });
for (const z of ZONES) {
  add({ id: `music_${z.id}`, group: 'music', file: `music/${z.id}.mp3`, loop: true, synth: `music:${z.id}`, when: `Walking and playing in ${z.name} (letters ${z.letters.split('').join(', ')})`, notes: zoneMusicNotes(z.id) });
}
add({ id: 'music_free_play', group: 'music', file: 'music/free_play.mp3', loop: true, synth: 'music:free', when: 'Free Play mode (every letter calls its dinosaur)', notes: 'Gentle, open groove with lots of space, so the per-letter notes played on top always sit in key (C major pentatonic). 60 s loop.' });
add({ id: 'music_dinodex', group: 'music', file: 'music/dinodex.mp3', loop: true, synth: 'music:dinodex', when: 'While the Dinodex book is open (replaces the zone music)', notes: 'Quiet music box or celesta version of the main theme. 20 s loop.' });
add({ id: 'music_celebration', group: 'music', file: 'music/celebration.mp3', synth: 'music:celebration', when: 'All 26 dinosaurs found', notes: 'Big happy 12 to 15 s parade fanfare with dinosaur stomps on the beat; ends on a held chord that can fade into Free Play music.' });

// ── Ambience ─────────────────────────────────────────────────────────────
const ambience: Record<string, string> = {
  meadow: 'Light breeze, songbirds far off, buzzing insects, the odd distant friendly sauropod hoot.',
  fern_forest: 'Leaves rustling, dripping water, chirps and clicks of small creatures, a soft woodpecker-like tap.',
  river_delta: 'Gentle river flow, little splashes, frogs, reeds swishing.',
  volcano_ridge: 'Warm wind, far low rumble (soft, not scary), bubbling mud, the occasional geyser hiss.',
  canyon_nest: 'Canyon breeze with a slight echo, pterosaur calls high above, chicks peeping from nests.',
};
for (const z of ZONES) {
  add({ id: `amb_${z.id}`, group: 'ambience', file: `ambience/${z.id}.mp3`, loop: true, when: `Under the music in ${z.name}`, notes: `${ambience[z.id]} 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch.` });
}

// ── Sound effects ────────────────────────────────────────────────────────
for (const L of LETTERS) {
  add({ id: `sfx_note_${L.toLowerCase()}`, group: 'sfx', file: `sfx/notes/${L.toLowerCase()}.mp3`, synth: `note:${L}`, when: `Every press of ${L}, right or not (the musical heart of "every key is happy")`, notes: `A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. ${L} is note ${LETTERS.indexOf(L) + 1} of 26.` });
}
add({ id: 'sfx_note_p_2', group: 'sfx', file: 'sfx/notes/p_2.mp3', synth: 'note:P', when: 'Every press of P (second take, picked at random with sfx_note_p)', notes: 'The P note, a second variation.' });
const sfx: [string, string, string, string][] = [
  ['sfx_correct', 'correct:', 'Right key pressed for the dinosaur on screen', 'Rising three-note chime plus a sparkle tail. Under 1 s. The happiest sound in the game.'],
  ['sfx_letter_pop', 'pop:', 'A letter bubble pops out of the pressed key and floats up', 'Soft bubbly "bloop". Under 0.3 s. Plays a lot, so it must never get annoying.'],
  ['sfx_bubble_burst', 'burst:', 'A floating letter bubble pops at the top of the sky', 'Tiny wet pop. Under 0.2 s.'],
  ['sfx_giggle_wiggle', 'wiggle:', 'Hidden dinosaur wiggles when a different key is pressed', 'Boing-boing spring wobble. Not a "wrong" buzz.'],
  ['sfx_bush_rustle', 'rustle:', 'The bush the dinosaur hides behind shakes', 'Leafy shake, 0.5 s.'],
  ['sfx_bush_poof', 'poof:', 'The bush pops away and the dinosaur jumps out', 'Leafy poof with a tiny whoosh.'],
  ['sfx_reveal_tada', 'tada:', 'Dinosaur lands after jumping out', 'Short "ta-da" sting on toy brass or kazoo.'],
  ['sfx_roar_small', 'roar:small', 'Small dinosaur cheers (F, J, O, V)', 'Chirpy squeak-roar, like a happy bird. Never scary.'],
  ['sfx_roar_medium', 'roar:medium', 'Medium dinosaur cheers (A, C, G, K, N, U, Z)', 'Playful growl-giggle.'],
  ['sfx_roar_large', 'roar:large', 'Large dinosaur cheers (E, H, I, L, M, P, Q, R, S, W, X, Y)', 'Big friendly honk or rumble, rounded and warm.'],
  ['sfx_roar_large_2', 'roar:large', 'Large dinosaur cheers (second take, picked at random with sfx_roar_large)', 'Big friendly honk or rumble, a second variation.'],
  ['sfx_roar_huge', 'roar:huge', 'Huge dinosaur cheers (B, D, T)', 'Deep, booming, happy roar with a smile in it. The T. rex roar is the star: big but silly.'],
  ['sfx_toot', 'toot:', 'Parasaurolophus cheers (plays with its roar)', 'Tuba or trombone "toot toot" through its crest.'],
  ['sfx_egg_fly', 'whoosh:', 'An egg flies from the dinosaur up into the egg row', 'Rising slide whistle, 0.6 s.'],
  ['sfx_egg_land', 'plink:', 'The egg lands in its slot in the egg row', 'Bright glockenspiel plink.'],
  ['sfx_egg_hatch', 'hatch:', 'An egg in the row cracks to show the dinosaur icon', 'Small crack plus a chick-like peep.'],
  ['sfx_stone_light', 'shimmer:', 'The letter stone next to a found dinosaur lights up', 'Warm magical shimmer, 1 s.'],
  ['sfx_footstep_explorer', 'step:explorer', 'Each step of Astro walking the trail', 'Soft padded step on grass. Three variations would be ideal (_1, _2, _3).'],
  ['sfx_footstep_small', 'step:small', 'Small dinosaur steps (Free Play run-in)', 'Light tippy-taps.'],
  ['sfx_footstep_medium', 'step:medium', 'Medium dinosaur steps', 'Soft thud.'],
  ['sfx_footstep_large', 'step:large', 'Large dinosaur steps', 'Heavier thud, still soft.'],
  ['sfx_footstep_huge', 'step:huge', 'Huge dinosaur steps (with a small screen shake)', 'Big, low, bouncy THOOM. Fun, not frightening.'],
  ['sfx_zone_arrive', 'zone:', 'Arriving in a new zone (the zone banner slides in)', 'Short welcome flourish, about 1.5 s, in the key of that zone music.'],
  ['sfx_confetti', 'confetti:', 'Confetti burst on the final dinosaur and on milestones', 'Party popper plus paper flutter.'],
  ['sfx_milestone', 'milestone:', 'Every fifth dinosaur found', 'Mini fanfare, 2 s.'],
  ['sfx_space_bar', 'space:', 'Space bar pressed (replays the prompt)', 'Friendly "boop" with a slight echo.'],
  ['sfx_other_key', 'other:', 'Any non-letter key (numbers, arrows, Enter, Shift...)', 'Cartoon spring "boing". Every key does something.'],
  ['sfx_fly_in', 'flyin:', 'Pterosaur flies across the sky (ambient, each pass)', 'Soft wing flaps passing left to right.'],
  ['sfx_splash', 'splash:', 'River Delta dinosaur jumps out next to water', 'Small playful splash.'],
  ['sfx_geyser', 'geyser:', 'Geyser puffs on Volcano Ridge (ambient, every few seconds at random)', 'Soft hiss and bubble, not loud.'],
  ['sfx_chick_peep', 'peep:', 'Hatchlings in Canyon Nest (ambient, every few seconds at random, and on the final celebration)', 'Two or three tiny peeps.'],
];
for (const [id, synth, when, notes] of sfx) {
  add({ id, group: 'sfx', file: `sfx/${id.replace(/^sfx_/, '')}.mp3`, synth, when, notes });
}

// ── UI ───────────────────────────────────────────────────────────────────
const ui: [string, string, string, string][] = [
  ['ui_start', 'start:', 'First key press or tap on the title screen', 'Big happy "let\'s go" whoosh-chime.'],
  ['ui_dinodex_open', 'book:open', 'Dinodex book opens (picked at random with ui_dinodex_open_2)', 'Book thump and page flutter.'],
  ['ui_dinodex_open_2', 'book:open', 'Dinodex book opens (second take, picked at random)', 'Book thump and page flutter, a second variation.'],
  ['ui_dinodex_close', 'book:close', 'Dinodex book closes', 'Soft book close.'],
  ['ui_page_turn', 'page:', 'Turning between Dinodex cards', 'Paper page turn.'],
  ['ui_card_tap', 'tap:', 'Tapping a Dinodex card or an on-screen key', 'Soft wooden tap.'],
  ['ui_grownup_hold', 'hold:', 'Holding the grown-up button (a rising tone while held; stops if let go early)', 'Rising tone, 1.5 s.'],
  ['ui_grownup_open', 'open:', 'Grown-up settings panel opens', 'Neutral click.'],
  ['ui_toggle', 'toggle:', 'Changing a grown-up setting', 'Small switch click.'],
];
for (const [id, synth, when, notes] of ui) {
  add({ id, group: 'ui', file: `ui/${id.replace(/^ui_/, '')}.mp3`, synth, when, notes });
}

// ── Voice ────────────────────────────────────────────────────────────────
// Narrator: one warm, clear, slow voice (think a favourite preschool teacher).
// Dinosaur lines: each dinosaur may have its own character voice.
const say = (id: string, file: string, text: string, when: string, notes = 'Narrator.') =>
  add({ id, group: 'voice', file: `voice/${file}.mp3`, text, when, notes });

say('vo_title', 'narrator/title', 'Dino Letters! Press any key to play!', 'Title screen, on load and every 20 s');
say('vo_intro', 'narrator/intro', "Hi! I'm Astro. Let's find all the dinosaurs! Each one is hiding. Press its letter to say hello!", 'First start of the trail');
say('vo_welcome_back', 'narrator/welcome_back', "Welcome back! Let's find more dinosaurs!", 'Starting with saved progress');
for (const L of LETTERS) {
  const l = L.toLowerCase();
  say(`vo_letter_${l}`, `letters/${l}`, LETTER_NAMES[L], `Any press of ${L}, and on the Dinodex`, `Narrator says the letter name only: "${L}". Clear and bright.`);
  say(`vo_phonics_${l}`, `phonics/${l}`, PHONICS[L], `"Sound it out" hint for ${L}`, `Narrator says the letter sound (/${PHONICS[L]}/), cleanly, no vowel tail where possible.`);
  say(`vo_press_${l}`, `press/${l}`, `Press ${LETTER_NAMES[L]}!`, `Prompt when the ${L} dinosaur is hiding`, `Narrator: "Press ${L}!" Cheerful invitation.`);
  say(`vo_find_${l}`, `find/${l}`, `Can you find ${LETTER_NAMES[L]}? Look for the glowing key!`, `Re-prompt after a few other keys or 8 s idle`, 'Narrator, encouraging, slower.');
  say(`vo_here_${l}`, `here/${l}`, `${LETTER_NAMES[L]} is right here! The bouncing key!`, 'Strong hint after several other keys', 'Narrator, warm and helpful, never disappointed.');
}
for (const d of DINOS) {
  const l = d.letter.toLowerCase();
  say(`vo_isfor_${l}`, `is_for/${l}`, `${LETTER_NAMES[d.letter]} is for ${d.speak}!`, `Right key pressed for ${d.name}`, `Narrator: "${d.letter} is for ${d.name}!" Big excitement.`);
  say(`vo_name_${d.id}`, `names/${d.id}`, d.speak, `Tapping ${d.name} or its Dinodex card`, `Narrator says the name slowly and clearly: ${d.sayIt}.`);
  say(`vo_hello_${d.id}`, `dinos/${d.id}_hello`, `Hi! I'm ${d.speak}!`, `${d.name} after it jumps out`, `${d.name} in its own character voice. Size: ${d.size}.`);
  say(`vo_fact_${d.id}`, `dinos/${d.id}_fact`, d.fact, `${d.name} right after its hello`, `${d.name} in its own character voice.`);
}
for (const id of VOICE_TAKES) {
  const cue = cues.find((c) => c.id === id)!;
  const file = cue.file.replace(/^voice\//, '').replace(/\.mp3$/, '');
  say(`${id}_2`, `${file}_2`, cue.text ?? '', `${cue.when} (second take, picked at random)`, 'A second take of the same line.');
}
// Hiding giggles: one per size class, shared by every dinosaur of that size, plus a special Kenzo line.
const hiding: Record<string, string> = { small: 'Hee hee hee!', medium: 'Hee hee, can\'t see me!', large: 'Ho ho, I\'m hiding!', huge: 'Hoo hoo, find me!' };
for (const [size, t] of Object.entries(hiding)) say(`vo_hiding_${size}`, `dinos/hiding_${size}`, t, `A hidden ${size} dinosaur giggles behind the bush when other keys are pressed`, `A playful dino voice sized for ${size} dinosaurs, very short.`);
say('vo_hiding_kenzo', 'dinos/hiding_kenzo', 'Hee hee!', 'Sometimes plays instead of the size giggle (1 in 5, never twice in a row)', 'The special Kenzo line, recorded by Erikk. The text here is only the browser-voice fallback.');
const praise = ['Great job!', 'You found it!', 'Hooray!', 'Wow, well done!', 'Yay!', 'Super!'];
praise.forEach((t, i) => say(`vo_praise_${i + 1}`, `narrator/praise_${i + 1}`, t, 'Right key, picked at random (never the same twice in a row)'));
const go = ["Let's go!", 'Off we go!', 'Who is next?', "Let's find another one!"];
go.forEach((t, i) => say(`vo_go_${i + 1}`, `narrator/go_${i + 1}`, t, 'Astro starts walking to the next dinosaur'));
for (const z of ZONES) say(`vo_zone_${z.id}`, `narrator/zone_${z.id}`, `Welcome to the ${z.name}!`, `Arriving in ${z.name}`);
say('vo_milestone_5', 'narrator/milestone_5', 'Five dinosaurs! Amazing!', 'Fifth dinosaur found');
say('vo_milestone_10', 'narrator/milestone_10', 'Ten dinosaurs! You are a dino explorer!', 'Tenth dinosaur found');
say('vo_milestone_15', 'narrator/milestone_15', 'Fifteen dinosaurs! Wow!', 'Fifteenth dinosaur found');
say('vo_milestone_20', 'narrator/milestone_20', 'Twenty dinosaurs! Almost there!', 'Twentieth dinosaur found');
say('vo_all_found', 'narrator/all_found', 'You found all the dinosaurs! You know your whole keyboard! Hooray!', 'All 26 found');
say('vo_free_play', 'narrator/free_play', 'Press any letter to call a dinosaur!', 'Start of Free Play, and every 20 s of idle in Free Play');
say('vo_space', 'narrator/space', 'That is the big space bar! It helps me say it again.', 'First press of the space bar');
say('vo_other_key', 'narrator/other_key', 'Boing! Try a letter key!', 'Third non-letter key in a row');
say('vo_dinodex_open', 'narrator/dinodex_open', 'Here are your dinosaur friends!', 'Dinodex opens');
say('vo_dinodex_empty', 'narrator/dinodex_empty', 'Your book is empty. Let\'s find some dinosaurs!', 'Dinodex opens with nothing found');
say('vo_dinodex_locked', 'narrator/dinodex_locked', 'Still hiding! Let\'s find them on the trail.', 'Tapping a dinosaur in the Dinodex that is not found yet');

// ── Spanish voice ────────────────────────────────────────────────────────
// Every Spanish line is the twin of an English cue, with the same id after
// `es:` and the same file under voice/es/. A cue with no twin (the Kenzo
// giggle) plays its English recording in Spanish mode too. Ñ files are named
// "enye" to keep file names plain ASCII.
const ES_NOTES = 'Narrator, Latin American Spanish: the same voice as the English lines.';
const sayEs = (id: string, file: string, text: string, when: string, notes = ES_NOTES): void =>
  add({ id: `es:${id}`, group: 'voice', file: `voice/es/${file}.mp3`, text, when: `Spanish mode: ${when}`, notes });
const twin = (id: string): SoundCue => {
  const cue = cues.find((c) => c.id === id);
  if (!cue) throw new Error(`Spanish line ${id} has no English cue`);
  return cue;
};

for (const [id, text] of Object.entries(ES_LINES)) {
  const en = twin(id);
  sayEs(id, en.file.replace(/^voice\//, '').replace(/\.mp3$/, ''), text, en.when, en.notes.startsWith('Narrator') ? ES_NOTES : `${en.notes} Latin American Spanish.`);
}
for (const z of ZONES) sayEs(`vo_zone_${z.id}`, `narrator/zone_${z.id}`, ES_ZONES[z.id].arrive, `Arriving in ${z.name}`);
for (const L of ES_LETTERS) {
  const l = L.toLowerCase();
  const file = L === 'Ñ' ? 'enye' : l;
  const d = L === 'Ñ' ? NANDU : dinoFor(L);
  const es = ES_DINOS[d.id];
  sayEs(`vo_letter_${l}`, `letters/${file}`, ES_LETTER_NAMES[L], `Any press of ${L}, and on the Dinodex`, `Narrator says the Spanish letter name only: "${ES_LETTER_NAMES[L]}".`);
  sayEs(`vo_press_${l}`, `press/${file}`, esLetterLine.press(L), `Prompt when the ${L} dinosaur is hiding`);
  sayEs(`vo_find_${l}`, `find/${file}`, esLetterLine.find(L), 'Re-prompt after a few other keys or 8 s idle', `${ES_NOTES} Encouraging, slower.`);
  sayEs(`vo_here_${l}`, `here/${file}`, esLetterLine.here(L), 'Strong hint after several other keys', `${ES_NOTES} Warm, never disappointed.`);
  sayEs(`vo_isfor_${l}`, `is_for/${file}`, esLetterLine.isFor(L, es.speak), `Right key pressed for ${es.name}`, `${ES_NOTES} Big excitement.`);
  sayEs(`vo_name_${d.id}`, `names/${d.id}`, es.speak, `Tapping ${es.name} or its Dinodex card`, `${ES_NOTES} Slowly and clearly: ${es.sayIt}.`);
  sayEs(`vo_hello_${d.id}`, `dinos/${d.id}_hello`, `¡Hola! ¡Soy ${es.speak}!`, `${es.name} after it jumps out`, `${es.name} in the same character voice as its English lines. Size: ${d.size}.`);
  sayEs(`vo_fact_${d.id}`, `dinos/${d.id}_fact`, es.fact, `${es.name} right after its hello`, `${es.name} in the same character voice as its English lines.`);
}

function zoneMusicNotes(id: string): string {
  switch (id) {
    case 'meadow': return 'Sunny, skipping theme on ukulele and glockenspiel, 104 BPM, C major. The main theme. 60 s loop.';
    case 'fern_forest': return 'Same theme, softer: kalimba, shakers, wood blocks, 96 BPM. 60 s loop.';
    case 'river_delta': return 'Same theme, flowing: harp or plucked strings, water-drop percussion, 92 BPM. 60 s loop.';
    case 'volcano_ridge': return 'Same theme, warm and adventurous: low marimba, tom drums (gentle), 100 BPM. Exciting, never scary. 60 s loop.';
    default: return 'Same theme, golden-hour: whistles, acoustic guitar, hand claps, 108 BPM, building toward the finale. 60 s loop.';
  }
}

export const SOUNDS: readonly SoundCue[] = cues;
export const SOUND_BY_ID: ReadonlyMap<string, SoundCue> = new Map(cues.map((c) => [c.id, c]));
