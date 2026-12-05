// Dino World: every sprite, animation and background the game needs.
//
// This list is the source of truth for the sprite design brief
// (docs/dino-world/SPRITE-LIST.md is generated from it by
// `npm run dino:lists`). Until art lands, art.ts draws an SVG placeholder for
// each. When a file is delivered, put it at `public/dino-world/sprites/<file>`
// and add `id: file` to DELIVERED; the game shows it in place of the
// placeholder.
//
// Sizes follow the Atlas art conventions in atlas/roadmap/dino-world.md
// (source art at 2× logical size, size classes for the dinosaurs), so the
// same sheets can be used by the Bevy Dino World later.

import { SHEETS } from './delivered';
import { DINOS, LETTERS, ZONES } from './dinos';

export const SPRITE_BASE = '/dino-world/sprites/';

/** Delivered sprite files, by sprite id (the art pack lives in delivered.ts). */
export const DELIVERED: Readonly<Record<string, string>> = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([id, m]) => [id, m.file])),
  astro_sheet: 'cast/astro/sheet.webp',
  astro_portrait: 'cast/astro/portrait.webp',
};

export type SpriteGroup = 'character' | 'dinosaur' | 'world' | 'prop' | 'fx' | 'ui' | 'dinodex' | 'spacemap' | 'font';

export interface Anim {
  name: string;
  frames: number;
  loop: boolean;
  notes: string;
}

export interface SpriteSpec {
  id: string;
  group: SpriteGroup;
  file: string;
  /** Source size in px (per frame for sheets). */
  size: string;
  /** Static images list no animations. */
  anims?: Anim[];
  notes: string;
}

const specs: SpriteSpec[] = [];
const add = (s: SpriteSpec) => specs.push(s);
const a = (name: string, frames: number, loop: boolean, notes: string): Anim => ({ name, frames, loop, notes });

const CELL: Record<string, string> = {
  small: '192 × 256 (48 × 64 logical, pivot 96, 248)',
  medium: '384 × 384 (96 × 96 logical, pivot 192, 376)',
  large: '640 × 512 (160 × 128 logical, pivot 320, 500)',
  huge: '768 × 768 (192 × 192 logical, pivot 384, 756)',
};

// ── The explorer ─────────────────────────────────────────────────────────
add({
  id: 'astro_sheet', group: 'character', file: 'cast/astro/sheet.webp', size: '384 × 512 per cell, pivot 192, 496',
  notes: 'Astro the Archivist in field gear (safari hat, satchel, the Dinodex book). Facing right only; the trail scrolls left to right. Chunky, round, readable at small size.',
  anims: [
    a('idle', 4, true, 'Breathing, small hat wobble'),
    a('walk', 6, true, 'Happy bouncy walk along the trail (about 8 fps)'),
    a('point', 4, false, 'Points at the bush where a dinosaur is hiding, then holds'),
    a('look_keyboard', 4, false, 'Glances down toward the keyboard while the prompt plays'),
    a('cheer', 6, false, 'Jumps with both arms up when a dinosaur is found'),
    a('wave', 6, true, 'Waves at the dinosaur that just said hello'),
    a('giggle', 4, false, 'Little laugh when a different letter is pressed (never sad or disappointed)'),
    a('book_open', 6, false, 'Opens the Dinodex and holds it up'),
    a('dance', 8, true, 'Victory dance at the end'),
  ],
});
add({ id: 'astro_portrait', group: 'character', file: 'cast/astro/portrait.webp', size: '256 × 256, 4 mouth shapes', notes: 'Astro head for the title screen and the intro line. Mouth shapes: closed, open, wide, smile.' });

