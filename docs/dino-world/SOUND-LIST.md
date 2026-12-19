# Dino Letters: sound list

Every music cue, ambience loop, sound effect and voice line the game plays.
Generated from `src/lib/dino-world/sounds.ts` by `npm run dino:lists`; edit
that file, not this one.

**Total: 603 files. Delivered: 600.** Music: 9 · Ambience: 5 · Sound effects: 58 · Interface: 9 · Voice lines: 522.

## Delivery

- Format: MP3 (192 kbps is fine) or OGG Vorbis, 44.1 kHz.
  Mono for effects and voice, stereo for music and ambience.
- Loudness: voice around −16 LUFS, effects peaking no higher than −6 dBFS,
  music around −20 LUFS. A toddler may have their ear next to the speaker:
  no sudden peaks, no harsh highs.
- Loops must loop seamlessly with no click.
- Drop each file at `public/dino-world/audio/<file>` and add its id to
  `RECORDED` in `sounds.ts`. Until then the game plays a synth or
  text-to-speech placeholder, so files can arrive one at a time.

## Music (9)

Loops unless noted. All music sits in C major (or a pentatonic-friendly key) so the per-letter key notes always fit on top.

| Id | File | When | Direction |
| --- | --- | --- | --- |
| `music_title` | `music/title.ogg` (loop) | Title screen, until the first key press | Bright, bouncy, 100 to 110 BPM, marimba, ukulele and soft kick. 30 to 45 s seamless loop. Nothing sudden or loud; a toddler may be right next to the speaker. |
| `music_meadow` | `music/meadow.mp3` (loop) | Walking and playing in Sunny Meadow (letters A, B, C, D, E) | **Delivered.** Sunny, skipping theme on ukulele and glockenspiel, 104 BPM, C major. The main theme. 60 s loop. |
| `music_fern_forest` | `music/fern_forest.mp3` (loop) | Walking and playing in Fern Forest (letters F, G, H, I, J) | **Delivered.** Same theme, softer: kalimba, shakers, wood blocks, 96 BPM. 60 s loop. |
| `music_river_delta` | `music/river_delta.mp3` (loop) | Walking and playing in River Delta (letters K, L, M, N, O) | **Delivered.** Same theme, flowing: harp or plucked strings, water-drop percussion, 92 BPM. 60 s loop. |
| `music_volcano_ridge` | `music/volcano_ridge.mp3` (loop) | Walking and playing in Volcano Ridge (letters P, Q, R, S, T) | **Delivered.** Same theme, warm and adventurous: low marimba, tom drums (gentle), 100 BPM. Exciting, never scary. 60 s loop. |
| `music_canyon_nest` | `music/canyon_nest.mp3` (loop) | Walking and playing in Canyon Nest (letters U, V, W, X, Y, Z) | **Delivered.** Same theme, golden-hour: whistles, acoustic guitar, hand claps, 108 BPM, building toward the finale. 60 s loop. |
| `music_free_play` | `music/free_play.mp3` (loop) | Free Play mode (every letter calls its dinosaur) | **Delivered.** Gentle, open groove with lots of space, so the per-letter notes played on top always sit in key (C major pentatonic). 60 s loop. |
| `music_dinodex` | `music/dinodex.mp3` (loop) | While the Dinodex book is open (replaces the zone music) | **Delivered.** Quiet music box or celesta version of the main theme. 20 s loop. |
| `music_celebration` | `music/celebration.mp3` | All 26 dinosaurs found | **Delivered.** Big happy 12 to 15 s parade fanfare with dinosaur stomps on the beat; ends on a held chord that can fade into Free Play music. |

## Ambience (5)

Quiet beds under the music, one per zone.

| Id | File | When | Direction |
| --- | --- | --- | --- |
| `amb_meadow` | `ambience/meadow.mp3` (loop) | Under the music in Sunny Meadow | **Delivered.** Light breeze, songbirds far off, buzzing insects, the odd distant friendly sauropod hoot. 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch. |
| `amb_fern_forest` | `ambience/fern_forest.mp3` (loop) | Under the music in Fern Forest | **Delivered.** Leaves rustling, dripping water, chirps and clicks of small creatures, a soft woodpecker-like tap. 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch. |
| `amb_river_delta` | `ambience/river_delta.mp3` (loop) | Under the music in River Delta | **Delivered.** Gentle river flow, little splashes, frogs, reeds swishing. 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch. |
| `amb_volcano_ridge` | `ambience/volcano_ridge.mp3` (loop) | Under the music in Volcano Ridge | **Delivered.** Warm wind, far low rumble (soft, not scary), bubbling mud, the occasional geyser hiss. 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch. |
| `amb_canyon_nest` | `ambience/canyon_nest.mp3` (loop) | Under the music in Canyon Nest | **Delivered.** Canyon breeze with a slight echo, pterosaur calls high above, chicks peeping from nests. 30 to 60 s seamless loop, mixed low. Follows the Sound effects switch. |

## Sound effects (58)

Short, soft and happy. Nothing in the game sounds like "wrong": no buzzers, no sad trombones.

| Id | File | When | Direction |
| --- | --- | --- | --- |
| `sfx_note_a` | `sfx/notes/a.mp3` | Every press of A, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. A is note 1 of 26. |
| `sfx_note_b` | `sfx/notes/b.mp3` | Every press of B, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. B is note 2 of 26. |
| `sfx_note_c` | `sfx/notes/c.mp3` | Every press of C, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. C is note 3 of 26. |
| `sfx_note_d` | `sfx/notes/d.mp3` | Every press of D, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. D is note 4 of 26. |
| `sfx_note_e` | `sfx/notes/e.mp3` | Every press of E, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. E is note 5 of 26. |
| `sfx_note_f` | `sfx/notes/f.mp3` | Every press of F, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. F is note 6 of 26. |
| `sfx_note_g` | `sfx/notes/g.mp3` | Every press of G, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. G is note 7 of 26. |
| `sfx_note_h` | `sfx/notes/h.mp3` | Every press of H, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. H is note 8 of 26. |
| `sfx_note_i` | `sfx/notes/i.mp3` | Every press of I, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. I is note 9 of 26. |
| `sfx_note_j` | `sfx/notes/j.mp3` | Every press of J, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. J is note 10 of 26. |
| `sfx_note_k` | `sfx/notes/k.mp3` | Every press of K, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. K is note 11 of 26. |
| `sfx_note_l` | `sfx/notes/l.mp3` | Every press of L, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. L is note 12 of 26. |
| `sfx_note_m` | `sfx/notes/m.mp3` | Every press of M, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. M is note 13 of 26. |
| `sfx_note_n` | `sfx/notes/n.mp3` | Every press of N, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. N is note 14 of 26. |
| `sfx_note_o` | `sfx/notes/o.mp3` | Every press of O, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. O is note 15 of 26. |
| `sfx_note_p` | `sfx/notes/p.mp3` | Every press of P, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. P is note 16 of 26. |
| `sfx_note_q` | `sfx/notes/q.mp3` | Every press of Q, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. Q is note 17 of 26. |
| `sfx_note_r` | `sfx/notes/r.mp3` | Every press of R, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. R is note 18 of 26. |
| `sfx_note_s` | `sfx/notes/s.mp3` | Every press of S, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. S is note 19 of 26. |
| `sfx_note_t` | `sfx/notes/t.mp3` | Every press of T, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. T is note 20 of 26. |
| `sfx_note_u` | `sfx/notes/u.mp3` | Every press of U, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. U is note 21 of 26. |
| `sfx_note_v` | `sfx/notes/v.mp3` | Every press of V, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. V is note 22 of 26. |
| `sfx_note_w` | `sfx/notes/w.mp3` | Every press of W, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. W is note 23 of 26. |
| `sfx_note_x` | `sfx/notes/x.mp3` | Every press of X, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. X is note 24 of 26. |
| `sfx_note_y` | `sfx/notes/y.mp3` | Every press of Y, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. Y is note 25 of 26. |
| `sfx_note_z` | `sfx/notes/z.mp3` | Every press of Z, right or not (the musical heart of "every key is happy") | **Delivered.** A single marimba or xylophone note; letters map up a C major pentatonic scale over two octaves, so mashing keys always sounds like music. Z is note 26 of 26. |
| `sfx_note_p_2` | `sfx/notes/p_2.mp3` | Every press of P (second take, picked at random with sfx_note_p) | **Delivered.** The P note, a second variation. |
| `sfx_correct` | `sfx/correct.mp3` | Right key pressed for the dinosaur on screen | Rising three-note chime plus a sparkle tail. Under 1 s. The happiest sound in the game. |
| `sfx_letter_pop` | `sfx/letter_pop.mp3` | A letter bubble pops out of the pressed key and floats up | Soft bubbly "bloop". Under 0.3 s. Plays a lot, so it must never get annoying. |
| `sfx_bubble_burst` | `sfx/bubble_burst.mp3` | A floating letter bubble pops at the top of the sky | **Delivered.** Tiny wet pop. Under 0.2 s. |
| `sfx_giggle_wiggle` | `sfx/giggle_wiggle.mp3` | Hidden dinosaur wiggles when a different key is pressed | **Delivered.** Boing-boing spring wobble. Not a "wrong" buzz. |
| `sfx_bush_rustle` | `sfx/bush_rustle.mp3` | The bush the dinosaur hides behind shakes | **Delivered.** Leafy shake, 0.5 s. |
| `sfx_bush_poof` | `sfx/bush_poof.mp3` | The bush pops away and the dinosaur jumps out | **Delivered.** Leafy poof with a tiny whoosh. |
| `sfx_reveal_tada` | `sfx/reveal_tada.mp3` | Dinosaur lands after jumping out | **Delivered.** Short "ta-da" sting on toy brass or kazoo. |
| `sfx_roar_small` | `sfx/roar_small.mp3` | Small dinosaur cheers (F, J, O, V) | **Delivered.** Chirpy squeak-roar, like a happy bird. Never scary. |
| `sfx_roar_medium` | `sfx/roar_medium.mp3` | Medium dinosaur cheers (A, C, G, K, N, U, Z) | **Delivered.** Playful growl-giggle. |
| `sfx_roar_large` | `sfx/roar_large.mp3` | Large dinosaur cheers (E, H, I, L, M, P, Q, R, S, W, X, Y) | **Delivered.** Big friendly honk or rumble, rounded and warm. |
| `sfx_roar_large_2` | `sfx/roar_large_2.mp3` | Large dinosaur cheers (second take, picked at random with sfx_roar_large) | **Delivered.** Big friendly honk or rumble, a second variation. |
| `sfx_roar_huge` | `sfx/roar_huge.mp3` | Huge dinosaur cheers (B, D, T) | **Delivered.** Deep, booming, happy roar with a smile in it. The T. rex roar is the star: big but silly. |
| `sfx_toot` | `sfx/toot.mp3` | Parasaurolophus cheers (plays with its roar) | **Delivered.** Tuba or trombone "toot toot" through its crest. |
| `sfx_egg_fly` | `sfx/egg_fly.mp3` | An egg flies from the dinosaur up into the egg row | **Delivered.** Rising slide whistle, 0.6 s. |
| `sfx_egg_land` | `sfx/egg_land.mp3` | The egg lands in its slot in the egg row | **Delivered.** Bright glockenspiel plink. |
| `sfx_egg_hatch` | `sfx/egg_hatch.mp3` | An egg in the row cracks to show the dinosaur icon | **Delivered.** Small crack plus a chick-like peep. |
| `sfx_stone_light` | `sfx/stone_light.mp3` | The letter stone next to a found dinosaur lights up | **Delivered.** Warm magical shimmer, 1 s. |
| `sfx_footstep_explorer` | `sfx/footstep_explorer.mp3` | Each step of Astro walking the trail | **Delivered.** Soft padded step on grass. Three variations would be ideal (_1, _2, _3). |
| `sfx_footstep_small` | `sfx/footstep_small.mp3` | Small dinosaur steps (Free Play run-in) | **Delivered.** Light tippy-taps. |
| `sfx_footstep_medium` | `sfx/footstep_medium.mp3` | Medium dinosaur steps | **Delivered.** Soft thud. |
| `sfx_footstep_large` | `sfx/footstep_large.mp3` | Large dinosaur steps | **Delivered.** Heavier thud, still soft. |
| `sfx_footstep_huge` | `sfx/footstep_huge.mp3` | Huge dinosaur steps (with a small screen shake) | **Delivered.** Big, low, bouncy THOOM. Fun, not frightening. |
| `sfx_zone_arrive` | `sfx/zone_arrive.mp3` | Arriving in a new zone (the zone banner slides in) | **Delivered.** Short welcome flourish, about 1.5 s, in the key of that zone music. |
| `sfx_confetti` | `sfx/confetti.mp3` | Confetti burst on the final dinosaur and on milestones | **Delivered.** Party popper plus paper flutter. |
| `sfx_milestone` | `sfx/milestone.mp3` | Every fifth dinosaur found | **Delivered.** Mini fanfare, 2 s. |
| `sfx_space_bar` | `sfx/space_bar.mp3` | Space bar pressed (replays the prompt) | **Delivered.** Friendly "boop" with a slight echo. |
| `sfx_other_key` | `sfx/other_key.mp3` | Any non-letter key (numbers, arrows, Enter, Shift...) | **Delivered.** Cartoon spring "boing". Every key does something. |
| `sfx_fly_in` | `sfx/fly_in.mp3` | Pterosaur flies across the sky (ambient, each pass) | **Delivered.** Soft wing flaps passing left to right. |
| `sfx_splash` | `sfx/splash.mp3` | River Delta dinosaur jumps out next to water | **Delivered.** Small playful splash. |
| `sfx_geyser` | `sfx/geyser.mp3` | Geyser puffs on Volcano Ridge (ambient, every few seconds at random) | **Delivered.** Soft hiss and bubble, not loud. |
| `sfx_chick_peep` | `sfx/chick_peep.mp3` | Hatchlings in Canyon Nest (ambient, every few seconds at random, and on the final celebration) | **Delivered.** Two or three tiny peeps. |

