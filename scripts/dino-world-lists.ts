// Writes the Dino World sound and sprite briefs from the game's own lists,
// so the docs can never drift from what the game actually plays and draws.
//   npm run dino:lists
import { writeFileSync } from 'node:fs';
import { RECORDED, SOUNDS, type SoundGroup } from '../src/lib/dino-world/sounds';
import { DELIVERED, SPRITES, type SpriteGroup } from '../src/lib/dino-world/sprites';

const esc = (s: string) => s.replace(/\|/g, '\\|');

// ── Sound ────────────────────────────────────────────────────────────────
const soundGroups: [SoundGroup, string, string][] = [
  ['music', 'Music', 'Loops unless noted. All music sits in C major (or a pentatonic-friendly key) so the per-letter key notes always fit on top.'],
  ['ambience', 'Ambience', 'Quiet beds under the music, one per zone.'],
  ['sfx', 'Sound effects', 'Short, soft and happy. Nothing in the game sounds like "wrong": no buzzers, no sad trombones.'],
  ['ui', 'Interface', 'Mostly heard by grown-ups and in the Dinodex.'],
  ['voice', 'Voice lines', 'Narrator: one warm, clear, slow voice. Dinosaur lines: a character voice per dinosaur (bigger dinosaurs lower, small ones higher). Record each line as its own file, trimmed tight, with a natural, unhurried read for a three-year-old.'],
];
let s = `# Dino Letters: sound list

Every music cue, ambience loop, sound effect and voice line the game plays.
Generated from \`src/lib/dino-world/sounds.ts\` by \`npm run dino:lists\`; edit
that file, not this one.

**Total: ${SOUNDS.length} files. Delivered: ${RECORDED.size}.** ${soundGroups.map(([g, t]) => `${t}: ${SOUNDS.filter((c) => c.group === g).length}`).join(' · ')}.

## Delivery

- Format: MP3 (192 kbps is fine) or OGG Vorbis, 44.1 kHz.
  Mono for effects and voice, stereo for music and ambience.
- Loudness: voice around −16 LUFS, effects peaking no higher than −6 dBFS,
  music around −20 LUFS. A toddler may have their ear next to the speaker:
  no sudden peaks, no harsh highs.
- Loops must loop seamlessly with no click.
- Drop each file at \`public/dino-world/audio/<file>\` and add its id to
  \`RECORDED\` in \`sounds.ts\`. Until then the game plays a synth or
  text-to-speech placeholder, so files can arrive one at a time.

`;
for (const [g, title, intro] of soundGroups) {
  const list = SOUNDS.filter((c) => c.group === g);
  s += `## ${title} (${list.length})\n\n${intro}\n\n`;
  if (g === 'voice') {
    s += '| Id | File | Words | When | Direction |\n| --- | --- | --- | --- | --- |\n';
    for (const c of list) s += `| \`${c.id}\` | \`${c.file}\` | ${esc(c.text ?? '')} | ${esc(c.when)} | ${RECORDED.has(c.id) ? '**Delivered.** ' : ''}${esc(c.notes)} |\n`;
  } else {
    s += '| Id | File | When | Direction |\n| --- | --- | --- | --- |\n';
    for (const c of list) s += `| \`${c.id}\` | \`${c.file}\`${c.loop === true ? ' (loop)' : ''} | ${esc(c.when)} | ${RECORDED.has(c.id) ? '**Delivered.** ' : ''}${esc(c.notes)} |\n`;
  }
  s += '\n';
}
writeFileSync('docs/dino-world/SOUND-LIST.md', s);