// ── The 26 dinosaurs ─────────────────────────────────────────────────────
for (const d of DINOS) {
  add({
    id: `dino_${d.id}_sheet`, group: 'dinosaur', file: `cast/dinos/${d.id}/sheet.png`, size: CELL[d.size],
    notes: `${d.letter} for ${d.name} (${d.size}, ${d.body}, ${d.diet}). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "${d.fact}"`,
    anims: [
      a('hide_peek', 4, true, 'Behind the bush: only the top of the head and eyes peek over, blinking and looking around'),
      a('giggle', 4, false, 'Still hidden: wiggles and giggles when a different key is pressed'),
      a('jump_out', 6, false, 'Bursts up and out from behind the bush, lands with a little squash'),
      a('cheer', 6, false, `Happy celebration in character (${cheerFor(d.id)})`),
      a('talk', 4, true, 'Mouth open and close while its hello and fact play'),
      a('idle', 4, true, 'Breathing, tail sway, blinks'),
      a('wave', 4, true, 'Waves a foot, tail or head bob goodbye as Astro walks on'),
      a('walk', 6, true, 'Trots in from the side (Free Play) or follows the parade (finale)'),
      a('happy_bounce', 4, false, 'Already found: bounces when its letter is pressed again'),
    ],
  });
  add({ id: `dino_${d.id}_card`, group: 'dinosaur', file: `cast/dinos/${d.id}/card.png`, size: '512 × 640', notes: `${d.name} illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet.` });
  add({ id: `dino_${d.id}_portrait`, group: 'dinosaur', file: `cast/dinos/${d.id}/portrait.png`, size: '4 × 2 faces, 512 × 512 each', notes: `${d.name} expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. ${['ankylosaurus', 'brachiosaurus', 'ceratosaurus', 'diplodocus', 'edmontosaurus', 'fukuiraptor', 'gallimimus', 'juravenator', 'kentrosaurus', 'lambeosaurus', 'maiasaura', 'nodosaurus', 'oviraptor', 'parasaurolophus', 'qianzhousaurus', 'rajasaurus', 'stegosaurus', 'tyrannosaurus', 'utahraptor', 'velociraptor', 'hadrosaurus', 'wuerhosaurus', 'xenoceratops', 'yutyrannus', 'zuniceratops'].includes(d.id) ? 'The 8-face sheet is delivered.' : 'Only the older 4-face strip is in so far: send the 8-face sheet.'}` });
  add({ id: `dino_${d.id}_icon`, group: 'dinosaur', file: `cast/dinos/${d.id}/icon.png`, size: '96 × 96', notes: `${d.name} head icon, shown in its hatched egg in the egg row and in the Dinodex grid.` });
}

// ── World: five zones plus the title ─────────────────────────────────────
add({ id: 'title_background', group: 'world', file: 'scenes/title/background.png', size: '1920 × 1080', notes: 'No longer needed: the title is now built live from the Sunny Meadow layers, corners and butterfly, with HD Astro and two dinosaurs.' });
for (const z of ZONES) {
  const base = `scenes/${z.id}`;
  add({ id: `${z.id}_sky`, group: 'world', file: `${base}/sky.png`, size: '1920 × 1080 (1672 × 941 is fine)', notes: `${z.name} sky (letters ${z.letters}). Static, does not scroll. Placeholder colours ${z.skyTop} → ${z.skyBottom}.` });
  add({ id: `${z.id}_far`, group: 'world', file: `${base}/far.png`, size: '2400 × 600, tiles horizontally', notes: `${z.name} far layer (scrolls at 0.15×): ${farNotes(z.id)}` });
  add({ id: `${z.id}_near`, group: 'world', file: `${base}/near.png`, size: '2000 × 600, tiles horizontally', notes: `${z.name} near layer (scrolls at 0.45×): ${nearNotes(z.id)}` });
  add({ id: `${z.id}_ground`, group: 'world', file: `${base}/ground.png`, size: '512 × 360, tiles horizontally', notes: `${z.name} ground strip under the trail with a dirt path through it.` });
  add({ id: `${z.id}_props`, group: 'world', file: `${base}/props.png`, size: 'a strip of 5–6 separate props on transparency (any size; I pack them)', notes: `${z.name} small trail props: ${propNotes(z.id)}. A butterfly or other flyer in the strip becomes the zone's flyer.` });
  add({ id: `${z.id}_fore_left`, group: 'world', file: `${base}/fore.png`, size: 'one wide plate (about 2172 × 724) with a plant cluster in each bottom corner', notes: `${z.name} foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right.` });
  add({ id: `${z.id}_flyer`, group: 'world', file: `${base}/flyer.png`, size: '160 × 160, 1 pose', notes: `${z.name} small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap.` });
  add({ id: `${z.id}_banner`, group: 'world', file: `${base}/banner.png`, size: '1200 × 240', notes: `Zone banner art for "${z.name}" arrival (the name is drawn as text on top).` });
}
add({ id: 'zone_gate', group: 'world', file: 'scenes/shared/zone_gate.png', size: '384 × 512, 2 states', notes: 'Vine archway that marks the border between zones; closed and open states. Astro walks through it.' });
add({ id: 'pterosaur_flyby', group: 'world', file: 'scenes/shared/pterosaur.png', size: '192 × 128 per frame', notes: 'Ambient flier across the sky.', anims: [a('flap', 6, true, 'Glides across left to right')] });
add({ id: 'cloud_set', group: 'world', file: 'scenes/shared/clouds.png', size: '512 × 256 per cell, 4 cells', notes: 'Soft clouds that drift slowly across the sky in every zone.' });