## Interface (9)

Mostly heard by grown-ups and in the Dinodex.

| Id | File | When | Direction |
| --- | --- | --- | --- |
| `ui_start` | `ui/start.mp3` | First key press or tap on the title screen | **Delivered.** Big happy "let's go" whoosh-chime. |
| `ui_dinodex_open` | `ui/dinodex_open.mp3` | Dinodex book opens (picked at random with ui_dinodex_open_2) | **Delivered.** Book thump and page flutter. |
| `ui_dinodex_open_2` | `ui/dinodex_open_2.mp3` | Dinodex book opens (second take, picked at random) | **Delivered.** Book thump and page flutter, a second variation. |
| `ui_dinodex_close` | `ui/dinodex_close.mp3` | Dinodex book closes | **Delivered.** Soft book close. |
| `ui_page_turn` | `ui/page_turn.mp3` | Turning between Dinodex cards | **Delivered.** Paper page turn. |
| `ui_card_tap` | `ui/card_tap.mp3` | Tapping a Dinodex card or an on-screen key | **Delivered.** Soft wooden tap. |
| `ui_grownup_hold` | `ui/grownup_hold.mp3` | Holding the grown-up button (a rising tone while held; stops if let go early) | **Delivered.** Rising tone, 1.5 s. |
| `ui_grownup_open` | `ui/grownup_open.mp3` | Grown-up settings panel opens | **Delivered.** Neutral click. |
| `ui_toggle` | `ui/toggle.mp3` | Changing a grown-up setting | **Delivered.** Small switch click. |

## Voice lines (522)

Narrator: one warm, clear, slow voice. Dinosaur lines: a character voice per dinosaur (bigger dinosaurs lower, small ones higher). Record each line as its own file, trimmed tight, with a natural, unhurried read for a three-year-old.

