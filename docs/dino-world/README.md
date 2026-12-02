# Dino Letters (Dino World grey box)

A keyboard game for children aged three and up, at **`/dino-world`**. Astro
the explorer walks an alphabet trail through five zones. At each stop a
dinosaur hides behind a bush, and its key glows on a big on-screen keyboard
laid out like a real one. Pressing that key makes the dinosaur jump out, say
"B is for Brachiosaurus!" and a fun fact, and drop an egg into the egg row.

It is step 1 ("grey box") of the build order in
[atlas/roadmap/dino-world.md](../../atlas/roadmap/dino-world.md): a quick way
to prove the loop is fun with a real child before the Bevy world is built.

## Design rules for a three-year-old

- **Nothing can be failed.** No timer, no lives, no score, no "wrong" sound.
- **Every key does something happy.** Each letter plays its own note (a
  pentatonic scale, so mashing sounds like music), floats a letter bubble up
  from its key and says its name. The hidden dinosaur giggles. The space bar
  repeats the prompt; any other key goes "boing".
- **Help ramps up gently.** The target key always glows. After three other
  keys it bounces, after six a pointing hand appears, and the narrator says
  "B is right here! The bouncing key!" Idle nudges come at 8 s, then less
  often, up to every 30 s.
- **No reading needed.** Every prompt is spoken; the egg row shows progress
  as pictures; the big letter card shows upper and lower case together.
- **Little-hand proofing.** Held keys don't repeat, right-click and long
  press menus are off, browser shortcuts with Ctrl/Cmd still work for adults,
  and an optional full-screen keyboard lock (Chrome, Edge) keeps Esc and
  friends from closing the game.

## Modes and grown-up settings

Press and hold the gear (top right) for 1.5 seconds:

- **Trail** (A to Z in order), **Mixed up** (random order), **Free play**
  (every letter calls its dinosaur, no goal).
- On-screen keyboard as **QWERTY** (default, since the point is the real
  keyboard) or **ABC** order; lower-case keycaps; finger colours.
- **Only these letters**, for example the letters in a child's name.
- Voice, music and sound effects on or off; start the trail over.

Progress saves in `localStorage` (`dinoLetters:*`). The Dinodex (book button,
top left) keeps every dinosaur ever found.

## How it differs from the feature card

| Card | Grey box | Why |
| --- | --- | --- |
| Player walks freely with arrow keys | Astro walks the trail automatically | A three-year-old can't steer and find letters at once |
| Dinosaur asks "what letter does my name start with?" | Narrator says "Press B!" and the key glows | Teaches key location first; letter-sound matching is the later "Sound it out" mode |
| ABC touch keyboard by default | QWERTY by default, ABC as a setting | The goal is the real keyboard |
| Wrong letter: wobble and hint | Other letters are celebrated too (note, bubble, name) | Every press is a small win |

## Code

| File | Owns |
| --- | --- |
| `src/pages/dino-world.astro` | Markup and styles (standalone page, no site layout) |
| `src/lib/dino-world/game.ts` | The game loop, input, Dinodex, settings |
| `src/lib/dino-world/dinos.ts` | The 26 dinosaurs and five zones (shared with the roadmap card) |
| `src/lib/dino-world/sounds.ts` | Every sound cue: the source of SOUND-LIST.md |
| `src/lib/dino-world/sprites.ts` | Every sprite: the source of SPRITE-LIST.md |
| `src/lib/dino-world/audio.ts` | Plays cues: recordings when delivered, synth and speech placeholders until then |
| `src/lib/dino-world/art.ts` | SVG placeholder art for every dinosaur, Astro, scenery and props |

## Swapping in real assets

Sound: drop `public/dino-world/audio/<file>` and add the cue id to `RECORDED`
in `sounds.ts`. Sprites: drop `public/dino-world/sprites/<file>` and add
`id: file` to `DELIVERED` in `sprites.ts`. Both can arrive one file at a time.
After editing either list, run `npm run dino:lists` to regenerate the briefs.