// ── Props ────────────────────────────────────────────────────────────────
ZONES.forEach((z) => {
  add({ id: `${z.id}_bush`, group: 'prop', file: `props/bushes/${z.id}_bush.png`, size: '3 × 2 frames, about 500 × 350 each', notes: `${z.name} hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle.`, anims: [a('sway', 3, true, 'Gentle sway'), a('rustle', 3, false, 'Squash, bounce with leaves, settle')] });
  add({ id: `${z.id}_bush_front`, group: 'prop', file: `props/bushes/${z.id}_front.png`, size: 'about 1200 × 160-220', notes: `${z.name} strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs.` });
});
for (const L of LETTERS) {
  add({ id: `stone_${L.toLowerCase()}`, group: 'prop', file: `props/stones/${L.toLowerCase()}.png`, size: '180 × 200, 2 states', notes: `Carved trail stone with "${L}". Dim until ${L} is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.)` });
}

// ── FX ───────────────────────────────────────────────────────────────────
const fx: [string, string, number, boolean, string][] = [
  ['fx_letter_bubble', '256 × 256', 1, false, 'Round soap-bubble that the pressed letter floats up in (the letter is drawn as text inside). Tinted per letter.'],
  ['fx_bubble_pop', '256 × 256', 6, false, 'The letter bubble popping at the top of the sky'],
  ['fx_key_sparkle', '192 × 192', 6, false, 'Sparkle burst on the on-screen key when any key is pressed'],
  ['fx_hint_ring', '192 × 192', 8, true, 'Pulsing ring around the target key on the on-screen keyboard'],
  ['fx_hint_hand', '128 × 128', 6, true, 'Cartoon pointing hand that bobs over the target key after several other keys'],
  ['fx_leaf_burst', '512 × 512', 8, false, 'Leaves flying out when the bush poofs'],
  ['fx_star_burst', '512 × 512', 10, false, 'Stars and hearts burst on a correct key'],
  ['fx_egg_trail', '128 × 128', 6, true, 'Sparkle trail behind the egg flying to the egg row'],
  ['fx_stone_glow', '256 × 256', 6, true, 'Glow on a lit letter stone'],
  ['fx_footstep_dust', '128 × 64', 6, false, 'Dust puff under walking feet'],
  ['fx_ground_thump', '512 × 128', 6, false, 'Ring on the ground under huge dinosaurs (with screen shake)'],
  ['fx_confetti', '1920 × 1080', 16, false, 'Full-screen confetti for milestones and the finale. Not used: the delivered strip is 30720 px wide, and the game draws confetti in code'],
  ['fx_zzz', '96 × 96', 6, true, 'Sleepy Zs (title screen dinosaurs, and an idle dinosaur after 30 s)'],
  ['fx_splash', '192 × 192', 8, false, 'River Delta splash'],
  ['fx_steam', '128 × 256', 8, true, 'Geyser and volcano steam puffs'],
  ['fx_hearts', '128 × 128', 6, false, 'Little hearts over a dinosaur when it is tapped'],
];
for (const [id, size, frames, loop, notes] of fx) add({ id, group: 'fx', file: `fx/${id.replace(/^fx_/, '')}.png`, size: `${size} per frame`, notes, anims: [a('play', frames, loop, loop ? 'Loops' : 'One shot')] });

