# Dino Letters: sprite list

Every sprite, animation, background and interface piece the game needs.
Generated from `src/lib/dino-world/sprites.ts` by `npm run dino:lists`;
edit that file, not this one.

**Total: 240 files, 1381 animation frames. Delivered: 211.** The explorer: 2 · The 26 dinosaurs: 104 · World and backgrounds: 44 · Props: 36 · Effects: 16 · Interface: 15 · Dinodex: 7 · Space map: 15 · Type: 1.

## Still needed

30 files are not delivered yet (or were delivered but can't be used; see their notes):

- **The 26 dinosaurs:** `dino_ankylosaurus_card`
- **World and backgrounds:** `river_delta_fore_left`, `river_delta_flyer`, `volcano_ridge_flyer`, `canyon_nest_props`, `canyon_nest_fore_left`, `canyon_nest_flyer`, `cloud_set`
- **Effects:** `fx_confetti`
- **Dinodex:** `dex_journal`, `dex_page`, `dex_holo_base`, `dex_buttons`, `dex_stamp`, `dex_complete_banner`
- **Space map:** `map_space_bg`, `map_stars_far`, `map_nebula`, `map_stars_near`, `map_dino_planet`, `map_zone_pins`, `map_route`, `map_astro_marker`, `map_crescent`, `map_moon`, `map_comet`, `map_frame`, `map_open_close`, `ui_map_button`, `ui_map_close`

## Style

- Friendly first: big eyes, round shapes, soft outlines, smiles, no bared
  teeth, nothing that reads as scary. Volcanoes steam; they never erupt.
- Bright, saturated, high contrast against the sky, so a dinosaur reads at a
  glance even when only its head peeks over a bush.
- Dinosaurs face **left** (toward Astro, who walks left to right). Mirroring
  is done in code.
- The placeholder art in `src/lib/dino-world/art.ts` sets the colours and
  silhouettes for each dinosaur; treat it as a colour script, not a style.

## Delivery

- PNG with alpha, at 2× logical size (the sizes below are source sizes).
  Sheets are row-major, one animation per row, with timings in
  `sprite_map.json` as in the Atlas art pack.
- Drop each file at `public/dino-world/sprites/<file>` and add it to
  `DELIVERED` in `sprites.ts`; the game shows it instead of the
  placeholder. Files can arrive one at a time.
- Dinosaur cell sizes match the Atlas size classes in
  `atlas/roadmap/dino-world.md`, so the same sheets serve the Bevy world.

## The explorer (2)

Astro the Archivist, the player character.

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `astro_sheet` | `cast/astro/sheet.webp` | 384 × 512 per cell, pivot 192, 496 | idle (4, loop): Breathing, small hat wobble<br>walk (6, loop): Happy bouncy walk along the trail (about 8 fps)<br>point (4): Points at the bush where a dinosaur is hiding, then holds<br>look_keyboard (4): Glances down toward the keyboard while the prompt plays<br>cheer (6): Jumps with both arms up when a dinosaur is found<br>wave (6, loop): Waves at the dinosaur that just said hello<br>giggle (4): Little laugh when a different letter is pressed (never sad or disappointed)<br>book_open (6): Opens the Dinodex and holds it up<br>dance (8, loop): Victory dance at the end | **Delivered.** Astro the Archivist in field gear (safari hat, satchel, the Dinodex book). Facing right only; the trail scrolls left to right. Chunky, round, readable at small size. |
| `astro_portrait` | `cast/astro/portrait.webp` | 256 × 256, 4 mouth shapes | static | **Delivered.** Astro head for the title screen and the intro line. Mouth shapes: closed, open, wide, smile. |

## The 26 dinosaurs (104)

Four files each: an animation sheet, a Dinodex card illustration, a dialogue portrait and a head icon. Every dinosaur uses the same nine animations so the game code treats them alike.

### Animations on every dinosaur sheet

| Row | Animation | Frames | Loop | What it shows |
| --- | --- | --- | --- | --- |
| 1 | hide_peek | 4 | yes | Behind the bush: only the top of the head and eyes peek over, blinking and looking around |
| 2 | giggle | 4 | no | Still hidden: wiggles and giggles when a different key is pressed |
| 3 | jump_out | 6 | no | Bursts up and out from behind the bush, lands with a little squash |
| 4 | cheer | 6 | no | Happy celebration in character |
| 5 | talk | 4 | yes | Mouth open and close while its hello and fact play |
| 6 | idle | 4 | yes | Breathing, tail sway, blinks |
| 7 | wave | 4 | yes | Waves a foot, tail or head bob goodbye as Astro walks on |
| 8 | walk | 6 | yes | Trots in from the side |
| 9 | happy_bounce | 4 | no | Already found: bounces when its letter is pressed again |

### Per dinosaur

| Id | File | Size | Notes |
| --- | --- | --- | --- |
| `dino_ankylosaurus_sheet` | `cast/dinos/ankylosaurus/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** A for Ankylosaurus (medium, armored, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a big club on my tail!" Cheer: wags its club tail like a puppy. |
| `dino_ankylosaurus_card` | `cast/dinos/ankylosaurus/card.png` | 512 × 640 | Ankylosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_ankylosaurus_portrait` | `cast/dinos/ankylosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Ankylosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_ankylosaurus_icon` | `cast/dinos/ankylosaurus/icon.png` | 96 × 96 | **Delivered.** Ankylosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_brachiosaurus_sheet` | `cast/dinos/brachiosaurus/sheet.png` | 768 × 768 (192 × 192 logical, pivot 384, 756) | **Delivered.** B for Brachiosaurus (huge, sauropod, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I am taller than a house!" Cheer: stretches its neck up high and wiggles its head. |
| `dino_brachiosaurus_card` | `cast/dinos/brachiosaurus/card.png` | 512 × 640 | **Delivered.** Brachiosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_brachiosaurus_portrait` | `cast/dinos/brachiosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Brachiosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_brachiosaurus_icon` | `cast/dinos/brachiosaurus/icon.png` | 96 × 96 | **Delivered.** Brachiosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_ceratosaurus_sheet` | `cast/dinos/ceratosaurus/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** C for Ceratosaurus (medium, theropod, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a horn on my nose!" Cheer: jumps, spins and smiles. |
| `dino_ceratosaurus_card` | `cast/dinos/ceratosaurus/card.png` | 512 × 640 | **Delivered.** Ceratosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_ceratosaurus_portrait` | `cast/dinos/ceratosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Ceratosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_ceratosaurus_icon` | `cast/dinos/ceratosaurus/icon.png` | 96 × 96 | **Delivered.** Ceratosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_diplodocus_sheet` | `cast/dinos/diplodocus/sheet.png` | 768 × 768 (192 × 192 logical, pivot 384, 756) | **Delivered.** D for Diplodocus (huge, sauropod, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "My tail is super, super long!" Cheer: whips its tail in a big happy swoosh. |
| `dino_diplodocus_card` | `cast/dinos/diplodocus/card.png` | 512 × 640 | **Delivered.** Diplodocus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_diplodocus_portrait` | `cast/dinos/diplodocus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Diplodocus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_diplodocus_icon` | `cast/dinos/diplodocus/icon.png` | 96 × 96 | **Delivered.** Diplodocus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_edmontosaurus_sheet` | `cast/dinos/edmontosaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** E for Edmontosaurus (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a beak like a duck!" Cheer: jumps, spins and smiles. |
| `dino_edmontosaurus_card` | `cast/dinos/edmontosaurus/card.png` | 512 × 640 | **Delivered.** Edmontosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_edmontosaurus_portrait` | `cast/dinos/edmontosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Edmontosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_edmontosaurus_icon` | `cast/dinos/edmontosaurus/icon.png` | 96 × 96 | **Delivered.** Edmontosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_fukuiraptor_sheet` | `cast/dinos/fukuiraptor/sheet.png` | 192 × 256 (48 × 64 logical, pivot 96, 248) | **Delivered.** F for Fukuiraptor (small, raptor, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I can run really fast!" Cheer: jumps, spins and smiles. |
| `dino_fukuiraptor_card` | `cast/dinos/fukuiraptor/card.png` | 512 × 640 | **Delivered.** Fukuiraptor illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_fukuiraptor_portrait` | `cast/dinos/fukuiraptor/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Fukuiraptor expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_fukuiraptor_icon` | `cast/dinos/fukuiraptor/icon.png` | 96 × 96 | **Delivered.** Fukuiraptor head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_gallimimus_sheet` | `cast/dinos/gallimimus/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** G for Gallimimus (medium, raptor, both). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I run like an ostrich!" Cheer: jumps, spins and smiles. |
| `dino_gallimimus_card` | `cast/dinos/gallimimus/card.png` | 512 × 640 | **Delivered.** Gallimimus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_gallimimus_portrait` | `cast/dinos/gallimimus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Gallimimus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. The 8-face sheet is delivered. |
| `dino_gallimimus_icon` | `cast/dinos/gallimimus/icon.png` | 96 × 96 | **Delivered.** Gallimimus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_hadrosaurus_sheet` | `cast/dinos/hadrosaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** H for Hadrosaurus (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I munch lots and lots of leaves!" Cheer: jumps, spins and smiles. |
| `dino_hadrosaurus_card` | `cast/dinos/hadrosaurus/card.png` | 512 × 640 | **Delivered.** Hadrosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_hadrosaurus_portrait` | `cast/dinos/hadrosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Hadrosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_hadrosaurus_icon` | `cast/dinos/hadrosaurus/icon.png` | 96 × 96 | **Delivered.** Hadrosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_iguanodon_sheet` | `cast/dinos/iguanodon/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** I for Iguanodon (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have spiky thumbs!" Cheer: jumps, spins and smiles. |
| `dino_iguanodon_card` | `cast/dinos/iguanodon/card.png` | 512 × 640 | **Delivered.** Iguanodon illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_iguanodon_portrait` | `cast/dinos/iguanodon/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Iguanodon expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_iguanodon_icon` | `cast/dinos/iguanodon/icon.png` | 96 × 96 | **Delivered.** Iguanodon head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_juravenator_sheet` | `cast/dinos/juravenator/sheet.png` | 192 × 256 (48 × 64 logical, pivot 96, 248) | **Delivered.** J for Juravenator (small, raptor, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I am small and quick!" Cheer: jumps, spins and smiles. |
| `dino_juravenator_card` | `cast/dinos/juravenator/card.png` | 512 × 640 | **Delivered.** Juravenator illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_juravenator_portrait` | `cast/dinos/juravenator/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Juravenator expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_juravenator_icon` | `cast/dinos/juravenator/icon.png` | 96 × 96 | **Delivered.** Juravenator head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_kentrosaurus_sheet` | `cast/dinos/kentrosaurus/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** K for Kentrosaurus (medium, plated, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have spikes on my back!" Cheer: jumps, spins and smiles. |
| `dino_kentrosaurus_card` | `cast/dinos/kentrosaurus/card.png` | 512 × 640 | **Delivered.** Kentrosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_kentrosaurus_portrait` | `cast/dinos/kentrosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Kentrosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_kentrosaurus_icon` | `cast/dinos/kentrosaurus/icon.png` | 96 × 96 | **Delivered.** Kentrosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_lambeosaurus_sheet` | `cast/dinos/lambeosaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** L for Lambeosaurus (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a round crest on my head!" Cheer: jumps, spins and smiles. |
| `dino_lambeosaurus_card` | `cast/dinos/lambeosaurus/card.png` | 512 × 640 | **Delivered.** Lambeosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_lambeosaurus_portrait` | `cast/dinos/lambeosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Lambeosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_lambeosaurus_icon` | `cast/dinos/lambeosaurus/icon.png` | 96 × 96 | **Delivered.** Lambeosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_maiasaura_sheet` | `cast/dinos/maiasaura/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** M for Maiasaura (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I take good care of my babies!" Cheer: a baby pops up beside it and they cheer together. |
| `dino_maiasaura_card` | `cast/dinos/maiasaura/card.png` | 512 × 640 | **Delivered.** Maiasaura illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_maiasaura_portrait` | `cast/dinos/maiasaura/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Maiasaura expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_maiasaura_icon` | `cast/dinos/maiasaura/icon.png` | 96 × 96 | **Delivered.** Maiasaura head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_nodosaurus_sheet` | `cast/dinos/nodosaurus/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** N for Nodosaurus (medium, armored, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I wear bumpy armor!" Cheer: jumps, spins and smiles. |
| `dino_nodosaurus_card` | `cast/dinos/nodosaurus/card.png` | 512 × 640 | **Delivered.** Nodosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_nodosaurus_portrait` | `cast/dinos/nodosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Nodosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_nodosaurus_icon` | `cast/dinos/nodosaurus/icon.png` | 96 × 96 | **Delivered.** Nodosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_oviraptor_sheet` | `cast/dinos/oviraptor/sheet.png` | 192 × 256 (48 × 64 logical, pivot 96, 248) | **Delivered.** O for Oviraptor (small, raptor, both). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I sit on my eggs to keep them warm!" Cheer: flaps its feathered arms and shows off an egg. |
| `dino_oviraptor_card` | `cast/dinos/oviraptor/card.png` | 512 × 640 | **Delivered.** Oviraptor illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_oviraptor_portrait` | `cast/dinos/oviraptor/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Oviraptor expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_oviraptor_icon` | `cast/dinos/oviraptor/icon.png` | 96 × 96 | **Delivered.** Oviraptor head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_parasaurolophus_sheet` | `cast/dinos/parasaurolophus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** P for Parasaurolophus (large, hadrosaur, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "My crest goes toot, toot!" Cheer: toots through its crest, music notes pop out. |
| `dino_parasaurolophus_card` | `cast/dinos/parasaurolophus/card.png` | 512 × 640 | **Delivered.** Parasaurolophus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_parasaurolophus_portrait` | `cast/dinos/parasaurolophus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Parasaurolophus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_parasaurolophus_icon` | `cast/dinos/parasaurolophus/icon.png` | 96 × 96 | **Delivered.** Parasaurolophus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_qianzhousaurus_sheet` | `cast/dinos/qianzhousaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** Q for Qianzhousaurus (large, theropod, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a long, long nose!" Cheer: jumps, spins and smiles. |
| `dino_qianzhousaurus_card` | `cast/dinos/qianzhousaurus/card.png` | 512 × 640 | **Delivered.** Qianzhousaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_qianzhousaurus_portrait` | `cast/dinos/qianzhousaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Qianzhousaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_qianzhousaurus_icon` | `cast/dinos/qianzhousaurus/icon.png` | 96 × 96 | **Delivered.** Qianzhousaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_rajasaurus_sheet` | `cast/dinos/rajasaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** R for Rajasaurus (large, theropod, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a bump on my head!" Cheer: jumps, spins and smiles. |
| `dino_rajasaurus_card` | `cast/dinos/rajasaurus/card.png` | 512 × 640 | **Delivered.** Rajasaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_rajasaurus_portrait` | `cast/dinos/rajasaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Rajasaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_rajasaurus_icon` | `cast/dinos/rajasaurus/icon.png` | 96 × 96 | **Delivered.** Rajasaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_stegosaurus_sheet` | `cast/dinos/stegosaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** S for Stegosaurus (large, plated, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have big plates on my back!" Cheer: plates glow and it does a little hop. |
| `dino_stegosaurus_card` | `cast/dinos/stegosaurus/card.png` | 512 × 640 | **Delivered.** Stegosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_stegosaurus_portrait` | `cast/dinos/stegosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Stegosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_stegosaurus_icon` | `cast/dinos/stegosaurus/icon.png` | 96 × 96 | **Delivered.** Stegosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_tyrannosaurus_sheet` | `cast/dinos/tyrannosaurus/sheet.png` | 768 × 768 (192 × 192 logical, pivot 384, 756) | **Delivered.** T for Tyrannosaurus (huge, theropod, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have a great big ROAR!" Cheer: a huge happy roar with tiny arms waving. |
| `dino_tyrannosaurus_card` | `cast/dinos/tyrannosaurus/card.png` | 512 × 640 | **Delivered.** Tyrannosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_tyrannosaurus_portrait` | `cast/dinos/tyrannosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Tyrannosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_tyrannosaurus_icon` | `cast/dinos/tyrannosaurus/icon.png` | 96 × 96 | **Delivered.** Tyrannosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_utahraptor_sheet` | `cast/dinos/utahraptor/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** U for Utahraptor (medium, raptor, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have big curvy claws!" Cheer: jumps, spins and smiles. |
| `dino_utahraptor_card` | `cast/dinos/utahraptor/card.png` | 512 × 640 | **Delivered.** Utahraptor illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_utahraptor_portrait` | `cast/dinos/utahraptor/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Utahraptor expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_utahraptor_icon` | `cast/dinos/utahraptor/icon.png` | 96 × 96 | **Delivered.** Utahraptor head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_velociraptor_sheet` | `cast/dinos/velociraptor/sheet.png` | 192 × 256 (48 × 64 logical, pivot 96, 248) | **Delivered.** V for Velociraptor (small, raptor, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I am covered in feathers!" Cheer: jumps, spins and smiles. |
| `dino_velociraptor_card` | `cast/dinos/velociraptor/card.png` | 512 × 640 | **Delivered.** Velociraptor illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_velociraptor_portrait` | `cast/dinos/velociraptor/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Velociraptor expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_velociraptor_icon` | `cast/dinos/velociraptor/icon.png` | 96 × 96 | **Delivered.** Velociraptor head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_wuerhosaurus_sheet` | `cast/dinos/wuerhosaurus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** W for Wuerhosaurus (large, plated, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have flat plates on my back!" Cheer: jumps, spins and smiles. |
| `dino_wuerhosaurus_card` | `cast/dinos/wuerhosaurus/card.png` | 512 × 640 | **Delivered.** Wuerhosaurus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_wuerhosaurus_portrait` | `cast/dinos/wuerhosaurus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Wuerhosaurus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_wuerhosaurus_icon` | `cast/dinos/wuerhosaurus/icon.png` | 96 × 96 | **Delivered.** Wuerhosaurus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_xenoceratops_sheet` | `cast/dinos/xenoceratops/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** X for Xenoceratops (large, ceratopsian, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have lots and lots of horns!" Cheer: jumps, spins and smiles. |
| `dino_xenoceratops_card` | `cast/dinos/xenoceratops/card.png` | 512 × 640 | **Delivered.** Xenoceratops illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_xenoceratops_portrait` | `cast/dinos/xenoceratops/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Xenoceratops expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_xenoceratops_icon` | `cast/dinos/xenoceratops/icon.png` | 96 × 96 | **Delivered.** Xenoceratops head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_yutyrannus_sheet` | `cast/dinos/yutyrannus/sheet.png` | 640 × 512 (160 × 128 logical, pivot 320, 500) | **Delivered.** Y for Yutyrannus (large, theropod, meat). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I am fluffy, like a big chick!" Cheer: jumps, spins and smiles. |
| `dino_yutyrannus_card` | `cast/dinos/yutyrannus/card.png` | 512 × 640 | **Delivered.** Yutyrannus illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_yutyrannus_portrait` | `cast/dinos/yutyrannus/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Yutyrannus expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_yutyrannus_icon` | `cast/dinos/yutyrannus/icon.png` | 96 × 96 | **Delivered.** Yutyrannus head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |
| `dino_zuniceratops_sheet` | `cast/dinos/zuniceratops/sheet.png` | 384 × 384 (96 × 96 logical, pivot 192, 376) | **Delivered.** Z for Zuniceratops (medium, ceratopsian, plants). Faces left toward Astro; right-facing is mirrored in code. Friendly: big eyes, soft shapes, a smile, no bared teeth. Fact it says: "I have two big horns!" Cheer: jumps, spins and smiles. |
| `dino_zuniceratops_card` | `cast/dinos/zuniceratops/card.png` | 512 × 640 | **Delivered.** Zuniceratops illustration for its Dinodex card, front three-quarter view, a little more detail than the sheet. |
| `dino_zuniceratops_portrait` | `cast/dinos/zuniceratops/portrait.png` | 4 × 2 faces, 512 × 512 each | **Delivered.** Zuniceratops expression sheet, head and shoulders, transparent. Top row: smile, talking, laughing (sparkle), surprised. Bottom row: unsure, smug, wink, excited. The name pop-up opens surprised when found (laughing when tapped, excited in the Dinodex), lip-syncs with smile, talking and excited, and leaves laughing, winking or smug. Only the older 4-face strip is in so far: send the 8-face sheet. |
| `dino_zuniceratops_icon` | `cast/dinos/zuniceratops/icon.png` | 96 × 96 | **Delivered.** Zuniceratops head icon, shown in its hatched egg in the egg row and in the Dinodex grid. |

## World and backgrounds (44)

Five zones in trail order, each with a parallax set, plus the title screen.

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `title_background` | `scenes/title/background.png` | 1920 × 1080 | static | **Delivered.** No longer needed: the title is now built live from the Sunny Meadow layers, corners and butterfly, with HD Astro and two dinosaurs. |
| `meadow_sky` | `scenes/meadow/sky.png` | 1920 × 1080 (1672 × 941 is fine) | static | **Delivered.** Sunny Meadow sky (letters ABCDE). Static, does not scroll. Placeholder colours #7cc8f2 → #d8f1ff. |
| `meadow_far` | `scenes/meadow/far.png` | 2400 × 600, tiles horizontally | static | **Delivered.** Sunny Meadow far layer (scrolls at 0.15×): rolling green hills, puffy clouds |
| `meadow_near` | `scenes/meadow/near.png` | 2000 × 600, tiles horizontally | static | **Delivered.** Sunny Meadow near layer (scrolls at 0.45×): round trees and bushes |
| `meadow_ground` | `scenes/meadow/ground.png` | 512 × 360, tiles horizontally | static | **Delivered.** Sunny Meadow ground strip under the trail with a dirt path through it. |
| `meadow_props` | `scenes/meadow/props.png` | a strip of 5–6 separate props on transparency (any size; I pack them) | static | **Delivered.** Sunny Meadow small trail props: flowers, small conifer, boulder, mushrooms, butterfly (4-frame), log. A butterfly or other flyer in the strip becomes the zone's flyer. |
| `meadow_fore_left` | `scenes/meadow/fore.png` | one wide plate (about 2172 × 724) with a plant cluster in each bottom corner | static | **Delivered.** Sunny Meadow foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right. |
| `meadow_flyer` | `scenes/meadow/flyer.png` | 160 × 160, 1 pose | static | **Delivered.** Sunny Meadow small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap. |
| `meadow_banner` | `scenes/meadow/banner.png` | 1200 × 240 | static | **Delivered.** Zone banner art for "Sunny Meadow" arrival (the name is drawn as text on top). |
| `fern_forest_sky` | `scenes/fern_forest/sky.png` | 1920 × 1080 (1672 × 941 is fine) | static | **Delivered.** Fern Forest sky (letters FGHIJ). Static, does not scroll. Placeholder colours #6fbfa8 → #d6f5e3. |
| `fern_forest_far` | `scenes/fern_forest/far.png` | 2400 × 600, tiles horizontally | static | **Delivered.** Fern Forest far layer (scrolls at 0.15×): misty silhouettes of giant ferns and conifers |
| `fern_forest_near` | `scenes/fern_forest/near.png` | 2000 × 600, tiles horizontally | static | **Delivered.** Fern Forest near layer (scrolls at 0.45×): big fern fronds and cycads |
| `fern_forest_ground` | `scenes/fern_forest/ground.png` | 512 × 360, tiles horizontally | static | **Delivered.** Fern Forest ground strip under the trail with a dirt path through it. |
| `fern_forest_props` | `scenes/fern_forest/props.png` | a strip of 5–6 separate props on transparency (any size; I pack them) | static | **Delivered.** Fern Forest small trail props: fern (4-frame sway), cycad, mossy rock, mushroom ring, dragonfly (4-frame), stump. A butterfly or other flyer in the strip becomes the zone's flyer. |
| `fern_forest_fore_left` | `scenes/fern_forest/fore.png` | one wide plate (about 2172 × 724) with a plant cluster in each bottom corner | static | **Delivered.** Fern Forest foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right. |
| `fern_forest_flyer` | `scenes/fern_forest/flyer.png` | 160 × 160, 1 pose | static | **Delivered.** Fern Forest small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap. |
| `fern_forest_banner` | `scenes/fern_forest/banner.png` | 1200 × 240 | static | **Delivered.** Zone banner art for "Fern Forest" arrival (the name is drawn as text on top). |
| `river_delta_sky` | `scenes/river_delta/sky.png` | 1920 × 1080 (1672 × 941 is fine) | static | **Delivered.** River Delta sky (letters KLMNO). Static, does not scroll. Placeholder colours #73b9f0 → #e3f6ff. |
| `river_delta_far` | `scenes/river_delta/far.png` | 2400 × 600, tiles horizontally | static | **Delivered.** River Delta far layer (scrolls at 0.15×): wide river shining in the distance, low hills |
| `river_delta_near` | `scenes/river_delta/near.png` | 2000 × 600, tiles horizontally | static | **Delivered.** River Delta near layer (scrolls at 0.45×): riverbank with reeds and a band of blue water |
| `river_delta_ground` | `scenes/river_delta/ground.png` | 512 × 360, tiles horizontally | static | **Delivered.** River Delta ground strip under the trail with a dirt path through it. |
| `river_delta_props` | `scenes/river_delta/props.png` | a strip of 5–6 separate props on transparency (any size; I pack them) | static | **Delivered.** River Delta small trail props: lily-pad puddle, reeds (4-frame sway), stepping stones, frog (4-frame), turtle, driftwood. A butterfly or other flyer in the strip becomes the zone's flyer. |
| `river_delta_fore_left` | `scenes/river_delta/fore.png` | one wide plate (about 2172 × 724) with a plant cluster in each bottom corner | static | River Delta foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right. |
| `river_delta_flyer` | `scenes/river_delta/flyer.png` | 160 × 160, 1 pose | static | River Delta small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap. |
| `river_delta_banner` | `scenes/river_delta/banner.png` | 1200 × 240 | static | **Delivered.** Zone banner art for "River Delta" arrival (the name is drawn as text on top). |
| `volcano_ridge_sky` | `scenes/volcano_ridge/sky.png` | 1920 × 1080 (1672 × 941 is fine) | static | **Delivered.** Volcano Ridge sky (letters PQRST). Static, does not scroll. Placeholder colours #f2a96e → #ffe6c4. |
| `volcano_ridge_far` | `scenes/volcano_ridge/far.png` | 2400 × 600, tiles horizontally | static | **Delivered.** Volcano Ridge far layer (scrolls at 0.15×): a calm, smiling-shaped volcano with a soft steam puff (never erupting) |
| `volcano_ridge_near` | `scenes/volcano_ridge/near.png` | 2000 × 600, tiles horizontally | static | **Delivered.** Volcano Ridge near layer (scrolls at 0.45×): warm rocks and boulders |
| `volcano_ridge_ground` | `scenes/volcano_ridge/ground.png` | 512 × 360, tiles horizontally | static | **Delivered.** Volcano Ridge ground strip under the trail with a dirt path through it. |
| `volcano_ridge_props` | `scenes/volcano_ridge/props.png` | a strip of 5–6 separate props on transparency (any size; I pack them) | static | **Delivered.** Volcano Ridge small trail props: boulder, steam vent (uses fx_steam), crystal rock, warm puddle, fossil footprint, cactus-like cycad. A butterfly or other flyer in the strip becomes the zone's flyer. |
| `volcano_ridge_fore_left` | `scenes/volcano_ridge/fore.png` | one wide plate (about 2172 × 724) with a plant cluster in each bottom corner | static | **Delivered.** Volcano Ridge foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right. |
| `volcano_ridge_flyer` | `scenes/volcano_ridge/flyer.png` | 160 × 160, 1 pose | static | Volcano Ridge small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap. |
| `volcano_ridge_banner` | `scenes/volcano_ridge/banner.png` | 1200 × 240 | static | **Delivered.** Zone banner art for "Volcano Ridge" arrival (the name is drawn as text on top). |
| `canyon_nest_sky` | `scenes/canyon_nest/sky.png` | 1920 × 1080 (1672 × 941 is fine) | static | **Delivered.** Canyon Nest sky (letters UVWXYZ). Static, does not scroll. Placeholder colours #ee8a8a → #ffd9b3. |
| `canyon_nest_far` | `scenes/canyon_nest/far.png` | 2400 × 600, tiles horizontally | static | **Delivered.** Canyon Nest far layer (scrolls at 0.15×): red canyon walls and mesas at golden hour |
| `canyon_nest_near` | `scenes/canyon_nest/near.png` | 2000 × 600, tiles horizontally | static | **Delivered.** Canyon Nest near layer (scrolls at 0.45×): flat-topped rock pillars with nests on top |
| `canyon_nest_ground` | `scenes/canyon_nest/ground.png` | 512 × 360, tiles horizontally | static | **Delivered.** Canyon Nest ground strip under the trail with a dirt path through it. |
| `canyon_nest_props` | `scenes/canyon_nest/props.png` | a strip of 5–6 separate props on transparency (any size; I pack them) | static | Canyon Nest small trail props: nest with eggs, crystals (4-frame shimmer), feather, cactus, skull-free fossil bones, tumbleweed. A butterfly or other flyer in the strip becomes the zone's flyer. |
| `canyon_nest_fore_left` | `scenes/canyon_nest/fore.png` | one wide plate (about 2172 × 724) with a plant cluster in each bottom corner | static | Canyon Nest foreground corners, drawn in front of everything. Keep each corner under a third of the width so Astro stays clear. I split it into fore_left and fore_right. |
| `canyon_nest_flyer` | `scenes/canyon_nest/flyer.png` | 160 × 160, 1 pose | static | Canyon Nest small sky flyer (butterfly, dragonfly…) that drifts across the scene. I make the wing flap. |
| `canyon_nest_banner` | `scenes/canyon_nest/banner.png` | 1200 × 240 | static | **Delivered.** Zone banner art for "Canyon Nest" arrival (the name is drawn as text on top). |
| `zone_gate` | `scenes/shared/zone_gate.png` | 384 × 512, 2 states | static | **Delivered.** Vine archway that marks the border between zones; closed and open states. Astro walks through it. |
| `pterosaur_flyby` | `scenes/shared/pterosaur.png` | 192 × 128 per frame | flap (6, loop): Glides across left to right | **Delivered.** Ambient flier across the sky. |
| `cloud_set` | `scenes/shared/clouds.png` | 512 × 256 per cell, 4 cells | static | Soft clouds that drift slowly across the sky in every zone. |

## Props (36)

Things on the trail.

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `meadow_bush` | `props/bushes/meadow_bush.png` | 3 × 2 frames, about 500 × 350 each | sway (3, loop): Gentle sway<br>rustle (3): Squash, bounce with leaves, settle | **Delivered.** Sunny Meadow hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle. |
| `meadow_bush_front` | `props/bushes/meadow_front.png` | about 1200 × 160-220 | static | **Delivered.** Sunny Meadow strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs. |
| `fern_forest_bush` | `props/bushes/fern_forest_bush.png` | 3 × 2 frames, about 500 × 350 each | sway (3, loop): Gentle sway<br>rustle (3): Squash, bounce with leaves, settle | **Delivered.** Fern Forest hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle. |
| `fern_forest_bush_front` | `props/bushes/fern_forest_front.png` | about 1200 × 160-220 | static | **Delivered.** Fern Forest strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs. |
| `river_delta_bush` | `props/bushes/river_delta_bush.png` | 3 × 2 frames, about 500 × 350 each | sway (3, loop): Gentle sway<br>rustle (3): Squash, bounce with leaves, settle | **Delivered.** River Delta hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle. |
| `river_delta_bush_front` | `props/bushes/river_delta_front.png` | about 1200 × 160-220 | static | **Delivered.** River Delta strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs. |
| `volcano_ridge_bush` | `props/bushes/volcano_ridge_bush.png` | 3 × 2 frames, about 500 × 350 each | sway (3, loop): Gentle sway<br>rustle (3): Squash, bounce with leaves, settle | **Delivered.** Volcano Ridge hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle. |
| `volcano_ridge_bush_front` | `props/bushes/volcano_ridge_front.png` | about 1200 × 160-220 | static | **Delivered.** Volcano Ridge strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs. |
| `canyon_nest_bush` | `props/bushes/canyon_nest_bush.png` | 3 × 2 frames, about 500 × 350 each | sway (3, loop): Gentle sway<br>rustle (3): Squash, bounce with leaves, settle | **Delivered.** Canyon Nest hiding bush: solid, dipped in the middle where the head peeks. Top row sways (3 frames); bottom row rustles: squash, leaves fly, settle. |
| `canyon_nest_bush_front` | `props/bushes/canyon_nest_front.png` | about 1200 × 160-220 | static | **Delivered.** Canyon Nest strip of front leaves at the bush's base. It stays at the dinosaur's feet after the bush poofs. |
| `stone_a` | `props/stones/a.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "A". Dim until A is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_b` | `props/stones/b.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "B". Dim until B is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_c` | `props/stones/c.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "C". Dim until C is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_d` | `props/stones/d.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "D". Dim until D is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_e` | `props/stones/e.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "E". Dim until E is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_f` | `props/stones/f.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "F". Dim until F is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_g` | `props/stones/g.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "G". Dim until G is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_h` | `props/stones/h.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "H". Dim until H is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_i` | `props/stones/i.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "I". Dim until I is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_j` | `props/stones/j.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "J". Dim until J is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_k` | `props/stones/k.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "K". Dim until K is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_l` | `props/stones/l.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "L". Dim until L is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_m` | `props/stones/m.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "M". Dim until M is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_n` | `props/stones/n.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "N". Dim until N is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_o` | `props/stones/o.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "O". Dim until O is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_p` | `props/stones/p.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "P". Dim until P is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_q` | `props/stones/q.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "Q". Dim until Q is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_r` | `props/stones/r.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "R". Dim until R is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_s` | `props/stones/s.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "S". Dim until S is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_t` | `props/stones/t.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "T". Dim until T is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_u` | `props/stones/u.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "U". Dim until U is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_v` | `props/stones/v.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "V". Dim until V is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_w` | `props/stones/w.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "W". Dim until W is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_x` | `props/stones/x.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "X". Dim until X is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_y` | `props/stones/y.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "Y". Dim until Y is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |
| `stone_z` | `props/stones/z.png` | 180 × 200, 2 states | static | **Delivered.** Carved trail stone with "Z". Dim until Z is found, then lit with a warm glow. (Or draw one blank stone and print the letter at runtime.) |

## Effects (16)

Sprite-sheet effects. Several are drawn in code for now (bubbles, confetti, stars).

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `fx_letter_bubble` | `fx/letter_bubble.png` | 256 × 256 per frame | play (1) | **Delivered.** Round soap-bubble that the pressed letter floats up in (the letter is drawn as text inside). Tinted per letter. |
| `fx_bubble_pop` | `fx/bubble_pop.png` | 256 × 256 per frame | play (6) | **Delivered.** The letter bubble popping at the top of the sky |
| `fx_key_sparkle` | `fx/key_sparkle.png` | 192 × 192 per frame | play (6) | **Delivered.** Sparkle burst on the on-screen key when any key is pressed |
| `fx_hint_ring` | `fx/hint_ring.png` | 192 × 192 per frame | play (8, loop) | **Delivered.** Pulsing ring around the target key on the on-screen keyboard |
| `fx_hint_hand` | `fx/hint_hand.png` | 128 × 128 per frame | play (6, loop) | **Delivered.** Cartoon pointing hand that bobs over the target key after several other keys |
| `fx_leaf_burst` | `fx/leaf_burst.png` | 512 × 512 per frame | play (8) | **Delivered.** Leaves flying out when the bush poofs |
| `fx_star_burst` | `fx/star_burst.png` | 512 × 512 per frame | play (10) | **Delivered.** Stars and hearts burst on a correct key |
| `fx_egg_trail` | `fx/egg_trail.png` | 128 × 128 per frame | play (6, loop) | **Delivered.** Sparkle trail behind the egg flying to the egg row |
| `fx_stone_glow` | `fx/stone_glow.png` | 256 × 256 per frame | play (6, loop) | **Delivered.** Glow on a lit letter stone |
| `fx_footstep_dust` | `fx/footstep_dust.png` | 128 × 64 per frame | play (6) | **Delivered.** Dust puff under walking feet |
| `fx_ground_thump` | `fx/ground_thump.png` | 512 × 128 per frame | play (6) | **Delivered.** Ring on the ground under huge dinosaurs (with screen shake) |
| `fx_confetti` | `fx/confetti.png` | 1920 × 1080 per frame | play (16) | Full-screen confetti for milestones and the finale. Not used: the delivered strip is 30720 px wide, and the game draws confetti in code |
| `fx_zzz` | `fx/zzz.png` | 96 × 96 per frame | play (6, loop) | **Delivered.** Sleepy Zs (title screen dinosaurs, and an idle dinosaur after 30 s) |
| `fx_splash` | `fx/splash.png` | 192 × 192 per frame | play (8) | **Delivered.** River Delta splash |
| `fx_steam` | `fx/steam.png` | 128 × 256 per frame | play (8, loop) | **Delivered.** Geyser and volcano steam puffs |
| `fx_hearts` | `fx/hearts.png` | 128 × 128 per frame | play (6) | **Delivered.** Little hearts over a dinosaur when it is tapped |

## Interface (15)

All text is drawn at runtime in the letter font; art has no baked-in words.

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `ui_logo` | `ui/logo.png` | about 1380 × 1055, transparent | static | **Delivered.** Game logo "Dino Letters": a baby dinosaur hatching from an egg above the lettering, with leaves and a waterfall. |
| `ui_press_any_key` | `ui/press_any_key.png` | 640 × 160, 2 frames | static | **Delivered.** Pulsing keycap graphic on the title screen. Picture-only (a key being pressed by a finger) so non-readers get it. |
| `ui_keycap` | `ui/keycap.png` | 160 × 160, 5 states | static | **Delivered.** One blank keycap, letters drawn at runtime. States: normal, pressed, target (glowing), hint (bouncing, brighter), found (with a tiny star). Also a version with the F and J home-row bump. |
| `ui_keycap_wide` | `ui/keycap_wide.png` | 960 × 160, 3 states | static | **Delivered.** Space bar keycap with a speaker icon ("hear it again"). States: normal, pressed, glowing. |
| `ui_keyboard_frame` | `ui/keyboard_frame.png` | 2200 × 720, 9-slice | static | **Delivered.** Chunky wooden or stone "keyboard tray" that holds the on-screen keys at the bottom of the screen. |
| `ui_finger_colors` | `ui/finger_colors.png` | 160 × 160, 8 tints | static | **Delivered.** Optional keycap tints by finger (grown-up setting), matching common typing-tutor finger colours. |
| `ui_prompt_card` | `ui/prompt_card.png` | 480 × 360, 9-slice | static | **Delivered.** Speech-bubble card at the top of the screen showing the big target letter, upper and lower case (B b). |
| `ui_speaker` | `ui/speaker.png` | 96 × 96, 2 states | static | **Delivered.** Replay button on the prompt card (normal, playing). |
| `ui_egg_slot` | `ui/egg_slot.png` | 80 × 100, 4 states | crack (4): Egg cracks open to show the icon<br>wobble (4, loop): The next egg to find wobbles | **Delivered.** Egg row along the top (26 slots): empty nest, egg, cracking, hatched (dinosaur icon shows through). The progress bar a non-reader can follow. |
| `ui_book_button` | `ui/book_button.png` | 160 × 160, 3 states | static | **Delivered.** Dinodex book button in the top corner (normal, pressed, new-page sparkle). |
| `ui_grownup_button` | `ui/grownup_button.png` | 96 × 96, 2 states + ring | static | **Delivered.** Small gear button for grown-ups; press and hold fills a ring before the settings open. |
| `ui_panel` | `ui/panel.png` | 1200 × 900, 9-slice | static | **Delivered.** Grown-up settings panel background (plain and calm; this one is for adults). |
| `ui_toggle` | `ui/toggle.png` | 128 × 64, 2 states | static | **Delivered.** On/off switch for settings. |
| `ui_rotate_hint` | `ui/rotate_hint.png` | 384 × 384, 4 frames | turn (4, loop): Rotates 90 degrees and back | **Delivered.** A phone turning sideways, for portrait phones. |
| `ui_mode_icons` | `ui/mode_icons.png` | 128 × 128 per cell, 3 cells | static | **Delivered.** Mode icons: Trail (footprints A to Z), Mixed-up (shuffled eggs), Free Play (a dinosaur running in). |

## Dinodex (7)

The collection book.

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `dex_journal` | `dinodex/journal.png` | 1600 × 900 | static | Holo Field Journal frame: dark leather and brass case with two windows, left for a parchment page, right for a glass holo screen. Leave both windows empty (transparent). |
| `dex_page` | `dinodex/page.png` | 760 × 760, tiles | static | Parchment page texture with a faint hex grid, for the left page. |
| `dex_holo_base` | `dinodex/holo_base.png` | 512 × 160 per frame | glow (6, loop): Glow pulses | Round brass projector the dinosaur hologram stands on, with a cyan glow. |
| `dex_buttons` | `dinodex/buttons.png` | 128 × 128 per cell, 4 cells × 2 states | static | Brass buttons: previous, next, close, hear-it; up and pressed. |
| `dex_stamp` | `dinodex/stamp.png` | 256 × 256 | stamp (6): Thump | FOUND stamp that thumps onto the page of a found dinosaur. |
| `dex_complete_banner` | `dinodex/complete_banner.png` | 1200 × 300 | static | Ribbon banner for the finished book (text drawn at runtime). |
| `dex_silhouette` | `dinodex/silhouette.png` | n/a | static | No art needed: still-hiding dinosaurs show as a dark hologram made in code. |

## Space map (15)

Opened with Shift+M or the map button. A storybook star map of the Dino World planet: the five zones as pins, Astro's place on the trail and the Crescent in orbit, over three star layers that drift at different speeds (parallax).

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `map_space_bg` | `spacemap/space_bg.png` | 1920 × 1080 | static | Deep, friendly night sky: navy to soft purple, no scary black. Static, does not scroll. |
| `map_stars_far` | `spacemap/stars_far.png` | 2560 × 1080, tiles horizontally | static | Far star layer (drifts at 0.1×): many tiny, dim stars. |
| `map_nebula` | `spacemap/nebula.png` | 2560 × 1080, tiles horizontally | static | Middle layer (drifts at 0.25×): soft pastel nebula clouds, a few with dinosaur-shaped edges if you can sneak them in. |
| `map_stars_near` | `spacemap/stars_near.png` | 2560 × 1080, tiles horizontally | twinkle (4, loop): A handful of stars twinkle; the rest stay still | Near star layer (drifts at 0.5×): fewer, bigger, round twinkly stars. |
| `map_dino_planet` | `spacemap/dino_planet.png` | 768 × 768 per frame | spin (16, loop): Turns slowly in place<br>zoom_in (6): Grows to fill the screen when the map opens | The Dino World planet, big and centred. Green continents, a blue river, the smiling volcano and the red canyon all visible, a friendly long-neck silhouette on the horizon. 16 frames to match the Atlas planet spin. |
| `map_zone_pins` | `spacemap/zone_pins.png` | 160 × 192 per cell, 5 zones × 3 states | bounce (4, loop): The current zone pin bounces | One pin per zone (Meadow, Fern Forest, River Delta, Volcano Ridge, Canyon Nest), each with its zone icon. States: not reached (grey), current (glowing, bounces), finished (gold with a star). Zone names are drawn as text. |
| `map_route` | `spacemap/route.png` | 64 × 64 per cell, 3 cells | static | Dotted footprint trail between the pins: dim dot, lit dot, footprint. Laid along a path in code. |
| `map_astro_marker` | `spacemap/astro_marker.png` | 128 × 160 per frame | hop (4, loop): Little hop on the spot<br>walk (6): Hops along the route to the next pin | "You are here": Astro's head in a round badge on a pin. |
| `map_crescent` | `spacemap/crescent.png` | 256 × 160 per frame | hover (4, loop): Bobs gently with a soft engine glow<br>wave (4): Blinks its lights when tapped | The Crescent parked in orbit, cute and chunky, in the Atlas ship colours. Tapping it will later fly back to the Atlas star map. |
| `map_moon` | `spacemap/moon.png` | 256 × 256 | static | Small sleepy moon orbiting the planet (with fx_zzz on it now and then). Pure delight, no function. |
| `map_comet` | `spacemap/comet.png` | 256 × 96 per frame | fly (6): Streaks across with a sparkly tail | Ambient shooting star across the map every so often. |
| `map_frame` | `spacemap/frame.png` | 1920 × 1080, 9-slice | static | Round brass telescope or porthole frame around the map, so it reads as "looking out" rather than a new screen. |
| `map_open_close` | `spacemap/open_close.png` | 1920 × 1080 per frame | open (8): Iris opens from the centre with a sparkle<br>close (6): Iris closes back to the trail | Transition in and out of the map. |
| `ui_map_button` | `ui/map_button.png` | 160 × 160, 3 states | static | Map button beside the Dinodex book (normal, pressed, glowing): a little planet with a ring. For touch screens and anyone without Shift+M. |
| `ui_map_close` | `ui/map_close.png` | 128 × 128, 2 states | static | Back-to-the-trail button on the map: a footprint arrow, no words. Esc and Shift+M also close. |

## Type (1)

| Id | File | Size | Animations | Notes |
| --- | --- | --- | --- | --- |
| `font_letters` | `fonts/letters.woff2` | n/a | static | Licensed school-style font for the big letters: single-storey "a" and "g", clear "I" vs "l". Andika or a similar early-reader face. Until then the site font Hind is used. |

