// Dino World: the 26 dinosaurs, one per letter, and the five zones of the
// alphabet trail. The names, zones and size classes follow the feature card in
// atlas/roadmap/dino-world.md, so the Bevy world can read the same data later.

export type ZoneId = 'meadow' | 'fern_forest' | 'river_delta' | 'volcano_ridge' | 'canyon_nest';
export type SizeClass = 'small' | 'medium' | 'large' | 'huge';
export type BodyType = 'sauropod' | 'theropod' | 'raptor' | 'ceratopsian' | 'armored' | 'plated' | 'hadrosaur';
export type Diet = 'plants' | 'meat' | 'both';

export interface Dino {
  letter: string; // upper case, A to Z
  id: string; // lower-case name, used in asset paths
  name: string;
  /** Spelled for text-to-speech, which mangles some of these names. */
  speak: string;
  /** Shown on the Dinodex card for grown-ups. */
  sayIt: string;
  zone: ZoneId;
  size: SizeClass;
  body: BodyType;
  diet: Diet;
  /** One short sentence a three-year-old can follow, said by the dinosaur. */
  fact: string;
  /** Placeholder art colours: body, belly and accent (plates, frill, crest). */
  color: string;
  belly: string;
  accent: string;
  /** Extra placeholder-art details. */
  feature?: 'club' | 'tube' | 'fan' | 'feathers' | 'horn' | 'bump' | 'snout' | 'thumbs';
}

export interface Zone {
  id: ZoneId;
  name: string;
  letters: string;
  /** Placeholder palette until the painted plates land. */
  skyTop: string;
  skyBottom: string;
  far: string;
  near: string;
  ground: string;
  groundEdge: string;
}

export const ZONES: Zone[] = [
  { id: 'meadow', name: 'Sunny Meadow', letters: 'ABCDE', skyTop: '#7cc8f2', skyBottom: '#d8f1ff', far: '#9ed3a0', near: '#6fbf73', ground: '#8fd16a', groundEdge: '#6bb34a' },
  { id: 'fern_forest', name: 'Fern Forest', letters: 'FGHIJ', skyTop: '#6fbfa8', skyBottom: '#d6f5e3', far: '#5aa77e', near: '#3f8f5f', ground: '#6dbb5a', groundEdge: '#4f9a40' },
  { id: 'river_delta', name: 'River Delta', letters: 'KLMNO', skyTop: '#73b9f0', skyBottom: '#e3f6ff', far: '#93cdb8', near: '#62ad8c', ground: '#e9d79a', groundEdge: '#cdb876' },
  { id: 'volcano_ridge', name: 'Volcano Ridge', letters: 'PQRST', skyTop: '#f2a96e', skyBottom: '#ffe6c4', far: '#b58f86', near: '#8e6f68', ground: '#c9a27a', groundEdge: '#a8825c' },
  { id: 'canyon_nest', name: 'Canyon Nest', letters: 'UVWXYZ', skyTop: '#ee8a8a', skyBottom: '#ffd9b3', far: '#d98c64', near: '#bf6f4b', ground: '#e6a46c', groundEdge: '#c9844d' },
];