// ── UI ───────────────────────────────────────────────────────────────────
add({ id: 'ui_logo', group: 'ui', file: 'ui/logo.png', size: 'about 1380 × 1055, transparent', notes: 'Game logo "Dino Letters": a baby dinosaur hatching from an egg above the lettering, with leaves and a waterfall.' });
add({ id: 'ui_press_any_key', group: 'ui', file: 'ui/press_any_key.png', size: '640 × 160, 2 frames', notes: 'Pulsing keycap graphic on the title screen. Picture-only (a key being pressed by a finger) so non-readers get it.' });
add({ id: 'ui_keycap', group: 'ui', file: 'ui/keycap.png', size: '160 × 160, 5 states', notes: 'One blank keycap, letters drawn at runtime. States: normal, pressed, target (glowing), hint (bouncing, brighter), found (with a tiny star). Also a version with the F and J home-row bump.' });
add({ id: 'ui_keycap_wide', group: 'ui', file: 'ui/keycap_wide.png', size: '960 × 160, 3 states', notes: 'Space bar keycap with a speaker icon ("hear it again"). States: normal, pressed, glowing.' });
add({ id: 'ui_keyboard_frame', group: 'ui', file: 'ui/keyboard_frame.png', size: '2200 × 720, 9-slice', notes: 'Chunky wooden or stone "keyboard tray" that holds the on-screen keys at the bottom of the screen.' });
add({ id: 'ui_finger_colors', group: 'ui', file: 'ui/finger_colors.png', size: '160 × 160, 8 tints', notes: 'Optional keycap tints by finger (grown-up setting), matching common typing-tutor finger colours.' });
add({ id: 'ui_prompt_card', group: 'ui', file: 'ui/prompt_card.png', size: '480 × 360, 9-slice', notes: 'Speech-bubble card at the top of the screen showing the big target letter, upper and lower case (B b).' });
add({ id: 'ui_speaker', group: 'ui', file: 'ui/speaker.png', size: '96 × 96, 2 states', notes: 'Replay button on the prompt card (normal, playing).' });
add({ id: 'ui_egg_slot', group: 'ui', file: 'ui/egg_slot.png', size: '80 × 100, 4 states', notes: 'Egg row along the top (26 slots): empty nest, egg, cracking, hatched (dinosaur icon shows through). The progress bar a non-reader can follow.', anims: [a('crack', 4, false, 'Egg cracks open to show the icon'), a('wobble', 4, true, 'The next egg to find wobbles')] });
add({ id: 'ui_book_button', group: 'ui', file: 'ui/book_button.png', size: '160 × 160, 3 states', notes: 'Dinodex book button in the top corner (normal, pressed, new-page sparkle).' });
add({ id: 'ui_grownup_button', group: 'ui', file: 'ui/grownup_button.png', size: '96 × 96, 2 states + ring', notes: 'Small gear button for grown-ups; press and hold fills a ring before the settings open.' });
add({ id: 'ui_panel', group: 'ui', file: 'ui/panel.png', size: '1200 × 900, 9-slice', notes: 'Grown-up settings panel background (plain and calm; this one is for adults).' });
add({ id: 'ui_toggle', group: 'ui', file: 'ui/toggle.png', size: '128 × 64, 2 states', notes: 'On/off switch for settings.' });
add({ id: 'ui_rotate_hint', group: 'ui', file: 'ui/rotate_hint.png', size: '384 × 384, 4 frames', notes: 'A phone turning sideways, for portrait phones.', anims: [a('turn', 4, true, 'Rotates 90 degrees and back')] });
add({ id: 'ui_mode_icons', group: 'ui', file: 'ui/mode_icons.png', size: '128 × 128 per cell, 3 cells', notes: 'Mode icons: Trail (footprints A to Z), Mixed-up (shuffled eggs), Free Play (a dinosaur running in).' });