| Id | File | Words | When | Direction |
| --- | --- | --- | --- | --- |
| `vo_title` | `voice/narrator/title.mp3` | Dino Letters! Press any key to play! | Title screen, on load and every 20 s | **Delivered.** Narrator. |
| `vo_intro` | `voice/narrator/intro.mp3` | Hi! I'm Astro. Let's find all the dinosaurs! Each one is hiding. Press its letter to say hello! | First start of the trail | **Delivered.** Narrator. |
| `vo_welcome_back` | `voice/narrator/welcome_back.mp3` | Welcome back! Let's find more dinosaurs! | Starting with saved progress | **Delivered.** Narrator. |
| `vo_letter_a` | `voice/letters/a.mp3` | Ay | Any press of A, and on the Dinodex | **Delivered.** Narrator says the letter name only: "A". Clear and bright. |
| `vo_phonics_a` | `voice/phonics/a.mp3` | ah | "Sound it out" hint for A | **Delivered.** Narrator says the letter sound (/ah/), cleanly, no vowel tail where possible. |
| `vo_press_a` | `voice/press/a.mp3` | Press Ay! | Prompt when the A dinosaur is hiding | **Delivered.** Narrator: "Press A!" Cheerful invitation. |
| `vo_find_a` | `voice/find/a.mp3` | Can you find Ay? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_a` | `voice/here/a.mp3` | Ay is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_b` | `voice/letters/b.mp3` | Bee | Any press of B, and on the Dinodex | **Delivered.** Narrator says the letter name only: "B". Clear and bright. |
| `vo_phonics_b` | `voice/phonics/b.mp3` | buh | "Sound it out" hint for B | **Delivered.** Narrator says the letter sound (/buh/), cleanly, no vowel tail where possible. |
| `vo_press_b` | `voice/press/b.mp3` | Press Bee! | Prompt when the B dinosaur is hiding | **Delivered.** Narrator: "Press B!" Cheerful invitation. |
| `vo_find_b` | `voice/find/b.mp3` | Can you find Bee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_b` | `voice/here/b.mp3` | Bee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_c` | `voice/letters/c.mp3` | See | Any press of C, and on the Dinodex | **Delivered.** Narrator says the letter name only: "C". Clear and bright. |
| `vo_phonics_c` | `voice/phonics/c.mp3` | kuh | "Sound it out" hint for C | **Delivered.** Narrator says the letter sound (/kuh/), cleanly, no vowel tail where possible. |
| `vo_press_c` | `voice/press/c.mp3` | Press See! | Prompt when the C dinosaur is hiding | **Delivered.** Narrator: "Press C!" Cheerful invitation. |
| `vo_find_c` | `voice/find/c.mp3` | Can you find See? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_c` | `voice/here/c.mp3` | See is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_d` | `voice/letters/d.mp3` | Dee | Any press of D, and on the Dinodex | **Delivered.** Narrator says the letter name only: "D". Clear and bright. |
| `vo_phonics_d` | `voice/phonics/d.mp3` | duh | "Sound it out" hint for D | **Delivered.** Narrator says the letter sound (/duh/), cleanly, no vowel tail where possible. |
| `vo_press_d` | `voice/press/d.mp3` | Press Dee! | Prompt when the D dinosaur is hiding | **Delivered.** Narrator: "Press D!" Cheerful invitation. |
| `vo_find_d` | `voice/find/d.mp3` | Can you find Dee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_d` | `voice/here/d.mp3` | Dee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_e` | `voice/letters/e.mp3` | Ee | Any press of E, and on the Dinodex | **Delivered.** Narrator says the letter name only: "E". Clear and bright. |
| `vo_phonics_e` | `voice/phonics/e.mp3` | eh | "Sound it out" hint for E | **Delivered.** Narrator says the letter sound (/eh/), cleanly, no vowel tail where possible. |
| `vo_press_e` | `voice/press/e.mp3` | Press Ee! | Prompt when the E dinosaur is hiding | **Delivered.** Narrator: "Press E!" Cheerful invitation. |
| `vo_find_e` | `voice/find/e.mp3` | Can you find Ee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_e` | `voice/here/e.mp3` | Ee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_f` | `voice/letters/f.mp3` | Eff | Any press of F, and on the Dinodex | **Delivered.** Narrator says the letter name only: "F". Clear and bright. |
| `vo_phonics_f` | `voice/phonics/f.mp3` | fff | "Sound it out" hint for F | **Delivered.** Narrator says the letter sound (/fff/), cleanly, no vowel tail where possible. |
| `vo_press_f` | `voice/press/f.mp3` | Press Eff! | Prompt when the F dinosaur is hiding | **Delivered.** Narrator: "Press F!" Cheerful invitation. |
| `vo_find_f` | `voice/find/f.mp3` | Can you find Eff? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_f` | `voice/here/f.mp3` | Eff is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_g` | `voice/letters/g.mp3` | Jee | Any press of G, and on the Dinodex | **Delivered.** Narrator says the letter name only: "G". Clear and bright. |
| `vo_phonics_g` | `voice/phonics/g.mp3` | guh | "Sound it out" hint for G | **Delivered.** Narrator says the letter sound (/guh/), cleanly, no vowel tail where possible. |
| `vo_press_g` | `voice/press/g.mp3` | Press Jee! | Prompt when the G dinosaur is hiding | **Delivered.** Narrator: "Press G!" Cheerful invitation. |
| `vo_find_g` | `voice/find/g.mp3` | Can you find Jee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_g` | `voice/here/g.mp3` | Jee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_h` | `voice/letters/h.mp3` | Aitch | Any press of H, and on the Dinodex | **Delivered.** Narrator says the letter name only: "H". Clear and bright. |
| `vo_phonics_h` | `voice/phonics/h.mp3` | huh | "Sound it out" hint for H | **Delivered.** Narrator says the letter sound (/huh/), cleanly, no vowel tail where possible. |
| `vo_press_h` | `voice/press/h.mp3` | Press Aitch! | Prompt when the H dinosaur is hiding | **Delivered.** Narrator: "Press H!" Cheerful invitation. |
| `vo_find_h` | `voice/find/h.mp3` | Can you find Aitch? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_h` | `voice/here/h.mp3` | Aitch is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_i` | `voice/letters/i.mp3` | Eye | Any press of I, and on the Dinodex | **Delivered.** Narrator says the letter name only: "I". Clear and bright. |
| `vo_phonics_i` | `voice/phonics/i.mp3` | ih | "Sound it out" hint for I | **Delivered.** Narrator says the letter sound (/ih/), cleanly, no vowel tail where possible. |
| `vo_press_i` | `voice/press/i.mp3` | Press Eye! | Prompt when the I dinosaur is hiding | **Delivered.** Narrator: "Press I!" Cheerful invitation. |
| `vo_find_i` | `voice/find/i.mp3` | Can you find Eye? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_i` | `voice/here/i.mp3` | Eye is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_j` | `voice/letters/j.mp3` | Jay | Any press of J, and on the Dinodex | **Delivered.** Narrator says the letter name only: "J". Clear and bright. |
| `vo_phonics_j` | `voice/phonics/j.mp3` | juh | "Sound it out" hint for J | **Delivered.** Narrator says the letter sound (/juh/), cleanly, no vowel tail where possible. |
| `vo_press_j` | `voice/press/j.mp3` | Press Jay! | Prompt when the J dinosaur is hiding | **Delivered.** Narrator: "Press J!" Cheerful invitation. |
| `vo_find_j` | `voice/find/j.mp3` | Can you find Jay? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_j` | `voice/here/j.mp3` | Jay is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_k` | `voice/letters/k.mp3` | Kay | Any press of K, and on the Dinodex | **Delivered.** Narrator says the letter name only: "K". Clear and bright. |
| `vo_phonics_k` | `voice/phonics/k.mp3` | kuh | "Sound it out" hint for K | **Delivered.** Narrator says the letter sound (/kuh/), cleanly, no vowel tail where possible. |
| `vo_press_k` | `voice/press/k.mp3` | Press Kay! | Prompt when the K dinosaur is hiding | **Delivered.** Narrator: "Press K!" Cheerful invitation. |
| `vo_find_k` | `voice/find/k.mp3` | Can you find Kay? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_k` | `voice/here/k.mp3` | Kay is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_l` | `voice/letters/l.mp3` | Ell | Any press of L, and on the Dinodex | **Delivered.** Narrator says the letter name only: "L". Clear and bright. |
| `vo_phonics_l` | `voice/phonics/l.mp3` | lll | "Sound it out" hint for L | **Delivered.** Narrator says the letter sound (/lll/), cleanly, no vowel tail where possible. |
| `vo_press_l` | `voice/press/l.mp3` | Press Ell! | Prompt when the L dinosaur is hiding | **Delivered.** Narrator: "Press L!" Cheerful invitation. |
| `vo_find_l` | `voice/find/l.mp3` | Can you find Ell? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_l` | `voice/here/l.mp3` | Ell is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_m` | `voice/letters/m.mp3` | Em | Any press of M, and on the Dinodex | **Delivered.** Narrator says the letter name only: "M". Clear and bright. |
| `vo_phonics_m` | `voice/phonics/m.mp3` | mmm | "Sound it out" hint for M | **Delivered.** Narrator says the letter sound (/mmm/), cleanly, no vowel tail where possible. |
| `vo_press_m` | `voice/press/m.mp3` | Press Em! | Prompt when the M dinosaur is hiding | **Delivered.** Narrator: "Press M!" Cheerful invitation. |
| `vo_find_m` | `voice/find/m.mp3` | Can you find Em? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_m` | `voice/here/m.mp3` | Em is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_n` | `voice/letters/n.mp3` | En | Any press of N, and on the Dinodex | **Delivered.** Narrator says the letter name only: "N". Clear and bright. |
| `vo_phonics_n` | `voice/phonics/n.mp3` | nnn | "Sound it out" hint for N | **Delivered.** Narrator says the letter sound (/nnn/), cleanly, no vowel tail where possible. |
| `vo_press_n` | `voice/press/n.mp3` | Press En! | Prompt when the N dinosaur is hiding | **Delivered.** Narrator: "Press N!" Cheerful invitation. |
| `vo_find_n` | `voice/find/n.mp3` | Can you find En? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_n` | `voice/here/n.mp3` | En is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_o` | `voice/letters/o.mp3` | Oh | Any press of O, and on the Dinodex | **Delivered.** Narrator says the letter name only: "O". Clear and bright. |
| `vo_phonics_o` | `voice/phonics/o.mp3` | aw | "Sound it out" hint for O | **Delivered.** Narrator says the letter sound (/aw/), cleanly, no vowel tail where possible. |
| `vo_press_o` | `voice/press/o.mp3` | Press Oh! | Prompt when the O dinosaur is hiding | **Delivered.** Narrator: "Press O!" Cheerful invitation. |
| `vo_find_o` | `voice/find/o.mp3` | Can you find Oh? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_o` | `voice/here/o.mp3` | Oh is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_p` | `voice/letters/p.mp3` | Pee | Any press of P, and on the Dinodex | **Delivered.** Narrator says the letter name only: "P". Clear and bright. |
| `vo_phonics_p` | `voice/phonics/p.mp3` | puh | "Sound it out" hint for P | **Delivered.** Narrator says the letter sound (/puh/), cleanly, no vowel tail where possible. |
| `vo_press_p` | `voice/press/p.mp3` | Press Pee! | Prompt when the P dinosaur is hiding | **Delivered.** Narrator: "Press P!" Cheerful invitation. |
| `vo_find_p` | `voice/find/p.mp3` | Can you find Pee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_p` | `voice/here/p.mp3` | Pee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_q` | `voice/letters/q.mp3` | Cue | Any press of Q, and on the Dinodex | **Delivered.** Narrator says the letter name only: "Q". Clear and bright. |
| `vo_phonics_q` | `voice/phonics/q.mp3` | kwuh | "Sound it out" hint for Q | **Delivered.** Narrator says the letter sound (/kwuh/), cleanly, no vowel tail where possible. |
| `vo_press_q` | `voice/press/q.mp3` | Press Cue! | Prompt when the Q dinosaur is hiding | **Delivered.** Narrator: "Press Q!" Cheerful invitation. |
| `vo_find_q` | `voice/find/q.mp3` | Can you find Cue? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_q` | `voice/here/q.mp3` | Cue is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_r` | `voice/letters/r.mp3` | Ar | Any press of R, and on the Dinodex | **Delivered.** Narrator says the letter name only: "R". Clear and bright. |
| `vo_phonics_r` | `voice/phonics/r.mp3` | rrr | "Sound it out" hint for R | **Delivered.** Narrator says the letter sound (/rrr/), cleanly, no vowel tail where possible. |
| `vo_press_r` | `voice/press/r.mp3` | Press Ar! | Prompt when the R dinosaur is hiding | **Delivered.** Narrator: "Press R!" Cheerful invitation. |
| `vo_find_r` | `voice/find/r.mp3` | Can you find Ar? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_r` | `voice/here/r.mp3` | Ar is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_s` | `voice/letters/s.mp3` | Ess | Any press of S, and on the Dinodex | **Delivered.** Narrator says the letter name only: "S". Clear and bright. |
| `vo_phonics_s` | `voice/phonics/s.mp3` | sss | "Sound it out" hint for S | **Delivered.** Narrator says the letter sound (/sss/), cleanly, no vowel tail where possible. |
| `vo_press_s` | `voice/press/s.mp3` | Press Ess! | Prompt when the S dinosaur is hiding | **Delivered.** Narrator: "Press S!" Cheerful invitation. |
| `vo_find_s` | `voice/find/s.mp3` | Can you find Ess? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_s` | `voice/here/s.mp3` | Ess is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_t` | `voice/letters/t.mp3` | Tee | Any press of T, and on the Dinodex | **Delivered.** Narrator says the letter name only: "T". Clear and bright. |
| `vo_phonics_t` | `voice/phonics/t.mp3` | tuh | "Sound it out" hint for T | **Delivered.** Narrator says the letter sound (/tuh/), cleanly, no vowel tail where possible. |
| `vo_press_t` | `voice/press/t.mp3` | Press Tee! | Prompt when the T dinosaur is hiding | **Delivered.** Narrator: "Press T!" Cheerful invitation. |
| `vo_find_t` | `voice/find/t.mp3` | Can you find Tee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_t` | `voice/here/t.mp3` | Tee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_u` | `voice/letters/u.mp3` | You | Any press of U, and on the Dinodex | **Delivered.** Narrator says the letter name only: "U". Clear and bright. |
| `vo_phonics_u` | `voice/phonics/u.mp3` | uh | "Sound it out" hint for U | **Delivered.** Narrator says the letter sound (/uh/), cleanly, no vowel tail where possible. |
| `vo_press_u` | `voice/press/u.mp3` | Press You! | Prompt when the U dinosaur is hiding | **Delivered.** Narrator: "Press U!" Cheerful invitation. |
| `vo_find_u` | `voice/find/u.mp3` | Can you find You? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_u` | `voice/here/u.mp3` | You is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_v` | `voice/letters/v.mp3` | Vee | Any press of V, and on the Dinodex | **Delivered.** Narrator says the letter name only: "V". Clear and bright. |
| `vo_phonics_v` | `voice/phonics/v.mp3` | vvv | "Sound it out" hint for V | **Delivered.** Narrator says the letter sound (/vvv/), cleanly, no vowel tail where possible. |
| `vo_press_v` | `voice/press/v.mp3` | Press Vee! | Prompt when the V dinosaur is hiding | **Delivered.** Narrator: "Press V!" Cheerful invitation. |
| `vo_find_v` | `voice/find/v.mp3` | Can you find Vee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_v` | `voice/here/v.mp3` | Vee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_w` | `voice/letters/w.mp3` | Double you | Any press of W, and on the Dinodex | **Delivered.** Narrator says the letter name only: "W". Clear and bright. |
| `vo_phonics_w` | `voice/phonics/w.mp3` | wuh | "Sound it out" hint for W | **Delivered.** Narrator says the letter sound (/wuh/), cleanly, no vowel tail where possible. |
| `vo_press_w` | `voice/press/w.mp3` | Press Double you! | Prompt when the W dinosaur is hiding | **Delivered.** Narrator: "Press W!" Cheerful invitation. |
| `vo_find_w` | `voice/find/w.mp3` | Can you find Double you? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_w` | `voice/here/w.mp3` | Double you is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_x` | `voice/letters/x.mp3` | Ex | Any press of X, and on the Dinodex | **Delivered.** Narrator says the letter name only: "X". Clear and bright. |
| `vo_phonics_x` | `voice/phonics/x.mp3` | ks | "Sound it out" hint for X | **Delivered.** Narrator says the letter sound (/ks/), cleanly, no vowel tail where possible. |
| `vo_press_x` | `voice/press/x.mp3` | Press Ex! | Prompt when the X dinosaur is hiding | **Delivered.** Narrator: "Press X!" Cheerful invitation. |
| `vo_find_x` | `voice/find/x.mp3` | Can you find Ex? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_x` | `voice/here/x.mp3` | Ex is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_y` | `voice/letters/y.mp3` | Why | Any press of Y, and on the Dinodex | **Delivered.** Narrator says the letter name only: "Y". Clear and bright. |
| `vo_phonics_y` | `voice/phonics/y.mp3` | yuh | "Sound it out" hint for Y | **Delivered.** Narrator says the letter sound (/yuh/), cleanly, no vowel tail where possible. |
| `vo_press_y` | `voice/press/y.mp3` | Press Why! | Prompt when the Y dinosaur is hiding | **Delivered.** Narrator: "Press Y!" Cheerful invitation. |
| `vo_find_y` | `voice/find/y.mp3` | Can you find Why? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_y` | `voice/here/y.mp3` | Why is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_letter_z` | `voice/letters/z.mp3` | Zee | Any press of Z, and on the Dinodex | **Delivered.** Narrator says the letter name only: "Z". Clear and bright. |
| `vo_phonics_z` | `voice/phonics/z.mp3` | zzz | "Sound it out" hint for Z | **Delivered.** Narrator says the letter sound (/zzz/), cleanly, no vowel tail where possible. |
| `vo_press_z` | `voice/press/z.mp3` | Press Zee! | Prompt when the Z dinosaur is hiding | **Delivered.** Narrator: "Press Z!" Cheerful invitation. |
| `vo_find_z` | `voice/find/z.mp3` | Can you find Zee? Look for the glowing key! | Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, encouraging, slower. |
| `vo_here_z` | `voice/here/z.mp3` | Zee is right here! The bouncing key! | Strong hint after several other keys | **Delivered.** Narrator, warm and helpful, never disappointed. |
| `vo_isfor_a` | `voice/is_for/a.mp3` | Ay is for Ankylosaurus! | Right key pressed for Ankylosaurus | **Delivered.** Narrator: "A is for Ankylosaurus!" Big excitement. |
| `vo_name_ankylosaurus` | `voice/names/ankylosaurus.mp3` | Ankylosaurus | Tapping Ankylosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: an-KY-loh-SOR-us. |
| `vo_hello_ankylosaurus` | `voice/dinos/ankylosaurus_hello.mp3` | Hi! I'm Ankylosaurus! | Ankylosaurus after it jumps out | **Delivered.** Ankylosaurus in its own character voice. Size: medium. |
| `vo_fact_ankylosaurus` | `voice/dinos/ankylosaurus_fact.mp3` | I have a big club on my tail! | Ankylosaurus right after its hello | **Delivered.** Ankylosaurus in its own character voice. |
| `vo_isfor_b` | `voice/is_for/b.mp3` | Bee is for Brack-ee-oh-saurus! | Right key pressed for Brachiosaurus | **Delivered.** Narrator: "B is for Brachiosaurus!" Big excitement. |
| `vo_name_brachiosaurus` | `voice/names/brachiosaurus.mp3` | Brack-ee-oh-saurus | Tapping Brachiosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: BRAK-ee-oh-SOR-us. |
| `vo_hello_brachiosaurus` | `voice/dinos/brachiosaurus_hello.mp3` | Hi! I'm Brack-ee-oh-saurus! | Brachiosaurus after it jumps out | **Delivered.** Brachiosaurus in its own character voice. Size: huge. |
| `vo_fact_brachiosaurus` | `voice/dinos/brachiosaurus_fact.mp3` | I am taller than a house! | Brachiosaurus right after its hello | **Delivered.** Brachiosaurus in its own character voice. |
| `vo_isfor_c` | `voice/is_for/c.mp3` | See is for Seh-rat-oh-saurus! | Right key pressed for Ceratosaurus | **Delivered.** Narrator: "C is for Ceratosaurus!" Big excitement. |
| `vo_name_ceratosaurus` | `voice/names/ceratosaurus.mp3` | Seh-rat-oh-saurus | Tapping Ceratosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: seh-RAT-oh-SOR-us. |
| `vo_hello_ceratosaurus` | `voice/dinos/ceratosaurus_hello.mp3` | Hi! I'm Seh-rat-oh-saurus! | Ceratosaurus after it jumps out | **Delivered.** Ceratosaurus in its own character voice. Size: medium. |
| `vo_fact_ceratosaurus` | `voice/dinos/ceratosaurus_fact.mp3` | I have a horn on my nose! | Ceratosaurus right after its hello | **Delivered.** Ceratosaurus in its own character voice. |
| `vo_isfor_d` | `voice/is_for/d.mp3` | Dee is for Dip-lod-oh-cus! | Right key pressed for Diplodocus | **Delivered.** Narrator: "D is for Diplodocus!" Big excitement. |
| `vo_name_diplodocus` | `voice/names/diplodocus.mp3` | Dip-lod-oh-cus | Tapping Diplodocus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: dih-PLOD-oh-kus. |
| `vo_hello_diplodocus` | `voice/dinos/diplodocus_hello.mp3` | Hi! I'm Dip-lod-oh-cus! | Diplodocus after it jumps out | **Delivered.** Diplodocus in its own character voice. Size: huge. |
| `vo_fact_diplodocus` | `voice/dinos/diplodocus_fact.mp3` | My tail is super, super long! | Diplodocus right after its hello | **Delivered.** Diplodocus in its own character voice. |
| `vo_isfor_e` | `voice/is_for/e.mp3` | Ee is for Ed-mon-toe-saurus! | Right key pressed for Edmontosaurus | **Delivered.** Narrator: "E is for Edmontosaurus!" Big excitement. |
| `vo_name_edmontosaurus` | `voice/names/edmontosaurus.mp3` | Ed-mon-toe-saurus | Tapping Edmontosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: ed-MON-toh-SOR-us. |
| `vo_hello_edmontosaurus` | `voice/dinos/edmontosaurus_hello.mp3` | Hi! I'm Ed-mon-toe-saurus! | Edmontosaurus after it jumps out | **Delivered.** Edmontosaurus in its own character voice. Size: large. |
| `vo_fact_edmontosaurus` | `voice/dinos/edmontosaurus_fact.mp3` | I have a beak like a duck! | Edmontosaurus right after its hello | **Delivered.** Edmontosaurus in its own character voice. |
| `vo_isfor_f` | `voice/is_for/f.mp3` | Eff is for Foo-koo-ee-raptor! | Right key pressed for Fukuiraptor | **Delivered.** Narrator: "F is for Fukuiraptor!" Big excitement. |
| `vo_name_fukuiraptor` | `voice/names/fukuiraptor.mp3` | Foo-koo-ee-raptor | Tapping Fukuiraptor or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: FOO-koo-ee-RAP-tor. |
| `vo_hello_fukuiraptor` | `voice/dinos/fukuiraptor_hello.mp3` | Hi! I'm Foo-koo-ee-raptor! | Fukuiraptor after it jumps out | **Delivered.** Fukuiraptor in its own character voice. Size: small. |
| `vo_fact_fukuiraptor` | `voice/dinos/fukuiraptor_fact.mp3` | I can run really fast! | Fukuiraptor right after its hello | **Delivered.** Fukuiraptor in its own character voice. |
| `vo_isfor_g` | `voice/is_for/g.mp3` | Jee is for Gal-ee-my-mus! | Right key pressed for Gallimimus | **Delivered.** Narrator: "G is for Gallimimus!" Big excitement. |
| `vo_name_gallimimus` | `voice/names/gallimimus.mp3` | Gal-ee-my-mus | Tapping Gallimimus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: GAL-ih-MY-mus. |
| `vo_hello_gallimimus` | `voice/dinos/gallimimus_hello.mp3` | Hi! I'm Gal-ee-my-mus! | Gallimimus after it jumps out | **Delivered.** Gallimimus in its own character voice. Size: medium. |
| `vo_fact_gallimimus` | `voice/dinos/gallimimus_fact.mp3` | I run like an ostrich! | Gallimimus right after its hello | **Delivered.** Gallimimus in its own character voice. |
| `vo_isfor_h` | `voice/is_for/h.mp3` | Aitch is for Had-roh-saurus! | Right key pressed for Hadrosaurus | **Delivered.** Narrator: "H is for Hadrosaurus!" Big excitement. |
| `vo_name_hadrosaurus` | `voice/names/hadrosaurus.mp3` | Had-roh-saurus | Tapping Hadrosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: HAD-roh-SOR-us. |
| `vo_hello_hadrosaurus` | `voice/dinos/hadrosaurus_hello.mp3` | Hi! I'm Had-roh-saurus! | Hadrosaurus after it jumps out | **Delivered.** Hadrosaurus in its own character voice. Size: large. |
| `vo_fact_hadrosaurus` | `voice/dinos/hadrosaurus_fact.mp3` | I munch lots and lots of leaves! | Hadrosaurus right after its hello | **Delivered.** Hadrosaurus in its own character voice. |
| `vo_isfor_i` | `voice/is_for/i.mp3` | Eye is for Ig-wan-oh-don! | Right key pressed for Iguanodon | **Delivered.** Narrator: "I is for Iguanodon!" Big excitement. |
| `vo_name_iguanodon` | `voice/names/iguanodon.mp3` | Ig-wan-oh-don | Tapping Iguanodon or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: ig-WAN-oh-don. |
| `vo_hello_iguanodon` | `voice/dinos/iguanodon_hello.mp3` | Hi! I'm Ig-wan-oh-don! | Iguanodon after it jumps out | **Delivered.** Iguanodon in its own character voice. Size: large. |
| `vo_fact_iguanodon` | `voice/dinos/iguanodon_fact.mp3` | I have spiky thumbs! | Iguanodon right after its hello | **Delivered.** Iguanodon in its own character voice. |
| `vo_isfor_j` | `voice/is_for/j.mp3` | Jay is for Joo-rah-ven-ay-tor! | Right key pressed for Juravenator | **Delivered.** Narrator: "J is for Juravenator!" Big excitement. |
| `vo_name_juravenator` | `voice/names/juravenator.mp3` | Joo-rah-ven-ay-tor | Tapping Juravenator or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: JOO-rah-veh-NAY-tor. |
| `vo_hello_juravenator` | `voice/dinos/juravenator_hello.mp3` | Hi! I'm Joo-rah-ven-ay-tor! | Juravenator after it jumps out | **Delivered.** Juravenator in its own character voice. Size: small. |
| `vo_fact_juravenator` | `voice/dinos/juravenator_fact.mp3` | I am small and quick! | Juravenator right after its hello | **Delivered.** Juravenator in its own character voice. |
| `vo_isfor_k` | `voice/is_for/k.mp3` | Kay is for Ken-troh-saurus! | Right key pressed for Kentrosaurus | **Delivered.** Narrator: "K is for Kentrosaurus!" Big excitement. |
| `vo_name_kentrosaurus` | `voice/names/kentrosaurus.mp3` | Ken-troh-saurus | Tapping Kentrosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: KEN-troh-SOR-us. |
| `vo_hello_kentrosaurus` | `voice/dinos/kentrosaurus_hello.mp3` | Hi! I'm Ken-troh-saurus! | Kentrosaurus after it jumps out | **Delivered.** Kentrosaurus in its own character voice. Size: medium. |
| `vo_fact_kentrosaurus` | `voice/dinos/kentrosaurus_fact.mp3` | I have spikes on my back! | Kentrosaurus right after its hello | **Delivered.** Kentrosaurus in its own character voice. |
| `vo_isfor_l` | `voice/is_for/l.mp3` | Ell is for Lam-bee-oh-saurus! | Right key pressed for Lambeosaurus | **Delivered.** Narrator: "L is for Lambeosaurus!" Big excitement. |
| `vo_name_lambeosaurus` | `voice/names/lambeosaurus.mp3` | Lam-bee-oh-saurus | Tapping Lambeosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: LAM-bee-oh-SOR-us. |
| `vo_hello_lambeosaurus` | `voice/dinos/lambeosaurus_hello.mp3` | Hi! I'm Lam-bee-oh-saurus! | Lambeosaurus after it jumps out | **Delivered.** Lambeosaurus in its own character voice. Size: large. |
| `vo_fact_lambeosaurus` | `voice/dinos/lambeosaurus_fact.mp3` | I have a round crest on my head! | Lambeosaurus right after its hello | **Delivered.** Lambeosaurus in its own character voice. |
| `vo_isfor_m` | `voice/is_for/m.mp3` | Em is for My-ah-sore-ah! | Right key pressed for Maiasaura | **Delivered.** Narrator: "M is for Maiasaura!" Big excitement. |
| `vo_name_maiasaura` | `voice/names/maiasaura.mp3` | My-ah-sore-ah | Tapping Maiasaura or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: MY-ah-SOR-ah. |
| `vo_hello_maiasaura` | `voice/dinos/maiasaura_hello.mp3` | Hi! I'm My-ah-sore-ah! | Maiasaura after it jumps out | **Delivered.** Maiasaura in its own character voice. Size: large. |
| `vo_fact_maiasaura` | `voice/dinos/maiasaura_fact.mp3` | I take good care of my babies! | Maiasaura right after its hello | **Delivered.** Maiasaura in its own character voice. |
| `vo_isfor_n` | `voice/is_for/n.mp3` | En is for No-doh-saurus! | Right key pressed for Nodosaurus | **Delivered.** Narrator: "N is for Nodosaurus!" Big excitement. |
| `vo_name_nodosaurus` | `voice/names/nodosaurus.mp3` | No-doh-saurus | Tapping Nodosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: NOH-doh-SOR-us. |
| `vo_hello_nodosaurus` | `voice/dinos/nodosaurus_hello.mp3` | Hi! I'm No-doh-saurus! | Nodosaurus after it jumps out | **Delivered.** Nodosaurus in its own character voice. Size: medium. |
| `vo_fact_nodosaurus` | `voice/dinos/nodosaurus_fact.mp3` | I wear bumpy armor! | Nodosaurus right after its hello | **Delivered.** Nodosaurus in its own character voice. |
| `vo_isfor_o` | `voice/is_for/o.mp3` | Oh is for Oh-vih-raptor! | Right key pressed for Oviraptor | **Delivered.** Narrator: "O is for Oviraptor!" Big excitement. |
| `vo_name_oviraptor` | `voice/names/oviraptor.mp3` | Oh-vih-raptor | Tapping Oviraptor or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: OH-vih-RAP-tor. |
| `vo_hello_oviraptor` | `voice/dinos/oviraptor_hello.mp3` | Hi! I'm Oh-vih-raptor! | Oviraptor after it jumps out | **Delivered.** Oviraptor in its own character voice. Size: small. |
| `vo_fact_oviraptor` | `voice/dinos/oviraptor_fact.mp3` | I sit on my eggs to keep them warm! | Oviraptor right after its hello | **Delivered.** Oviraptor in its own character voice. |
| `vo_isfor_p` | `voice/is_for/p.mp3` | Pee is for Para-saw-roll-oh-fus! | Right key pressed for Parasaurolophus | **Delivered.** Narrator: "P is for Parasaurolophus!" Big excitement. |
| `vo_name_parasaurolophus` | `voice/names/parasaurolophus.mp3` | Para-saw-roll-oh-fus | Tapping Parasaurolophus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: PAR-ah-sor-OL-oh-fus. |
| `vo_hello_parasaurolophus` | `voice/dinos/parasaurolophus_hello.mp3` | Hi! I'm Para-saw-roll-oh-fus! | Parasaurolophus after it jumps out | **Delivered.** Parasaurolophus in its own character voice. Size: large. |
| `vo_fact_parasaurolophus` | `voice/dinos/parasaurolophus_fact.mp3` | My crest goes toot, toot! | Parasaurolophus right after its hello | **Delivered.** Parasaurolophus in its own character voice. |
| `vo_isfor_q` | `voice/is_for/q.mp3` | Cue is for Chee-en-joe-saurus! | Right key pressed for Qianzhousaurus | **Delivered.** Narrator: "Q is for Qianzhousaurus!" Big excitement. |
| `vo_name_qianzhousaurus` | `voice/names/qianzhousaurus.mp3` | Chee-en-joe-saurus | Tapping Qianzhousaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: chee-EN-joh-SOR-us. |
| `vo_hello_qianzhousaurus` | `voice/dinos/qianzhousaurus_hello.mp3` | Hi! I'm Chee-en-joe-saurus! | Qianzhousaurus after it jumps out | **Delivered.** Qianzhousaurus in its own character voice. Size: large. |
| `vo_fact_qianzhousaurus` | `voice/dinos/qianzhousaurus_fact.mp3` | I have a long, long nose! | Qianzhousaurus right after its hello | **Delivered.** Qianzhousaurus in its own character voice. |
| `vo_isfor_r` | `voice/is_for/r.mp3` | Ar is for Rah-jah-saurus! | Right key pressed for Rajasaurus | **Delivered.** Narrator: "R is for Rajasaurus!" Big excitement. |
| `vo_name_rajasaurus` | `voice/names/rajasaurus.mp3` | Rah-jah-saurus | Tapping Rajasaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: RAH-jah-SOR-us. |
| `vo_hello_rajasaurus` | `voice/dinos/rajasaurus_hello.mp3` | Hi! I'm Rah-jah-saurus! | Rajasaurus after it jumps out | **Delivered.** Rajasaurus in its own character voice. Size: large. |
| `vo_fact_rajasaurus` | `voice/dinos/rajasaurus_fact.mp3` | I have a bump on my head! | Rajasaurus right after its hello | **Delivered.** Rajasaurus in its own character voice. |
| `vo_isfor_s` | `voice/is_for/s.mp3` | Ess is for Steg-oh-saurus! | Right key pressed for Stegosaurus | **Delivered.** Narrator: "S is for Stegosaurus!" Big excitement. |
| `vo_name_stegosaurus` | `voice/names/stegosaurus.mp3` | Steg-oh-saurus | Tapping Stegosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: STEG-oh-SOR-us. |
| `vo_hello_stegosaurus` | `voice/dinos/stegosaurus_hello.mp3` | Hi! I'm Steg-oh-saurus! | Stegosaurus after it jumps out | **Delivered.** Stegosaurus in its own character voice. Size: large. |
| `vo_fact_stegosaurus` | `voice/dinos/stegosaurus_fact.mp3` | I have big plates on my back! | Stegosaurus right after its hello | **Delivered.** Stegosaurus in its own character voice. |
| `vo_isfor_t` | `voice/is_for/t.mp3` | Tee is for Tie-ran-oh-saurus! | Right key pressed for Tyrannosaurus | **Delivered.** Narrator: "T is for Tyrannosaurus!" Big excitement. |
| `vo_name_tyrannosaurus` | `voice/names/tyrannosaurus.mp3` | Tie-ran-oh-saurus | Tapping Tyrannosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: tie-RAN-oh-SOR-us. |
| `vo_hello_tyrannosaurus` | `voice/dinos/tyrannosaurus_hello.mp3` | Hi! I'm Tie-ran-oh-saurus! | Tyrannosaurus after it jumps out | **Delivered.** Tyrannosaurus in its own character voice. Size: huge. |
| `vo_fact_tyrannosaurus` | `voice/dinos/tyrannosaurus_fact.mp3` | I have a great big ROAR! | Tyrannosaurus right after its hello | **Delivered.** Tyrannosaurus in its own character voice. |
| `vo_isfor_u` | `voice/is_for/u.mp3` | You is for You-tah-raptor! | Right key pressed for Utahraptor | **Delivered.** Narrator: "U is for Utahraptor!" Big excitement. |
| `vo_name_utahraptor` | `voice/names/utahraptor.mp3` | You-tah-raptor | Tapping Utahraptor or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: YOO-tah-RAP-tor. |
| `vo_hello_utahraptor` | `voice/dinos/utahraptor_hello.mp3` | Hi! I'm You-tah-raptor! | Utahraptor after it jumps out | **Delivered.** Utahraptor in its own character voice. Size: medium. |
| `vo_fact_utahraptor` | `voice/dinos/utahraptor_fact.mp3` | I have big curvy claws! | Utahraptor right after its hello | **Delivered.** Utahraptor in its own character voice. |
| `vo_isfor_v` | `voice/is_for/v.mp3` | Vee is for Veh-loss-ih-raptor! | Right key pressed for Velociraptor | **Delivered.** Narrator: "V is for Velociraptor!" Big excitement. |
| `vo_name_velociraptor` | `voice/names/velociraptor.mp3` | Veh-loss-ih-raptor | Tapping Velociraptor or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: veh-LOSS-ih-RAP-tor. |
| `vo_hello_velociraptor` | `voice/dinos/velociraptor_hello.mp3` | Hi! I'm Veh-loss-ih-raptor! | Velociraptor after it jumps out | **Delivered.** Velociraptor in its own character voice. Size: small. |
| `vo_fact_velociraptor` | `voice/dinos/velociraptor_fact.mp3` | I am covered in feathers! | Velociraptor right after its hello | **Delivered.** Velociraptor in its own character voice. |
| `vo_isfor_w` | `voice/is_for/w.mp3` | Double you is for Wer-hoe-saurus! | Right key pressed for Wuerhosaurus | **Delivered.** Narrator: "W is for Wuerhosaurus!" Big excitement. |
| `vo_name_wuerhosaurus` | `voice/names/wuerhosaurus.mp3` | Wer-hoe-saurus | Tapping Wuerhosaurus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: WER-hoh-SOR-us. |
| `vo_hello_wuerhosaurus` | `voice/dinos/wuerhosaurus_hello.mp3` | Hi! I'm Wer-hoe-saurus! | Wuerhosaurus after it jumps out | **Delivered.** Wuerhosaurus in its own character voice. Size: large. |
| `vo_fact_wuerhosaurus` | `voice/dinos/wuerhosaurus_fact.mp3` | I have flat plates on my back! | Wuerhosaurus right after its hello | **Delivered.** Wuerhosaurus in its own character voice. |
| `vo_isfor_x` | `voice/is_for/x.mp3` | Ex is for Zee-no-sair-ah-tops! | Right key pressed for Xenoceratops | **Delivered.** Narrator: "X is for Xenoceratops!" Big excitement. |
| `vo_name_xenoceratops` | `voice/names/xenoceratops.mp3` | Zee-no-sair-ah-tops | Tapping Xenoceratops or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: ZEE-noh-SER-ah-tops. |
| `vo_hello_xenoceratops` | `voice/dinos/xenoceratops_hello.mp3` | Hi! I'm Zee-no-sair-ah-tops! | Xenoceratops after it jumps out | **Delivered.** Xenoceratops in its own character voice. Size: large. |
| `vo_fact_xenoceratops` | `voice/dinos/xenoceratops_fact.mp3` | I have lots and lots of horns! | Xenoceratops right after its hello | **Delivered.** Xenoceratops in its own character voice. |
| `vo_isfor_y` | `voice/is_for/y.mp3` | Why is for You-tie-ran-us! | Right key pressed for Yutyrannus | **Delivered.** Narrator: "Y is for Yutyrannus!" Big excitement. |
| `vo_name_yutyrannus` | `voice/names/yutyrannus.mp3` | You-tie-ran-us | Tapping Yutyrannus or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: YOO-tie-RAN-us. |
| `vo_hello_yutyrannus` | `voice/dinos/yutyrannus_hello.mp3` | Hi! I'm You-tie-ran-us! | Yutyrannus after it jumps out | **Delivered.** Yutyrannus in its own character voice. Size: large. |
| `vo_fact_yutyrannus` | `voice/dinos/yutyrannus_fact.mp3` | I am fluffy, like a big chick! | Yutyrannus right after its hello | **Delivered.** Yutyrannus in its own character voice. |
| `vo_isfor_z` | `voice/is_for/z.mp3` | Zee is for Zoo-nee-sair-ah-tops! | Right key pressed for Zuniceratops | **Delivered.** Narrator: "Z is for Zuniceratops!" Big excitement. |
| `vo_name_zuniceratops` | `voice/names/zuniceratops.mp3` | Zoo-nee-sair-ah-tops | Tapping Zuniceratops or its Dinodex card | **Delivered.** Narrator says the name slowly and clearly: ZOO-nee-SER-ah-tops. |
| `vo_hello_zuniceratops` | `voice/dinos/zuniceratops_hello.mp3` | Hi! I'm Zoo-nee-sair-ah-tops! | Zuniceratops after it jumps out | **Delivered.** Zuniceratops in its own character voice. Size: medium. |
| `vo_fact_zuniceratops` | `voice/dinos/zuniceratops_fact.mp3` | I have two big horns! | Zuniceratops right after its hello | **Delivered.** Zuniceratops in its own character voice. |
| `vo_fact_xenoceratops_2` | `voice/dinos/xenoceratops_fact_2.mp3` | I have lots and lots of horns! | Xenoceratops right after its hello (second take, picked at random) | **Delivered.** A second take of the same line. |
| `vo_fact_hadrosaurus_2` | `voice/dinos/hadrosaurus_fact_2.mp3` | I munch lots and lots of leaves! | Hadrosaurus right after its hello (second take, picked at random) | **Delivered.** A second take of the same line. |
| `vo_hello_hadrosaurus_2` | `voice/dinos/hadrosaurus_hello_2.mp3` | Hi! I'm Had-roh-saurus! | Hadrosaurus after it jumps out (second take, picked at random) | **Delivered.** A second take of the same line. |
| `vo_hello_tyrannosaurus_2` | `voice/dinos/tyrannosaurus_hello_2.mp3` | Hi! I'm Tie-ran-oh-saurus! | Tyrannosaurus after it jumps out (second take, picked at random) | **Delivered.** A second take of the same line. |
| `vo_phonics_o_2` | `voice/phonics/o_2.mp3` | aw | "Sound it out" hint for O (second take, picked at random) | **Delivered.** A second take of the same line. |
| `vo_hiding_small` | `voice/dinos/hiding_small.mp3` | Hee hee hee! | A hidden small dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for small dinosaurs, very short. |
| `vo_hiding_medium` | `voice/dinos/hiding_medium.mp3` | Hee hee, can't see me! | A hidden medium dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for medium dinosaurs, very short. |
| `vo_hiding_large` | `voice/dinos/hiding_large.mp3` | Ho ho, I'm hiding! | A hidden large dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for large dinosaurs, very short. |
| `vo_hiding_huge` | `voice/dinos/hiding_huge.mp3` | Hoo hoo, find me! | A hidden huge dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for huge dinosaurs, very short. |
| `vo_hiding_kenzo` | `voice/dinos/hiding_kenzo.mp3` | Hee hee! | Sometimes plays instead of the size giggle (1 in 5, never twice in a row) | **Delivered.** The special Kenzo line, recorded by Erikk. The text here is only the browser-voice fallback. |
| `vo_praise_1` | `voice/narrator/praise_1.mp3` | Great job! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_praise_2` | `voice/narrator/praise_2.mp3` | You found it! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_praise_3` | `voice/narrator/praise_3.mp3` | Hooray! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_praise_4` | `voice/narrator/praise_4.mp3` | Wow, well done! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_praise_5` | `voice/narrator/praise_5.mp3` | Yay! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_praise_6` | `voice/narrator/praise_6.mp3` | Super! | Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator. |
| `vo_go_1` | `voice/narrator/go_1.mp3` | Let's go! | Astro starts walking to the next dinosaur | **Delivered.** Narrator. |
| `vo_go_2` | `voice/narrator/go_2.mp3` | Off we go! | Astro starts walking to the next dinosaur | **Delivered.** Narrator. |
| `vo_go_3` | `voice/narrator/go_3.mp3` | Who is next? | Astro starts walking to the next dinosaur | **Delivered.** Narrator. |
| `vo_go_4` | `voice/narrator/go_4.mp3` | Let's find another one! | Astro starts walking to the next dinosaur | **Delivered.** Narrator. |
| `vo_zone_meadow` | `voice/narrator/zone_meadow.mp3` | Welcome to the Sunny Meadow! | Arriving in Sunny Meadow | **Delivered.** Narrator. |
| `vo_zone_fern_forest` | `voice/narrator/zone_fern_forest.mp3` | Welcome to the Fern Forest! | Arriving in Fern Forest | **Delivered.** Narrator. |
| `vo_zone_river_delta` | `voice/narrator/zone_river_delta.mp3` | Welcome to the River Delta! | Arriving in River Delta | **Delivered.** Narrator. |
| `vo_zone_volcano_ridge` | `voice/narrator/zone_volcano_ridge.mp3` | Welcome to the Volcano Ridge! | Arriving in Volcano Ridge | **Delivered.** Narrator. |
| `vo_zone_canyon_nest` | `voice/narrator/zone_canyon_nest.mp3` | Welcome to the Canyon Nest! | Arriving in Canyon Nest | **Delivered.** Narrator. |
| `vo_milestone_5` | `voice/narrator/milestone_5.mp3` | Five dinosaurs! Amazing! | Fifth dinosaur found | **Delivered.** Narrator. |
| `vo_milestone_10` | `voice/narrator/milestone_10.mp3` | Ten dinosaurs! You are a dino explorer! | Tenth dinosaur found | **Delivered.** Narrator. |
| `vo_milestone_15` | `voice/narrator/milestone_15.mp3` | Fifteen dinosaurs! Wow! | Fifteenth dinosaur found | **Delivered.** Narrator. |
| `vo_milestone_20` | `voice/narrator/milestone_20.mp3` | Twenty dinosaurs! Almost there! | Twentieth dinosaur found | **Delivered.** Narrator. |
| `vo_all_found` | `voice/narrator/all_found.mp3` | You found all the dinosaurs! You know your whole keyboard! Hooray! | All 26 found | **Delivered.** Narrator. |
| `vo_free_play` | `voice/narrator/free_play.mp3` | Press any letter to call a dinosaur! | Start of Free Play, and every 20 s of idle in Free Play | **Delivered.** Narrator. |
| `vo_space` | `voice/narrator/space.mp3` | That is the big space bar! It helps me say it again. | First press of the space bar | **Delivered.** Narrator. |
| `vo_other_key` | `voice/narrator/other_key.mp3` | Boing! Try a letter key! | Third non-letter key in a row | **Delivered.** Narrator. |
| `vo_dinodex_open` | `voice/narrator/dinodex_open.mp3` | Here are your dinosaur friends! | Dinodex opens | **Delivered.** Narrator. |
| `vo_dinodex_empty` | `voice/narrator/dinodex_empty.mp3` | Your book is empty. Let's find some dinosaurs! | Dinodex opens with nothing found | **Delivered.** Narrator. |
| `vo_dinodex_locked` | `voice/narrator/dinodex_locked.mp3` | Still hiding! Let's find them on the trail. | Tapping a dinosaur in the Dinodex that is not found yet | **Delivered.** Narrator. |
| `es:vo_title` | `voice/es/narrator/title.mp3` | ¡Dino Letras! ¡Presiona cualquier tecla para jugar! | Spanish mode: Title screen, on load and every 20 s | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_intro` | `voice/es/narrator/intro.mp3` | ¡Hola! Soy Astro. ¡Vamos a encontrar a todos los dinosaurios! Cada uno está escondido. ¡Presiona su letra para saludarlo! | Spanish mode: First start of the trail | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_welcome_back` | `voice/es/narrator/welcome_back.mp3` | ¡Qué bueno verte otra vez! ¡Vamos a encontrar más dinosaurios! | Spanish mode: Starting with saved progress | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_hiding_small` | `voice/es/dinos/hiding_small.mp3` | ¡Ji, ji, ji! | Spanish mode: A hidden small dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for small dinosaurs, very short. Latin American Spanish. |
| `es:vo_hiding_medium` | `voice/es/dinos/hiding_medium.mp3` | ¡Ji, ji, no me ves! | Spanish mode: A hidden medium dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for medium dinosaurs, very short. Latin American Spanish. |
| `es:vo_hiding_large` | `voice/es/dinos/hiding_large.mp3` | ¡Jo, jo, me estoy escondiendo! | Spanish mode: A hidden large dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for large dinosaurs, very short. Latin American Spanish. |
| `es:vo_hiding_huge` | `voice/es/dinos/hiding_huge.mp3` | ¡Ju, ju, encuéntrame! | Spanish mode: A hidden huge dinosaur giggles behind the bush when other keys are pressed | **Delivered.** A playful dino voice sized for huge dinosaurs, very short. Latin American Spanish. |
| `es:vo_praise_1` | `voice/es/narrator/praise_1.mp3` | ¡Muy bien! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_praise_2` | `voice/es/narrator/praise_2.mp3` | ¡Lo encontraste! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_praise_3` | `voice/es/narrator/praise_3.mp3` | ¡Hurra! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_praise_4` | `voice/es/narrator/praise_4.mp3` | ¡Guau, excelente! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_praise_5` | `voice/es/narrator/praise_5.mp3` | ¡Yupi! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_praise_6` | `voice/es/narrator/praise_6.mp3` | ¡Súper! | Spanish mode: Right key, picked at random (never the same twice in a row) | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_go_1` | `voice/es/narrator/go_1.mp3` | ¡Vamos! | Spanish mode: Astro starts walking to the next dinosaur | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_go_2` | `voice/es/narrator/go_2.mp3` | ¡Allá vamos! | Spanish mode: Astro starts walking to the next dinosaur | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_go_3` | `voice/es/narrator/go_3.mp3` | ¿Quién sigue? | Spanish mode: Astro starts walking to the next dinosaur | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_go_4` | `voice/es/narrator/go_4.mp3` | ¡Busquemos otro! | Spanish mode: Astro starts walking to the next dinosaur | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_milestone_5` | `voice/es/narrator/milestone_5.mp3` | ¡Cinco dinosaurios! ¡Increíble! | Spanish mode: Fifth dinosaur found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_milestone_10` | `voice/es/narrator/milestone_10.mp3` | ¡Diez dinosaurios! ¡Qué buena exploración! | Spanish mode: Tenth dinosaur found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_milestone_15` | `voice/es/narrator/milestone_15.mp3` | ¡Quince dinosaurios! ¡Guau! | Spanish mode: Fifteenth dinosaur found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_milestone_20` | `voice/es/narrator/milestone_20.mp3` | ¡Veinte dinosaurios! ¡Ya casi! | Spanish mode: Twentieth dinosaur found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_all_found` | `voice/es/narrator/all_found.mp3` | ¡Encontraste a todos los dinosaurios! ¡Ya conoces todo tu teclado! ¡Hurra! | Spanish mode: All 26 found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_free_play` | `voice/es/narrator/free_play.mp3` | ¡Presiona cualquier letra para llamar a un dinosaurio! | Spanish mode: Start of Free Play, and every 20 s of idle in Free Play | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_space` | `voice/es/narrator/space.mp3` | ¡Esa es la barra espaciadora grande! Me ayuda a decirlo otra vez. | Spanish mode: First press of the space bar | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_other_key` | `voice/es/narrator/other_key.mp3` | ¡Boing! ¡Prueba una tecla con letra! | Spanish mode: Third non-letter key in a row | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_dinodex_open` | `voice/es/narrator/dinodex_open.mp3` | ¡Aquí están tus amigos dinosaurios! | Spanish mode: Dinodex opens | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_dinodex_empty` | `voice/es/narrator/dinodex_empty.mp3` | Tu libro está vacío. ¡Vamos a encontrar dinosaurios! | Spanish mode: Dinodex opens with nothing found | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_dinodex_locked` | `voice/es/narrator/dinodex_locked.mp3` | ¡Todavía está escondido! Vamos a buscarlo en el camino. | Spanish mode: Tapping a dinosaur in the Dinodex that is not found yet | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_zone_meadow` | `voice/es/narrator/zone_meadow.mp3` | ¡Llegamos a la Pradera Soleada! | Spanish mode: Arriving in Sunny Meadow | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_zone_fern_forest` | `voice/es/narrator/zone_fern_forest.mp3` | ¡Llegamos al Bosque de Helechos! | Spanish mode: Arriving in Fern Forest | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_zone_river_delta` | `voice/es/narrator/zone_river_delta.mp3` | ¡Llegamos al Delta del Río! | Spanish mode: Arriving in River Delta | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_zone_volcano_ridge` | `voice/es/narrator/zone_volcano_ridge.mp3` | ¡Llegamos a la Cresta del Volcán! | Spanish mode: Arriving in Volcano Ridge | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_zone_canyon_nest` | `voice/es/narrator/zone_canyon_nest.mp3` | ¡Llegamos al Nido del Cañón! | Spanish mode: Arriving in Canyon Nest | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_letter_a` | `voice/es/letters/a.mp3` | a | Spanish mode: Any press of A, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "a". |
| `es:vo_press_a` | `voice/es/press/a.mp3` | ¡Presiona la a! | Spanish mode: Prompt when the A dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_a` | `voice/es/find/a.mp3` | ¿Puedes encontrar la a? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_a` | `voice/es/here/a.mp3` | ¡La a está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_a` | `voice/es/is_for/a.mp3` | ¡A de Anquilosaurio! | Spanish mode: Right key pressed for Anquilosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_ankylosaurus` | `voice/es/names/ankylosaurus.mp3` | Anquilosaurio | Spanish mode: Tapping Anquilosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: an-qui-lo-SAU-rio. |
| `es:vo_hello_ankylosaurus` | `voice/es/dinos/ankylosaurus_hello.mp3` | ¡Hola! ¡Soy Anquilosaurio! | Spanish mode: Anquilosaurio after it jumps out | **Delivered.** Anquilosaurio in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_ankylosaurus` | `voice/es/dinos/ankylosaurus_fact.mp3` | ¡Tengo un mazo grande en la cola! | Spanish mode: Anquilosaurio right after its hello | **Delivered.** Anquilosaurio in the same character voice as its English lines. |
| `es:vo_letter_b` | `voice/es/letters/b.mp3` | be | Spanish mode: Any press of B, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "be". |
| `es:vo_press_b` | `voice/es/press/b.mp3` | ¡Presiona la be! | Spanish mode: Prompt when the B dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_b` | `voice/es/find/b.mp3` | ¿Puedes encontrar la be? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_b` | `voice/es/here/b.mp3` | ¡La be está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_b` | `voice/es/is_for/b.mp3` | ¡Be de Braquiosaurio! | Spanish mode: Right key pressed for Braquiosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_brachiosaurus` | `voice/es/names/brachiosaurus.mp3` | Braquiosaurio | Spanish mode: Tapping Braquiosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: bra-quio-SAU-rio. |
| `es:vo_hello_brachiosaurus` | `voice/es/dinos/brachiosaurus_hello.mp3` | ¡Hola! ¡Soy Braquiosaurio! | Spanish mode: Braquiosaurio after it jumps out | **Delivered.** Braquiosaurio in the same character voice as its English lines. Size: huge. |
| `es:vo_fact_brachiosaurus` | `voice/es/dinos/brachiosaurus_fact.mp3` | ¡Soy más alto que una casa! | Spanish mode: Braquiosaurio right after its hello | **Delivered.** Braquiosaurio in the same character voice as its English lines. |
| `es:vo_letter_c` | `voice/es/letters/c.mp3` | ce | Spanish mode: Any press of C, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ce". |
| `es:vo_press_c` | `voice/es/press/c.mp3` | ¡Presiona la ce! | Spanish mode: Prompt when the C dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_c` | `voice/es/find/c.mp3` | ¿Puedes encontrar la ce? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_c` | `voice/es/here/c.mp3` | ¡La ce está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_c` | `voice/es/is_for/c.mp3` | ¡Ce de Ceratosaurio! | Spanish mode: Right key pressed for Ceratosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_ceratosaurus` | `voice/es/names/ceratosaurus.mp3` | Ceratosaurio | Spanish mode: Tapping Ceratosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ce-ra-to-SAU-rio. |
| `es:vo_hello_ceratosaurus` | `voice/es/dinos/ceratosaurus_hello.mp3` | ¡Hola! ¡Soy Ceratosaurio! | Spanish mode: Ceratosaurio after it jumps out | **Delivered.** Ceratosaurio in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_ceratosaurus` | `voice/es/dinos/ceratosaurus_fact.mp3` | ¡Tengo un cuerno en la nariz! | Spanish mode: Ceratosaurio right after its hello | **Delivered.** Ceratosaurio in the same character voice as its English lines. |
| `es:vo_letter_d` | `voice/es/letters/d.mp3` | de | Spanish mode: Any press of D, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "de". |
| `es:vo_press_d` | `voice/es/press/d.mp3` | ¡Presiona la de! | Spanish mode: Prompt when the D dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_d` | `voice/es/find/d.mp3` | ¿Puedes encontrar la de? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_d` | `voice/es/here/d.mp3` | ¡La de está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_d` | `voice/es/is_for/d.mp3` | ¡De de Diplódocus! | Spanish mode: Right key pressed for Diplodocus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_diplodocus` | `voice/es/names/diplodocus.mp3` | Diplódocus | Spanish mode: Tapping Diplodocus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: di-PLÓ-do-cus. |
| `es:vo_hello_diplodocus` | `voice/es/dinos/diplodocus_hello.mp3` | ¡Hola! ¡Soy Diplódocus! | Spanish mode: Diplodocus after it jumps out | **Delivered.** Diplodocus in the same character voice as its English lines. Size: huge. |
| `es:vo_fact_diplodocus` | `voice/es/dinos/diplodocus_fact.mp3` | ¡Mi cola es súper, súper larga! | Spanish mode: Diplodocus right after its hello | **Delivered.** Diplodocus in the same character voice as its English lines. |
| `es:vo_letter_e` | `voice/es/letters/e.mp3` | e | Spanish mode: Any press of E, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "e". |
| `es:vo_press_e` | `voice/es/press/e.mp3` | ¡Presiona la e! | Spanish mode: Prompt when the E dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_e` | `voice/es/find/e.mp3` | ¿Puedes encontrar la e? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_e` | `voice/es/here/e.mp3` | ¡La e está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_e` | `voice/es/is_for/e.mp3` | ¡E de Edmontosaurio! | Spanish mode: Right key pressed for Edmontosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_edmontosaurus` | `voice/es/names/edmontosaurus.mp3` | Edmontosaurio | Spanish mode: Tapping Edmontosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ed-mon-to-SAU-rio. |
| `es:vo_hello_edmontosaurus` | `voice/es/dinos/edmontosaurus_hello.mp3` | ¡Hola! ¡Soy Edmontosaurio! | Spanish mode: Edmontosaurio after it jumps out | **Delivered.** Edmontosaurio in the same character voice as its English lines. Size: large. |
| `es:vo_fact_edmontosaurus` | `voice/es/dinos/edmontosaurus_fact.mp3` | ¡Tengo un pico como de pato! | Spanish mode: Edmontosaurio right after its hello | **Delivered.** Edmontosaurio in the same character voice as its English lines. |
| `es:vo_letter_f` | `voice/es/letters/f.mp3` | efe | Spanish mode: Any press of F, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "efe". |
| `es:vo_press_f` | `voice/es/press/f.mp3` | ¡Presiona la efe! | Spanish mode: Prompt when the F dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_f` | `voice/es/find/f.mp3` | ¿Puedes encontrar la efe? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_f` | `voice/es/here/f.mp3` | ¡La efe está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_f` | `voice/es/is_for/f.mp3` | ¡Efe de Fukuirráptor! | Spanish mode: Right key pressed for Fukuirraptor | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_fukuiraptor` | `voice/es/names/fukuiraptor.mp3` | Fukuirráptor | Spanish mode: Tapping Fukuirraptor or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: fu-kui-RRAP-tor. |
| `es:vo_hello_fukuiraptor` | `voice/es/dinos/fukuiraptor_hello.mp3` | ¡Hola! ¡Soy Fukuirráptor! | Spanish mode: Fukuirraptor after it jumps out | **Delivered.** Fukuirraptor in the same character voice as its English lines. Size: small. |
| `es:vo_fact_fukuiraptor` | `voice/es/dinos/fukuiraptor_fact.mp3` | ¡Puedo correr muy rápido! | Spanish mode: Fukuirraptor right after its hello | **Delivered.** Fukuirraptor in the same character voice as its English lines. |
| `es:vo_letter_g` | `voice/es/letters/g.mp3` | ge | Spanish mode: Any press of G, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ge". |
| `es:vo_press_g` | `voice/es/press/g.mp3` | ¡Presiona la ge! | Spanish mode: Prompt when the G dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_g` | `voice/es/find/g.mp3` | ¿Puedes encontrar la ge? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_g` | `voice/es/here/g.mp3` | ¡La ge está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_g` | `voice/es/is_for/g.mp3` | ¡Ge de Galimímus! | Spanish mode: Right key pressed for Gallimimus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_gallimimus` | `voice/es/names/gallimimus.mp3` | Galimímus | Spanish mode: Tapping Gallimimus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ga-li-MI-mus. |
| `es:vo_hello_gallimimus` | `voice/es/dinos/gallimimus_hello.mp3` | ¡Hola! ¡Soy Galimímus! | Spanish mode: Gallimimus after it jumps out | **Delivered.** Gallimimus in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_gallimimus` | `voice/es/dinos/gallimimus_fact.mp3` | ¡Corro como un avestruz! | Spanish mode: Gallimimus right after its hello | **Delivered.** Gallimimus in the same character voice as its English lines. |
| `es:vo_letter_h` | `voice/es/letters/h.mp3` | hache | Spanish mode: Any press of H, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "hache". |
| `es:vo_press_h` | `voice/es/press/h.mp3` | ¡Presiona la hache! | Spanish mode: Prompt when the H dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_h` | `voice/es/find/h.mp3` | ¿Puedes encontrar la hache? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_h` | `voice/es/here/h.mp3` | ¡La hache está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_h` | `voice/es/is_for/h.mp3` | ¡Hache de Hadrosaurio! | Spanish mode: Right key pressed for Hadrosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_hadrosaurus` | `voice/es/names/hadrosaurus.mp3` | Hadrosaurio | Spanish mode: Tapping Hadrosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: a-dro-SAU-rio. |
| `es:vo_hello_hadrosaurus` | `voice/es/dinos/hadrosaurus_hello.mp3` | ¡Hola! ¡Soy Hadrosaurio! | Spanish mode: Hadrosaurio after it jumps out | **Delivered.** Hadrosaurio in the same character voice as its English lines. Size: large. |
| `es:vo_fact_hadrosaurus` | `voice/es/dinos/hadrosaurus_fact.mp3` | ¡Como muchas, muchas hojas! | Spanish mode: Hadrosaurio right after its hello | **Delivered.** Hadrosaurio in the same character voice as its English lines. |
| `es:vo_letter_i` | `voice/es/letters/i.mp3` | i | Spanish mode: Any press of I, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "i". |
| `es:vo_press_i` | `voice/es/press/i.mp3` | ¡Presiona la i! | Spanish mode: Prompt when the I dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_i` | `voice/es/find/i.mp3` | ¿Puedes encontrar la i? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_i` | `voice/es/here/i.mp3` | ¡La i está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_i` | `voice/es/is_for/i.mp3` | ¡I de Iguanodonte! | Spanish mode: Right key pressed for Iguanodonte | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_iguanodon` | `voice/es/names/iguanodon.mp3` | Iguanodonte | Spanish mode: Tapping Iguanodonte or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: i-gua-no-DON-te. |
| `es:vo_hello_iguanodon` | `voice/es/dinos/iguanodon_hello.mp3` | ¡Hola! ¡Soy Iguanodonte! | Spanish mode: Iguanodonte after it jumps out | **Delivered.** Iguanodonte in the same character voice as its English lines. Size: large. |
| `es:vo_fact_iguanodon` | `voice/es/dinos/iguanodon_fact.mp3` | ¡Tengo pulgares puntiagudos! | Spanish mode: Iguanodonte right after its hello | **Delivered.** Iguanodonte in the same character voice as its English lines. |
| `es:vo_letter_j` | `voice/es/letters/j.mp3` | jota | Spanish mode: Any press of J, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "jota". |
| `es:vo_press_j` | `voice/es/press/j.mp3` | ¡Presiona la jota! | Spanish mode: Prompt when the J dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_j` | `voice/es/find/j.mp3` | ¿Puedes encontrar la jota? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_j` | `voice/es/here/j.mp3` | ¡La jota está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_j` | `voice/es/is_for/j.mp3` | ¡Jota de Juravenátor! | Spanish mode: Right key pressed for Juravenator | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_juravenator` | `voice/es/names/juravenator.mp3` | Juravenátor | Spanish mode: Tapping Juravenator or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ju-ra-ve-NA-tor. |
| `es:vo_hello_juravenator` | `voice/es/dinos/juravenator_hello.mp3` | ¡Hola! ¡Soy Juravenátor! | Spanish mode: Juravenator after it jumps out | **Delivered.** Juravenator in the same character voice as its English lines. Size: small. |
| `es:vo_fact_juravenator` | `voice/es/dinos/juravenator_fact.mp3` | ¡Soy pequeño y rápido! | Spanish mode: Juravenator right after its hello | **Delivered.** Juravenator in the same character voice as its English lines. |
| `es:vo_letter_k` | `voice/es/letters/k.mp3` | ka | Spanish mode: Any press of K, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ka". |
| `es:vo_press_k` | `voice/es/press/k.mp3` | ¡Presiona la ka! | Spanish mode: Prompt when the K dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_k` | `voice/es/find/k.mp3` | ¿Puedes encontrar la ka? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_k` | `voice/es/here/k.mp3` | ¡La ka está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_k` | `voice/es/is_for/k.mp3` | ¡Ka de Kentrosaurio! | Spanish mode: Right key pressed for Kentrosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_kentrosaurus` | `voice/es/names/kentrosaurus.mp3` | Kentrosaurio | Spanish mode: Tapping Kentrosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ken-tro-SAU-rio. |
| `es:vo_hello_kentrosaurus` | `voice/es/dinos/kentrosaurus_hello.mp3` | ¡Hola! ¡Soy Kentrosaurio! | Spanish mode: Kentrosaurio after it jumps out | **Delivered.** Kentrosaurio in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_kentrosaurus` | `voice/es/dinos/kentrosaurus_fact.mp3` | ¡Tengo picos en la espalda! | Spanish mode: Kentrosaurio right after its hello | **Delivered.** Kentrosaurio in the same character voice as its English lines. |
| `es:vo_letter_l` | `voice/es/letters/l.mp3` | ele | Spanish mode: Any press of L, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ele". |
| `es:vo_press_l` | `voice/es/press/l.mp3` | ¡Presiona la ele! | Spanish mode: Prompt when the L dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_l` | `voice/es/find/l.mp3` | ¿Puedes encontrar la ele? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_l` | `voice/es/here/l.mp3` | ¡La ele está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_l` | `voice/es/is_for/l.mp3` | ¡Ele de Lambeosaurio! | Spanish mode: Right key pressed for Lambeosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_lambeosaurus` | `voice/es/names/lambeosaurus.mp3` | Lambeosaurio | Spanish mode: Tapping Lambeosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: lam-be-o-SAU-rio. |
| `es:vo_hello_lambeosaurus` | `voice/es/dinos/lambeosaurus_hello.mp3` | ¡Hola! ¡Soy Lambeosaurio! | Spanish mode: Lambeosaurio after it jumps out | **Delivered.** Lambeosaurio in the same character voice as its English lines. Size: large. |
| `es:vo_fact_lambeosaurus` | `voice/es/dinos/lambeosaurus_fact.mp3` | ¡Tengo una cresta redonda en la cabeza! | Spanish mode: Lambeosaurio right after its hello | **Delivered.** Lambeosaurio in the same character voice as its English lines. |
| `es:vo_letter_m` | `voice/es/letters/m.mp3` | eme | Spanish mode: Any press of M, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "eme". |
| `es:vo_press_m` | `voice/es/press/m.mp3` | ¡Presiona la eme! | Spanish mode: Prompt when the M dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_m` | `voice/es/find/m.mp3` | ¿Puedes encontrar la eme? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_m` | `voice/es/here/m.mp3` | ¡La eme está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_m` | `voice/es/is_for/m.mp3` | ¡Eme de Maiasaura! | Spanish mode: Right key pressed for Maiasaura | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_maiasaura` | `voice/es/names/maiasaura.mp3` | Maiasaura | Spanish mode: Tapping Maiasaura or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: mai-a-SAU-ra. |
| `es:vo_hello_maiasaura` | `voice/es/dinos/maiasaura_hello.mp3` | ¡Hola! ¡Soy Maiasaura! | Spanish mode: Maiasaura after it jumps out | **Delivered.** Maiasaura in the same character voice as its English lines. Size: large. |
| `es:vo_fact_maiasaura` | `voice/es/dinos/maiasaura_fact.mp3` | ¡Cuido muy bien a mis bebés! | Spanish mode: Maiasaura right after its hello | **Delivered.** Maiasaura in the same character voice as its English lines. |
| `es:vo_letter_n` | `voice/es/letters/n.mp3` | ene | Spanish mode: Any press of N, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ene". |
| `es:vo_press_n` | `voice/es/press/n.mp3` | ¡Presiona la ene! | Spanish mode: Prompt when the N dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_n` | `voice/es/find/n.mp3` | ¿Puedes encontrar la ene? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_n` | `voice/es/here/n.mp3` | ¡La ene está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_n` | `voice/es/is_for/n.mp3` | ¡Ene de Nodosaurio! | Spanish mode: Right key pressed for Nodosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_nodosaurus` | `voice/es/names/nodosaurus.mp3` | Nodosaurio | Spanish mode: Tapping Nodosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: no-do-SAU-rio. |
| `es:vo_hello_nodosaurus` | `voice/es/dinos/nodosaurus_hello.mp3` | ¡Hola! ¡Soy Nodosaurio! | Spanish mode: Nodosaurio after it jumps out | **Delivered.** Nodosaurio in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_nodosaurus` | `voice/es/dinos/nodosaurus_fact.mp3` | ¡Tengo una armadura llena de bolitas! | Spanish mode: Nodosaurio right after its hello | **Delivered.** Nodosaurio in the same character voice as its English lines. |
| `es:vo_letter_ñ` | `voice/es/letters/enye.mp3` | eñe | Spanish mode: Any press of Ñ, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "eñe". |
| `es:vo_press_ñ` | `voice/es/press/enye.mp3` | ¡Presiona la eñe! | Spanish mode: Prompt when the Ñ dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_ñ` | `voice/es/find/enye.mp3` | ¿Puedes encontrar la eñe? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_ñ` | `voice/es/here/enye.mp3` | ¡La eñe está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_ñ` | `voice/es/is_for/enye.mp3` | ¡Eñe de Ñandú! | Spanish mode: Right key pressed for Ñandú | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_nandu` | `voice/es/names/nandu.mp3` | Ñandú | Spanish mode: Tapping Ñandú or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ñan-DÚ. |
| `es:vo_hello_nandu` | `voice/es/dinos/nandu_hello.mp3` | ¡Hola! ¡Soy Ñandú! | Spanish mode: Ñandú after it jumps out | **Delivered.** Ñandú in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_nandu` | `voice/es/dinos/nandu_fact.mp3` | ¡Soy un ave, y las aves vienen de los dinosaurios! | Spanish mode: Ñandú right after its hello | **Delivered.** Ñandú in the same character voice as its English lines. |
| `es:vo_letter_o` | `voice/es/letters/o.mp3` | o | Spanish mode: Any press of O, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "o". |
| `es:vo_press_o` | `voice/es/press/o.mp3` | ¡Presiona la o! | Spanish mode: Prompt when the O dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_o` | `voice/es/find/o.mp3` | ¿Puedes encontrar la o? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_o` | `voice/es/here/o.mp3` | ¡La o está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_o` | `voice/es/is_for/o.mp3` | ¡O de Ovirráptor! | Spanish mode: Right key pressed for Oviraptor | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_oviraptor` | `voice/es/names/oviraptor.mp3` | Ovirráptor | Spanish mode: Tapping Oviraptor or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: o-vi-RRAP-tor. |
| `es:vo_hello_oviraptor` | `voice/es/dinos/oviraptor_hello.mp3` | ¡Hola! ¡Soy Ovirráptor! | Spanish mode: Oviraptor after it jumps out | **Delivered.** Oviraptor in the same character voice as its English lines. Size: small. |
| `es:vo_fact_oviraptor` | `voice/es/dinos/oviraptor_fact.mp3` | ¡Me siento en mis huevos para darles calor! | Spanish mode: Oviraptor right after its hello | **Delivered.** Oviraptor in the same character voice as its English lines. |
| `es:vo_letter_p` | `voice/es/letters/p.mp3` | pe | Spanish mode: Any press of P, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "pe". |
| `es:vo_press_p` | `voice/es/press/p.mp3` | ¡Presiona la pe! | Spanish mode: Prompt when the P dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_p` | `voice/es/find/p.mp3` | ¿Puedes encontrar la pe? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_p` | `voice/es/here/p.mp3` | ¡La pe está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_p` | `voice/es/is_for/p.mp3` | ¡Pe de Parasaurólofus! | Spanish mode: Right key pressed for Parasaurolofus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_parasaurolophus` | `voice/es/names/parasaurolophus.mp3` | Parasaurólofus | Spanish mode: Tapping Parasaurolofus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: pa-ra-sau-RÓ-lo-fus. |
| `es:vo_hello_parasaurolophus` | `voice/es/dinos/parasaurolophus_hello.mp3` | ¡Hola! ¡Soy Parasaurólofus! | Spanish mode: Parasaurolofus after it jumps out | **Delivered.** Parasaurolofus in the same character voice as its English lines. Size: large. |
| `es:vo_fact_parasaurolophus` | `voice/es/dinos/parasaurolophus_fact.mp3` | ¡Mi cresta hace tuu, tuu! | Spanish mode: Parasaurolofus right after its hello | **Delivered.** Parasaurolofus in the same character voice as its English lines. |
| `es:vo_letter_q` | `voice/es/letters/q.mp3` | cu | Spanish mode: Any press of Q, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "cu". |
| `es:vo_press_q` | `voice/es/press/q.mp3` | ¡Presiona la cu! | Spanish mode: Prompt when the Q dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_q` | `voice/es/find/q.mp3` | ¿Puedes encontrar la cu? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_q` | `voice/es/here/q.mp3` | ¡La cu está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_q` | `voice/es/is_for/q.mp3` | ¡Cu de Chianyosaurus! | Spanish mode: Right key pressed for Qianzhousaurus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_qianzhousaurus` | `voice/es/names/qianzhousaurus.mp3` | Chianyosaurus | Spanish mode: Tapping Qianzhousaurus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: chian-yo-SAU-rus. |
| `es:vo_hello_qianzhousaurus` | `voice/es/dinos/qianzhousaurus_hello.mp3` | ¡Hola! ¡Soy Chianyosaurus! | Spanish mode: Qianzhousaurus after it jumps out | **Delivered.** Qianzhousaurus in the same character voice as its English lines. Size: large. |
| `es:vo_fact_qianzhousaurus` | `voice/es/dinos/qianzhousaurus_fact.mp3` | ¡Tengo una nariz larga, larga! | Spanish mode: Qianzhousaurus right after its hello | **Delivered.** Qianzhousaurus in the same character voice as its English lines. |
| `es:vo_letter_r` | `voice/es/letters/r.mp3` | erre | Spanish mode: Any press of R, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "erre". |
| `es:vo_press_r` | `voice/es/press/r.mp3` | ¡Presiona la erre! | Spanish mode: Prompt when the R dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_r` | `voice/es/find/r.mp3` | ¿Puedes encontrar la erre? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_r` | `voice/es/here/r.mp3` | ¡La erre está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_r` | `voice/es/is_for/r.mp3` | ¡Erre de Rayasaurio! | Spanish mode: Right key pressed for Rajasaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_rajasaurus` | `voice/es/names/rajasaurus.mp3` | Rayasaurio | Spanish mode: Tapping Rajasaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ra-ya-SAU-rio. |
| `es:vo_hello_rajasaurus` | `voice/es/dinos/rajasaurus_hello.mp3` | ¡Hola! ¡Soy Rayasaurio! | Spanish mode: Rajasaurio after it jumps out | **Delivered.** Rajasaurio in the same character voice as its English lines. Size: large. |
| `es:vo_fact_rajasaurus` | `voice/es/dinos/rajasaurus_fact.mp3` | ¡Tengo un chichón en la cabeza! | Spanish mode: Rajasaurio right after its hello | **Delivered.** Rajasaurio in the same character voice as its English lines. |
| `es:vo_letter_s` | `voice/es/letters/s.mp3` | ese | Spanish mode: Any press of S, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ese". |
| `es:vo_press_s` | `voice/es/press/s.mp3` | ¡Presiona la ese! | Spanish mode: Prompt when the S dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_s` | `voice/es/find/s.mp3` | ¿Puedes encontrar la ese? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_s` | `voice/es/here/s.mp3` | ¡La ese está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_s` | `voice/es/is_for/s.mp3` | ¡Ese de Estegosaurus! | Spanish mode: Right key pressed for Stegosaurus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_stegosaurus` | `voice/es/names/stegosaurus.mp3` | Estegosaurus | Spanish mode: Tapping Stegosaurus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: es-te-go-SAU-rus. |
| `es:vo_hello_stegosaurus` | `voice/es/dinos/stegosaurus_hello.mp3` | ¡Hola! ¡Soy Estegosaurus! | Spanish mode: Stegosaurus after it jumps out | **Delivered.** Stegosaurus in the same character voice as its English lines. Size: large. |
| `es:vo_fact_stegosaurus` | `voice/es/dinos/stegosaurus_fact.mp3` | ¡Tengo placas grandes en la espalda! | Spanish mode: Stegosaurus right after its hello | **Delivered.** Stegosaurus in the same character voice as its English lines. |
| `es:vo_letter_t` | `voice/es/letters/t.mp3` | te | Spanish mode: Any press of T, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "te". |
| `es:vo_press_t` | `voice/es/press/t.mp3` | ¡Presiona la te! | Spanish mode: Prompt when the T dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_t` | `voice/es/find/t.mp3` | ¿Puedes encontrar la te? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_t` | `voice/es/here/t.mp3` | ¡La te está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_t` | `voice/es/is_for/t.mp3` | ¡Te de Tiranosaurio! | Spanish mode: Right key pressed for Tiranosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_tyrannosaurus` | `voice/es/names/tyrannosaurus.mp3` | Tiranosaurio | Spanish mode: Tapping Tiranosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ti-ra-no-SAU-rio. |
| `es:vo_hello_tyrannosaurus` | `voice/es/dinos/tyrannosaurus_hello.mp3` | ¡Hola! ¡Soy Tiranosaurio! | Spanish mode: Tiranosaurio after it jumps out | **Delivered.** Tiranosaurio in the same character voice as its English lines. Size: huge. |
| `es:vo_fact_tyrannosaurus` | `voice/es/dinos/tyrannosaurus_fact.mp3` | ¡Tengo un rugido enorme! | Spanish mode: Tiranosaurio right after its hello | **Delivered.** Tiranosaurio in the same character voice as its English lines. |
| `es:vo_letter_u` | `voice/es/letters/u.mp3` | u | Spanish mode: Any press of U, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "u". |
| `es:vo_press_u` | `voice/es/press/u.mp3` | ¡Presiona la u! | Spanish mode: Prompt when the U dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_u` | `voice/es/find/u.mp3` | ¿Puedes encontrar la u? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_u` | `voice/es/here/u.mp3` | ¡La u está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_u` | `voice/es/is_for/u.mp3` | ¡U de Utarráptor! | Spanish mode: Right key pressed for Utahraptor | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_utahraptor` | `voice/es/names/utahraptor.mp3` | Utarráptor | Spanish mode: Tapping Utahraptor or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: u-ta-RRAP-tor. |
| `es:vo_hello_utahraptor` | `voice/es/dinos/utahraptor_hello.mp3` | ¡Hola! ¡Soy Utarráptor! | Spanish mode: Utahraptor after it jumps out | **Delivered.** Utahraptor in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_utahraptor` | `voice/es/dinos/utahraptor_fact.mp3` | ¡Tengo garras grandes y curvas! | Spanish mode: Utahraptor right after its hello | **Delivered.** Utahraptor in the same character voice as its English lines. |
| `es:vo_letter_v` | `voice/es/letters/v.mp3` | ve | Spanish mode: Any press of V, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ve". |
| `es:vo_press_v` | `voice/es/press/v.mp3` | ¡Presiona la ve! | Spanish mode: Prompt when the V dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_v` | `voice/es/find/v.mp3` | ¿Puedes encontrar la ve? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_v` | `voice/es/here/v.mp3` | ¡La ve está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_v` | `voice/es/is_for/v.mp3` | ¡Ve de Velocirráptor! | Spanish mode: Right key pressed for Velociraptor | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_velociraptor` | `voice/es/names/velociraptor.mp3` | Velocirráptor | Spanish mode: Tapping Velociraptor or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: ve-lo-ci-RRAP-tor. |
| `es:vo_hello_velociraptor` | `voice/es/dinos/velociraptor_hello.mp3` | ¡Hola! ¡Soy Velocirráptor! | Spanish mode: Velociraptor after it jumps out | **Delivered.** Velociraptor in the same character voice as its English lines. Size: small. |
| `es:vo_fact_velociraptor` | `voice/es/dinos/velociraptor_fact.mp3` | ¡Estoy cubierto de plumas! | Spanish mode: Velociraptor right after its hello | **Delivered.** Velociraptor in the same character voice as its English lines. |
| `es:vo_letter_w` | `voice/es/letters/w.mp3` | doble ve | Spanish mode: Any press of W, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "doble ve". |
| `es:vo_press_w` | `voice/es/press/w.mp3` | ¡Presiona la doble ve! | Spanish mode: Prompt when the W dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_w` | `voice/es/find/w.mp3` | ¿Puedes encontrar la doble ve? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_w` | `voice/es/here/w.mp3` | ¡La doble ve está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_w` | `voice/es/is_for/w.mp3` | ¡Doble ve de Uerjosaurio! | Spanish mode: Right key pressed for Wuerhosaurio | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_wuerhosaurus` | `voice/es/names/wuerhosaurus.mp3` | Uerjosaurio | Spanish mode: Tapping Wuerhosaurio or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: uer-jo-SAU-rio. |
| `es:vo_hello_wuerhosaurus` | `voice/es/dinos/wuerhosaurus_hello.mp3` | ¡Hola! ¡Soy Uerjosaurio! | Spanish mode: Wuerhosaurio after it jumps out | **Delivered.** Wuerhosaurio in the same character voice as its English lines. Size: large. |
| `es:vo_fact_wuerhosaurus` | `voice/es/dinos/wuerhosaurus_fact.mp3` | ¡Tengo placas planas en la espalda! | Spanish mode: Wuerhosaurio right after its hello | **Delivered.** Wuerhosaurio in the same character voice as its English lines. |
| `es:vo_letter_x` | `voice/es/letters/x.mp3` | equis | Spanish mode: Any press of X, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "equis". |
| `es:vo_press_x` | `voice/es/press/x.mp3` | ¡Presiona la equis! | Spanish mode: Prompt when the X dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_x` | `voice/es/find/x.mp3` | ¿Puedes encontrar la equis? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_x` | `voice/es/here/x.mp3` | ¡La equis está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_x` | `voice/es/is_for/x.mp3` | ¡Equis de Senocératops! | Spanish mode: Right key pressed for Xenoceratops | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_xenoceratops` | `voice/es/names/xenoceratops.mp3` | Senocératops | Spanish mode: Tapping Xenoceratops or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: se-no-CE-ra-tops. |
| `es:vo_hello_xenoceratops` | `voice/es/dinos/xenoceratops_hello.mp3` | ¡Hola! ¡Soy Senocératops! | Spanish mode: Xenoceratops after it jumps out | **Delivered.** Xenoceratops in the same character voice as its English lines. Size: large. |
| `es:vo_fact_xenoceratops` | `voice/es/dinos/xenoceratops_fact.mp3` | ¡Tengo muchos, muchos cuernos! | Spanish mode: Xenoceratops right after its hello | **Delivered.** Xenoceratops in the same character voice as its English lines. |
| `es:vo_letter_y` | `voice/es/letters/y.mp3` | ye | Spanish mode: Any press of Y, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "ye". |
| `es:vo_press_y` | `voice/es/press/y.mp3` | ¡Presiona la ye! | Spanish mode: Prompt when the Y dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_y` | `voice/es/find/y.mp3` | ¿Puedes encontrar la ye? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_y` | `voice/es/here/y.mp3` | ¡La ye está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_y` | `voice/es/is_for/y.mp3` | ¡Ye de Yutiránus! | Spanish mode: Right key pressed for Yutyrannus | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_yutyrannus` | `voice/es/names/yutyrannus.mp3` | Yutiránus | Spanish mode: Tapping Yutyrannus or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: yu-ti-RRA-nus. |
| `es:vo_hello_yutyrannus` | `voice/es/dinos/yutyrannus_hello.mp3` | ¡Hola! ¡Soy Yutiránus! | Spanish mode: Yutyrannus after it jumps out | **Delivered.** Yutyrannus in the same character voice as its English lines. Size: large. |
| `es:vo_fact_yutyrannus` | `voice/es/dinos/yutyrannus_fact.mp3` | ¡Soy esponjoso, como un pollito gigante! | Spanish mode: Yutyrannus right after its hello | **Delivered.** Yutyrannus in the same character voice as its English lines. |
| `es:vo_letter_z` | `voice/es/letters/z.mp3` | zeta | Spanish mode: Any press of Z, and on the Dinodex | **Delivered.** Narrator says the Spanish letter name only: "zeta". |
| `es:vo_press_z` | `voice/es/press/z.mp3` | ¡Presiona la zeta! | Spanish mode: Prompt when the Z dinosaur is hiding | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. |
| `es:vo_find_z` | `voice/es/find/z.mp3` | ¿Puedes encontrar la zeta? ¡Busca la tecla que brilla! | Spanish mode: Re-prompt after a few other keys or 8 s idle | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Encouraging, slower. |
| `es:vo_here_z` | `voice/es/here/z.mp3` | ¡La zeta está aquí! ¡La tecla que salta! | Spanish mode: Strong hint after several other keys | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Warm, never disappointed. |
| `es:vo_isfor_z` | `voice/es/is_for/z.mp3` | ¡Zeta de Zunicératops! | Spanish mode: Right key pressed for Zuniceratops | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Big excitement. |
| `es:vo_name_zuniceratops` | `voice/es/names/zuniceratops.mp3` | Zunicératops | Spanish mode: Tapping Zuniceratops or its Dinodex card | **Delivered.** Narrator, Latin American Spanish: the same voice as the English lines. Slowly and clearly: zu-ni-CE-ra-tops. |
| `es:vo_hello_zuniceratops` | `voice/es/dinos/zuniceratops_hello.mp3` | ¡Hola! ¡Soy Zunicératops! | Spanish mode: Zuniceratops after it jumps out | **Delivered.** Zuniceratops in the same character voice as its English lines. Size: medium. |
| `es:vo_fact_zuniceratops` | `voice/es/dinos/zuniceratops_fact.mp3` | ¡Tengo dos cuernos grandes! | Spanish mode: Zuniceratops right after its hello | **Delivered.** Zuniceratops in the same character voice as its English lines. |