export const DINOS: Dino[] = [
  { letter: 'A', id: 'ankylosaurus', name: 'Ankylosaurus', speak: 'Ankylosaurus', sayIt: 'an-KY-loh-SOR-us', zone: 'meadow', size: 'medium', body: 'armored', diet: 'plants', fact: 'I have a big club on my tail!', color: '#c9a35c', belly: '#ecd9a8', accent: '#8a6a34', feature: 'club' },
  { letter: 'B', id: 'brachiosaurus', name: 'Brachiosaurus', speak: 'Brack-ee-oh-saurus', sayIt: 'BRAK-ee-oh-SOR-us', zone: 'meadow', size: 'huge', body: 'sauropod', diet: 'plants', fact: 'I am taller than a house!', color: '#6aa9d8', belly: '#c4e3f5', accent: '#3d7fb0' },
  { letter: 'C', id: 'ceratosaurus', name: 'Ceratosaurus', speak: 'Seh-rat-oh-saurus', sayIt: 'seh-RAT-oh-SOR-us', zone: 'meadow', size: 'medium', body: 'theropod', diet: 'meat', fact: 'I have a horn on my nose!', color: '#e07b5a', belly: '#f6c9a8', accent: '#a84a30', feature: 'horn' },
  { letter: 'D', id: 'diplodocus', name: 'Diplodocus', speak: 'Dip-lod-oh-cus', sayIt: 'dih-PLOD-oh-kus', zone: 'meadow', size: 'huge', body: 'sauropod', diet: 'plants', fact: 'My tail is super, super long!', color: '#9b8fd6', belly: '#d9d3f5', accent: '#6b5fb0' },
  { letter: 'E', id: 'edmontosaurus', name: 'Edmontosaurus', speak: 'Ed-mon-toe-saurus', sayIt: 'ed-MON-toh-SOR-us', zone: 'meadow', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'I have a beak like a duck!', color: '#7fbf7a', belly: '#d2edc6', accent: '#4f8f4a' },
  { letter: 'F', id: 'fukuiraptor', name: 'Fukuiraptor', speak: 'Foo-koo-ee-raptor', sayIt: 'FOO-koo-ee-RAP-tor', zone: 'fern_forest', size: 'small', body: 'raptor', diet: 'meat', fact: 'I can run really fast!', color: '#f0a04b', belly: '#fbdcae', accent: '#c06a1c' },
  { letter: 'G', id: 'gallimimus', name: 'Gallimimus', speak: 'Gal-ee-my-mus', sayIt: 'GAL-ih-MY-mus', zone: 'fern_forest', size: 'medium', body: 'raptor', diet: 'both', fact: 'I run like an ostrich!', color: '#e8c55a', belly: '#f8ebbd', accent: '#b8932a' },
  { letter: 'H', id: 'hadrosaurus', name: 'Hadrosaurus', speak: 'Had-roh-saurus', sayIt: 'HAD-roh-SOR-us', zone: 'fern_forest', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'I munch lots and lots of leaves!', color: '#5fb3a3', belly: '#c3e8df', accent: '#3a8577' },
  { letter: 'I', id: 'iguanodon', name: 'Iguanodon', speak: 'Ig-wan-oh-don', sayIt: 'ig-WAN-oh-don', zone: 'fern_forest', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'I have spiky thumbs!', color: '#8cb85c', belly: '#d8ebbd', accent: '#5f8a34', feature: 'thumbs' },
  { letter: 'J', id: 'juravenator', name: 'Juravenator', speak: 'Joo-rah-ven-ay-tor', sayIt: 'JOO-rah-veh-NAY-tor', zone: 'fern_forest', size: 'small', body: 'raptor', diet: 'meat', fact: 'I am small and quick!', color: '#d97fb0', belly: '#f5cfe3', accent: '#a84d80' },
  { letter: 'K', id: 'kentrosaurus', name: 'Kentrosaurus', speak: 'Ken-troh-saurus', sayIt: 'KEN-troh-SOR-us', zone: 'river_delta', size: 'medium', body: 'plated', diet: 'plants', fact: 'I have spikes on my back!', color: '#b38fd1', belly: '#e3d3f0', accent: '#7d55a3' },
  { letter: 'L', id: 'lambeosaurus', name: 'Lambeosaurus', speak: 'Lam-bee-oh-saurus', sayIt: 'LAM-bee-oh-SOR-us', zone: 'river_delta', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'I have a round crest on my head!', color: '#f08a8a', belly: '#fbd3cf', accent: '#c05656', feature: 'fan' },
  { letter: 'M', id: 'maiasaura', name: 'Maiasaura', speak: 'My-ah-sore-ah', sayIt: 'MY-ah-SOR-ah', zone: 'river_delta', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'I take good care of my babies!', color: '#e6a86e', belly: '#f7dcbc', accent: '#b5763c' },
  { letter: 'N', id: 'nodosaurus', name: 'Nodosaurus', speak: 'No-doh-saurus', sayIt: 'NOH-doh-SOR-us', zone: 'river_delta', size: 'medium', body: 'armored', diet: 'plants', fact: 'I wear bumpy armor!', color: '#8fa36b', belly: '#d6dfbd', accent: '#5f7240' },
  { letter: 'O', id: 'oviraptor', name: 'Oviraptor', speak: 'Oh-vih-raptor', sayIt: 'OH-vih-RAP-tor', zone: 'river_delta', size: 'small', body: 'raptor', diet: 'both', fact: 'I sit on my eggs to keep them warm!', color: '#6fc2d9', belly: '#c9ecf5', accent: '#3f93ab', feature: 'feathers' },
  { letter: 'P', id: 'parasaurolophus', name: 'Parasaurolophus', speak: 'Para-saw-roll-oh-fus', sayIt: 'PAR-ah-sor-OL-oh-fus', zone: 'volcano_ridge', size: 'large', body: 'hadrosaur', diet: 'plants', fact: 'My crest goes toot, toot!', color: '#e6c34f', belly: '#f7e9b5', accent: '#d0702c', feature: 'tube' },
  { letter: 'Q', id: 'qianzhousaurus', name: 'Qianzhousaurus', speak: 'Chee-en-joe-saurus', sayIt: 'chee-EN-joh-SOR-us', zone: 'volcano_ridge', size: 'large', body: 'theropod', diet: 'meat', fact: 'I have a long, long nose!', color: '#cf7d5b', belly: '#f0cbb5', accent: '#96492b', feature: 'snout' },
  { letter: 'R', id: 'rajasaurus', name: 'Rajasaurus', speak: 'Rah-jah-saurus', sayIt: 'RAH-jah-SOR-us', zone: 'volcano_ridge', size: 'large', body: 'theropod', diet: 'meat', fact: 'I have a bump on my head!', color: '#d9675f', belly: '#f4c4bd', accent: '#9e3a34', feature: 'bump' },
  { letter: 'S', id: 'stegosaurus', name: 'Stegosaurus', speak: 'Steg-oh-saurus', sayIt: 'STEG-oh-SOR-us', zone: 'volcano_ridge', size: 'large', body: 'plated', diet: 'plants', fact: 'I have big plates on my back!', color: '#7fae6a', belly: '#d3e6c4', accent: '#e07a4f' },
  { letter: 'T', id: 'tyrannosaurus', name: 'Tyrannosaurus', speak: 'Tie-ran-oh-saurus', sayIt: 'tie-RAN-oh-SOR-us', zone: 'volcano_ridge', size: 'huge', body: 'theropod', diet: 'meat', fact: 'I have a great big ROAR!', color: '#5f9f6f', belly: '#c8e5c4', accent: '#3a6f48' },
  { letter: 'U', id: 'utahraptor', name: 'Utahraptor', speak: 'You-tah-raptor', sayIt: 'YOO-tah-RAP-tor', zone: 'canyon_nest', size: 'medium', body: 'raptor', diet: 'meat', fact: 'I have big curvy claws!', color: '#a37fd9', belly: '#ddd0f5', accent: '#6f4fb0', feature: 'feathers' },
  { letter: 'V', id: 'velociraptor', name: 'Velociraptor', speak: 'Veh-loss-ih-raptor', sayIt: 'veh-LOSS-ih-RAP-tor', zone: 'canyon_nest', size: 'small', body: 'raptor', diet: 'meat', fact: 'I am covered in feathers!', color: '#5f8fd9', belly: '#c8d9f5', accent: '#e8a23c', feature: 'feathers' },
  { letter: 'W', id: 'wuerhosaurus', name: 'Wuerhosaurus', speak: 'Wer-hoe-saurus', sayIt: 'WER-hoh-SOR-us', zone: 'canyon_nest', size: 'large', body: 'plated', diet: 'plants', fact: 'I have flat plates on my back!', color: '#d98f6a', belly: '#f4d3bf', accent: '#8f5fb0' },
  { letter: 'X', id: 'xenoceratops', name: 'Xenoceratops', speak: 'Zee-no-sair-ah-tops', sayIt: 'ZEE-noh-SER-ah-tops', zone: 'canyon_nest', size: 'large', body: 'ceratopsian', diet: 'plants', fact: 'I have lots and lots of horns!', color: '#6fb8b0', belly: '#c9e8e4', accent: '#e6a14f' },
  { letter: 'Y', id: 'yutyrannus', name: 'Yutyrannus', speak: 'You-tie-ran-us', sayIt: 'YOO-tie-RAN-us', zone: 'canyon_nest', size: 'large', body: 'theropod', diet: 'meat', fact: 'I am fluffy, like a big chick!', color: '#e9b85c', belly: '#f8e6bd', accent: '#c48a2c', feature: 'feathers' },
  { letter: 'Z', id: 'zuniceratops', name: 'Zuniceratops', speak: 'Zoo-nee-sair-ah-tops', sayIt: 'ZOO-nee-SER-ah-tops', zone: 'canyon_nest', size: 'medium', body: 'ceratopsian', diet: 'plants', fact: 'I have two big horns!', color: '#e07f9f', belly: '#f6cfdc', accent: '#a84d6c' },
];