// ── Dinodex ──────────────────────────────────────────────────────────────
// The Dinodex is the Holo Field Journal: a parchment page and a glass holo screen. It is drawn in CSS today; these replace the CSS look.
add({ id: 'dex_journal', group: 'dinodex', file: 'dinodex/journal.png', size: '1600 × 900', notes: 'Holo Field Journal frame: dark leather and brass case with two windows, left for a parchment page, right for a glass holo screen. Leave both windows empty (transparent).' });
add({ id: 'dex_page', group: 'dinodex', file: 'dinodex/page.png', size: '760 × 760, tiles', notes: 'Parchment page texture with a faint hex grid, for the left page.' });
add({ id: 'dex_holo_base', group: 'dinodex', file: 'dinodex/holo_base.png', size: '512 × 160 per frame', notes: 'Round brass projector the dinosaur hologram stands on, with a cyan glow.', anims: [a('glow', 6, true, 'Glow pulses')] });
add({ id: 'dex_buttons', group: 'dinodex', file: 'dinodex/buttons.png', size: '128 × 128 per cell, 4 cells × 2 states', notes: 'Brass buttons: previous, next, close, hear-it; up and pressed.' });
add({ id: 'dex_stamp', group: 'dinodex', file: 'dinodex/stamp.png', size: '256 × 256', notes: 'FOUND stamp that thumps onto the page of a found dinosaur.', anims: [a('stamp', 6, false, 'Thump')] });
add({ id: 'dex_complete_banner', group: 'dinodex', file: 'dinodex/complete_banner.png', size: '1200 × 300', notes: 'Ribbon banner for the finished book (text drawn at runtime).' });
add({ id: 'dex_silhouette', group: 'dinodex', file: 'dinodex/silhouette.png', size: 'n/a', notes: 'No art needed: still-hiding dinosaurs show as a dark hologram made in code.' });

// ── Space map (Shift+M) ──────────────────────────────────────────────────
// A storybook star map of the Dino World planet, opened with Shift+M (a
// grown-up shortcut: Shift+M is easy to hit by chance, so a lone M stays a
// letter) or the map button. It shows the five zones as pins, where Astro is
// on the trail and the Crescent parked in orbit, and later flies back to the
// Atlas star map. Three star layers drift at different speeds, like the star
// map on the Atlier's bridge.
add({ id: 'map_space_bg', group: 'spacemap', file: 'spacemap/space_bg.png', size: '1920 × 1080', notes: 'Deep, friendly night sky: navy to soft purple, no scary black. Static, does not scroll.' });
add({ id: 'map_stars_far', group: 'spacemap', file: 'spacemap/stars_far.png', size: '2560 × 1080, tiles horizontally', notes: 'Far star layer (drifts at 0.1×): many tiny, dim stars.' });
add({ id: 'map_nebula', group: 'spacemap', file: 'spacemap/nebula.png', size: '2560 × 1080, tiles horizontally', notes: 'Middle layer (drifts at 0.25×): soft pastel nebula clouds, a few with dinosaur-shaped edges if you can sneak them in.' });
add({ id: 'map_stars_near', group: 'spacemap', file: 'spacemap/stars_near.png', size: '2560 × 1080, tiles horizontally', notes: 'Near star layer (drifts at 0.5×): fewer, bigger, round twinkly stars.', anims: [a('twinkle', 4, true, 'A handful of stars twinkle; the rest stay still')] });
add({ id: 'map_dino_planet', group: 'spacemap', file: 'spacemap/dino_planet.png', size: '768 × 768 per frame', notes: 'The Dino World planet, big and centred. Green continents, a blue river, the smiling volcano and the red canyon all visible, a friendly long-neck silhouette on the horizon. 16 frames to match the Atlas planet spin.', anims: [a('spin', 16, true, 'Turns slowly in place'), a('zoom_in', 6, false, 'Grows to fill the screen when the map opens')] });
add({ id: 'map_zone_pins', group: 'spacemap', file: 'spacemap/zone_pins.png', size: '160 × 192 per cell, 5 zones × 3 states', notes: 'One pin per zone (Meadow, Fern Forest, River Delta, Volcano Ridge, Canyon Nest), each with its zone icon. States: not reached (grey), current (glowing, bounces), finished (gold with a star). Zone names are drawn as text.', anims: [a('bounce', 4, true, 'The current zone pin bounces')] });
add({ id: 'map_route', group: 'spacemap', file: 'spacemap/route.png', size: '64 × 64 per cell, 3 cells', notes: 'Dotted footprint trail between the pins: dim dot, lit dot, footprint. Laid along a path in code.' });
add({ id: 'map_astro_marker', group: 'spacemap', file: 'spacemap/astro_marker.png', size: '128 × 160 per frame', notes: '"You are here": Astro\'s head in a round badge on a pin.', anims: [a('hop', 4, true, 'Little hop on the spot'), a('walk', 6, false, 'Hops along the route to the next pin')] });
add({ id: 'map_crescent', group: 'spacemap', file: 'spacemap/crescent.png', size: '256 × 160 per frame', notes: 'The Crescent parked in orbit, cute and chunky, in the Atlas ship colours. Tapping it will later fly back to the Atlas star map.', anims: [a('hover', 4, true, 'Bobs gently with a soft engine glow'), a('wave', 4, false, 'Blinks its lights when tapped')] });
add({ id: 'map_moon', group: 'spacemap', file: 'spacemap/moon.png', size: '256 × 256', notes: 'Small sleepy moon orbiting the planet (with fx_zzz on it now and then). Pure delight, no function.' });
add({ id: 'map_comet', group: 'spacemap', file: 'spacemap/comet.png', size: '256 × 96 per frame', notes: 'Ambient shooting star across the map every so often.', anims: [a('fly', 6, false, 'Streaks across with a sparkly tail')] });
add({ id: 'map_frame', group: 'spacemap', file: 'spacemap/frame.png', size: '1920 × 1080, 9-slice', notes: 'Round brass telescope or porthole frame around the map, so it reads as "looking out" rather than a new screen.' });
add({ id: 'map_open_close', group: 'spacemap', file: 'spacemap/open_close.png', size: '1920 × 1080 per frame', notes: 'Transition in and out of the map.', anims: [a('open', 8, false, 'Iris opens from the centre with a sparkle'), a('close', 6, false, 'Iris closes back to the trail')] });
add({ id: 'ui_map_button', group: 'spacemap', file: 'ui/map_button.png', size: '160 × 160, 3 states', notes: 'Map button beside the Dinodex book (normal, pressed, glowing): a little planet with a ring. For touch screens and anyone without Shift+M.' });
add({ id: 'ui_map_close', group: 'spacemap', file: 'ui/map_close.png', size: '128 × 128, 2 states', notes: 'Back-to-the-trail button on the map: a footprint arrow, no words. Esc and Shift+M also close.' });