// ── Sprites ──────────────────────────────────────────────────────────────
const spriteGroups: [SpriteGroup, string, string][] = [
  ['character', 'The explorer', 'Astro the Archivist, the player character.'],
  ['dinosaur', 'The 26 dinosaurs', 'Four files each: an animation sheet, a Dinodex card illustration, a dialogue portrait and a head icon. Every dinosaur uses the same nine animations so the game code treats them alike.'],
  ['world', 'World and backgrounds', 'Five zones in trail order, each with a parallax set, plus the title screen.'],
  ['prop', 'Props', 'Things on the trail.'],
  ['fx', 'Effects', 'Sprite-sheet effects. Several are drawn in code for now (bubbles, confetti, stars).'],
  ['ui', 'Interface', 'All text is drawn at runtime in the letter font; art has no baked-in words.'],
  ['dinodex', 'Dinodex', 'The collection book.'],
  ['spacemap', 'Space map', 'Opened with Shift+M or the map button. A storybook star map of the Dino World planet: the five zones as pins, Astro\'s place on the trail and the Crescent in orbit, over three star layers that drift at different speeds (parallax).'],
  ['font', 'Type', ''],
];
const frames = SPRITES.reduce((n, sp) => n + (sp.anims?.reduce((m, a) => m + a.frames, 0) ?? 0), 0);
let t = `# Dino Letters: sprite list

Every sprite, animation, background and interface piece the game needs.
Generated from \`src/lib/dino-world/sprites.ts\` by \`npm run dino:lists\`;
edit that file, not this one.

**Total: ${SPRITES.length} files, ${frames} animation frames. Delivered: ${Object.keys(DELIVERED).length}.** ${spriteGroups.map(([g, ti]) => `${ti}: ${SPRITES.filter((x) => x.group === g).length}`).join(' · ')}.

## Still needed

`;
const missing = SPRITES.filter((x) => !(x.id in DELIVERED) && x.size !== 'n/a');
t += `${missing.length} files are not delivered yet (or were delivered but can't be used; see their notes):\n\n`;
for (const [g, title] of spriteGroups) {
  const ids = missing.filter((x) => x.group === g).map((x) => `\`${x.id}\``);
  if (ids.length) t += `- **${title}:** ${ids.join(', ')}\n`;
}
t += `
## Style

- Friendly first: big eyes, round shapes, soft outlines, smiles, no bared
  teeth, nothing that reads as scary. Volcanoes steam; they never erupt.
- Bright, saturated, high contrast against the sky, so a dinosaur reads at a
  glance even when only its head peeks over a bush.
- Dinosaurs face **left** (toward Astro, who walks left to right). Mirroring
  is done in code.
- The placeholder art in \`src/lib/dino-world/art.ts\` sets the colours and
  silhouettes for each dinosaur; treat it as a colour script, not a style.

## Delivery

- PNG with alpha, at 2× logical size (the sizes below are source sizes).
  Sheets are row-major, one animation per row, with timings in
  \`sprite_map.json\` as in the Atlas art pack.
- Drop each file at \`public/dino-world/sprites/<file>\` and add it to
  \`DELIVERED\` in \`sprites.ts\`; the game shows it instead of the
  placeholder. Files can arrive one at a time.
- Dinosaur cell sizes match the Atlas size classes in
  \`atlas/roadmap/dino-world.md\`, so the same sheets serve the Bevy world.

`;
for (const [g, title, intro] of spriteGroups) {
  const list = SPRITES.filter((x) => x.group === g);
  t += `## ${title} (${list.length})\n\n${intro ? intro + '\n\n' : ''}`;
  if (g === 'dinosaur') {
    const anims = list.find((x) => x.anims)?.anims ?? [];
    t += `### Animations on every dinosaur sheet\n\n| Row | Animation | Frames | Loop | What it shows |\n| --- | --- | --- | --- | --- |\n`;
    anims.forEach((a, i) => (t += `| ${i + 1} | ${a.name} | ${a.frames} | ${a.loop ? 'yes' : 'no'} | ${esc(a.notes.replace(/ \(.*\)$/, ''))} |\n`));
    t += `\n### Per dinosaur\n\n| Id | File | Size | Notes |\n| --- | --- | --- | --- |\n`;
    for (const x of list) t += `| \`${x.id}\` | \`${x.file}\` | ${x.size} | ${x.id in DELIVERED ? '**Delivered.** ' : ''}${esc(x.notes)}${x.anims ? ` Cheer: ${esc((x.anims.find((a) => a.name === 'cheer')?.notes ?? '').replace(/^.*\((.*)\)$/, '$1'))}.` : ''} |\n`;
  } else {
    t += '| Id | File | Size | Animations | Notes |\n| --- | --- | --- | --- | --- |\n';
    for (const x of list) {
      const n = x.anims?.length ?? 0;
      const an = x.anims?.map((a) => `${a.name} (${a.frames}${a.loop ? ', loop' : ''})${n > 1 || a.name !== 'play' ? `: ${a.notes}` : ''}`).join('<br>') ?? 'static';
      const done = DELIVERED[x.id] ? '**Delivered.** ' : '';
      t += `| \`${x.id}\` | \`${x.file}\` | ${x.size} | ${esc(an)} | ${done}${esc(x.notes)} |\n`;
    }
  }
  t += '\n';
}
writeFileSync('docs/dino-world/SPRITE-LIST.md', t);
console.log(`Wrote ${SOUNDS.length} sounds and ${SPRITES.length} sprites.`);