/**
 * Ñ's friend in Spanish mode. No dinosaur's name starts with Ñ, so the ñandú
 * (a rhea) stands in: birds are living dinosaurs. It shares the River Delta
 * with N and O, and uses placeholder art until its sprites are drawn.
 */
export const NANDU: Dino = { letter: 'Ñ', id: 'nandu', name: 'Rhea', speak: 'Ree-ah', sayIt: 'REE-ah', zone: 'river_delta', size: 'medium', body: 'raptor', diet: 'both', fact: 'I am a bird, and birds come from dinosaurs!', color: '#a99a86', belly: '#e6ddd0', accent: '#6f6252', feature: 'feathers' };

export const LETTERS = DINOS.map((d) => d.letter);

export function dinoFor(letter: string): Dino {
  const d = [...DINOS, NANDU].find((x) => x.letter === letter.toUpperCase());
  if (!d) throw new Error(`No dinosaur for ${letter}`);
  return d;
}

export function zoneFor(id: ZoneId): Zone {
  return ZONES.find((z) => z.id === id) ?? ZONES[0];
}

/** How each letter sounds, spelled so speech synthesis says the sound, not the name. */
export const PHONICS: Record<string, string> = {
  A: 'ah', B: 'buh', C: 'kuh', D: 'duh', E: 'eh', F: 'fff', G: 'guh', H: 'huh', I: 'ih',
  J: 'juh', K: 'kuh', L: 'lll', M: 'mmm', N: 'nnn', O: 'aw', P: 'puh', Q: 'kwuh', R: 'rrr',
  S: 'sss', T: 'tuh', U: 'uh', V: 'vvv', W: 'wuh', X: 'ks', Y: 'yuh', Z: 'zzz',
};

/** Letter names spelled for speech synthesis (a lone "A" is often read as the article). */
export const LETTER_NAMES: Record<string, string> = {
  A: 'Ay', B: 'Bee', C: 'See', D: 'Dee', E: 'Ee', F: 'Eff', G: 'Jee', H: 'Aitch', I: 'Eye',
  J: 'Jay', K: 'Kay', L: 'Ell', M: 'Em', N: 'En', O: 'Oh', P: 'Pee', Q: 'Cue', R: 'Ar',
  S: 'Ess', T: 'Tee', U: 'You', V: 'Vee', W: 'Double you', X: 'Ex', Y: 'Why', Z: 'Zee',
};