// ── Type ─────────────────────────────────────────────────────────────────
add({ id: 'font_letters', group: 'font', file: 'fonts/letters.woff2', size: 'n/a', notes: 'Licensed school-style font for the big letters: single-storey "a" and "g", clear "I" vs "l". Andika or a similar early-reader face. Until then the site font Hind is used.' });

function cheerFor(id: string): string {
  const m: Record<string, string> = {
    tyrannosaurus: 'a huge happy roar with tiny arms waving',
    parasaurolophus: 'toots through its crest, music notes pop out',
    brachiosaurus: 'stretches its neck up high and wiggles its head',
    diplodocus: 'whips its tail in a big happy swoosh',
    ankylosaurus: 'wags its club tail like a puppy',
    stegosaurus: 'plates glow and it does a little hop',
    oviraptor: 'flaps its feathered arms and shows off an egg',
    maiasaura: 'a baby pops up beside it and they cheer together',
  };
  return m[id] ?? 'jumps, spins and smiles';
}
function farNotes(id: string): string {
  return ({ meadow: 'rolling green hills, puffy clouds', fern_forest: 'misty silhouettes of giant ferns and conifers', river_delta: 'wide river shining in the distance, low hills', volcano_ridge: 'a calm, smiling-shaped volcano with a soft steam puff (never erupting)', canyon_nest: 'red canyon walls and mesas at golden hour' } as Record<string, string>)[id];
}
function nearNotes(id: string): string {
  return ({ meadow: 'round trees and bushes', fern_forest: 'big fern fronds and cycads', river_delta: 'riverbank with reeds and a band of blue water', volcano_ridge: 'warm rocks and boulders', canyon_nest: 'flat-topped rock pillars with nests on top' } as Record<string, string>)[id];
}
function propNotes(id: string): string {
  return ({ meadow: 'flowers, small conifer, boulder, mushrooms, butterfly (4-frame), log', fern_forest: 'fern (4-frame sway), cycad, mossy rock, mushroom ring, dragonfly (4-frame), stump', river_delta: 'lily-pad puddle, reeds (4-frame sway), stepping stones, frog (4-frame), turtle, driftwood', volcano_ridge: 'boulder, steam vent (uses fx_steam), crystal rock, warm puddle, fossil footprint, cactus-like cycad', canyon_nest: 'nest with eggs, crystals (4-frame shimmer), feather, cactus, skull-free fossil bones, tumbleweed' } as Record<string, string>)[id];
}

export const SPRITES: readonly SpriteSpec[] = specs;
