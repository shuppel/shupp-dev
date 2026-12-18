// Dino Letters in Latin American Spanish: every word the game says or shows.
//
// Dinosaur names take their usual Spanish form only when it keeps the first
// letter, so "Anquilosaurio" stays on A, but Stegosaurus keeps its scientific
// name (the Spanish "Estegosaurio" would move it to E). Ñ has no dinosaur, so
// its friend is the ñandú, a bird, and birds are living dinosaurs.

/** The Spanish alphabet: A to Z with Ñ after N. Ch and Ll are two letters each since 2010. */
export const ES_LETTERS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

/** Letter names as a Latin American teacher says them. */
export const ES_LETTER_NAMES: Record<string, string> = {
  A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'ge', H: 'hache', I: 'i',
  J: 'jota', K: 'ka', L: 'ele', M: 'eme', N: 'ene', Ñ: 'eñe', O: 'o', P: 'pe', Q: 'cu',
  R: 'erre', S: 'ese', T: 'te', U: 'u', V: 've', W: 'doble ve', X: 'equis', Y: 'ye', Z: 'zeta',
};

export interface SpanishDino {
  name: string;
  /** Spelled for Spanish text-to-speech, which reads Latin names its own way. */
  speak: string;
  /** Syllables for grown-ups on the Dinodex card. */
  sayIt: string;
  fact: string;
}

export const ES_DINOS: Record<string, SpanishDino> = {
  ankylosaurus: { name: 'Anquilosaurio', speak: 'Anquilosaurio', sayIt: 'an-qui-lo-SAU-rio', fact: '¡Tengo un mazo grande en la cola!' },
  brachiosaurus: { name: 'Braquiosaurio', speak: 'Braquiosaurio', sayIt: 'bra-quio-SAU-rio', fact: '¡Soy más alto que una casa!' },
  ceratosaurus: { name: 'Ceratosaurio', speak: 'Ceratosaurio', sayIt: 'ce-ra-to-SAU-rio', fact: '¡Tengo un cuerno en la nariz!' },
  diplodocus: { name: 'Diplodocus', speak: 'Diplódocus', sayIt: 'di-PLÓ-do-cus', fact: '¡Mi cola es súper, súper larga!' },
  edmontosaurus: { name: 'Edmontosaurio', speak: 'Edmontosaurio', sayIt: 'ed-mon-to-SAU-rio', fact: '¡Tengo un pico como de pato!' },
  fukuiraptor: { name: 'Fukuirraptor', speak: 'Fukuirráptor', sayIt: 'fu-kui-RRAP-tor', fact: '¡Puedo correr muy rápido!' },
  gallimimus: { name: 'Gallimimus', speak: 'Galimímus', sayIt: 'ga-li-MI-mus', fact: '¡Corro como un avestruz!' },
  hadrosaurus: { name: 'Hadrosaurio', speak: 'Hadrosaurio', sayIt: 'a-dro-SAU-rio', fact: '¡Como muchas, muchas hojas!' },
  iguanodon: { name: 'Iguanodonte', speak: 'Iguanodonte', sayIt: 'i-gua-no-DON-te', fact: '¡Tengo pulgares puntiagudos!' },
  juravenator: { name: 'Juravenator', speak: 'Juravenátor', sayIt: 'ju-ra-ve-NA-tor', fact: '¡Soy pequeño y rápido!' },
  kentrosaurus: { name: 'Kentrosaurio', speak: 'Kentrosaurio', sayIt: 'ken-tro-SAU-rio', fact: '¡Tengo picos en la espalda!' },
  lambeosaurus: { name: 'Lambeosaurio', speak: 'Lambeosaurio', sayIt: 'lam-be-o-SAU-rio', fact: '¡Tengo una cresta redonda en la cabeza!' },
  maiasaura: { name: 'Maiasaura', speak: 'Maiasaura', sayIt: 'mai-a-SAU-ra', fact: '¡Cuido muy bien a mis bebés!' },
  nodosaurus: { name: 'Nodosaurio', speak: 'Nodosaurio', sayIt: 'no-do-SAU-rio', fact: '¡Tengo una armadura llena de bolitas!' },
  nandu: { name: 'Ñandú', speak: 'Ñandú', sayIt: 'ñan-DÚ', fact: '¡Soy un ave, y las aves vienen de los dinosaurios!' },
  oviraptor: { name: 'Oviraptor', speak: 'Ovirráptor', sayIt: 'o-vi-RRAP-tor', fact: '¡Me siento en mis huevos para darles calor!' },
  parasaurolophus: { name: 'Parasaurolofus', speak: 'Parasaurólofus', sayIt: 'pa-ra-sau-RÓ-lo-fus', fact: '¡Mi cresta hace tuu, tuu!' },
  qianzhousaurus: { name: 'Qianzhousaurus', speak: 'Chianyosaurus', sayIt: 'chian-yo-SAU-rus', fact: '¡Tengo una nariz larga, larga!' },
  rajasaurus: { name: 'Rajasaurio', speak: 'Rayasaurio', sayIt: 'ra-ya-SAU-rio', fact: '¡Tengo un chichón en la cabeza!' },
  stegosaurus: { name: 'Stegosaurus', speak: 'Estegosaurus', sayIt: 'es-te-go-SAU-rus', fact: '¡Tengo placas grandes en la espalda!' },
  tyrannosaurus: { name: 'Tiranosaurio', speak: 'Tiranosaurio', sayIt: 'ti-ra-no-SAU-rio', fact: '¡Tengo un rugido enorme!' },
  utahraptor: { name: 'Utahraptor', speak: 'Utarráptor', sayIt: 'u-ta-RRAP-tor', fact: '¡Tengo garras grandes y curvas!' },
  velociraptor: { name: 'Velociraptor', speak: 'Velocirráptor', sayIt: 've-lo-ci-RRAP-tor', fact: '¡Estoy cubierto de plumas!' },
  wuerhosaurus: { name: 'Wuerhosaurio', speak: 'Uerjosaurio', sayIt: 'uer-jo-SAU-rio', fact: '¡Tengo placas planas en la espalda!' },
  xenoceratops: { name: 'Xenoceratops', speak: 'Senocératops', sayIt: 'se-no-CE-ra-tops', fact: '¡Tengo muchos, muchos cuernos!' },
  yutyrannus: { name: 'Yutyrannus', speak: 'Yutiránus', sayIt: 'yu-ti-RRA-nus', fact: '¡Soy esponjoso, como un pollito gigante!' },
  zuniceratops: { name: 'Zuniceratops', speak: 'Zunicératops', sayIt: 'zu-ni-CE-ra-tops', fact: '¡Tengo dos cuernos grandes!' },
};

/** Zone names for the banner, and as the narrator arrives ("¡Llegamos al Bosque…!"). */
export const ES_ZONES: Record<string, { name: string; arrive: string }> = {
  meadow: { name: 'Pradera Soleada', arrive: '¡Llegamos a la Pradera Soleada!' },
  fern_forest: { name: 'Bosque de Helechos', arrive: '¡Llegamos al Bosque de Helechos!' },
  river_delta: { name: 'Delta del Río', arrive: '¡Llegamos al Delta del Río!' },
  volcano_ridge: { name: 'Cresta del Volcán', arrive: '¡Llegamos a la Cresta del Volcán!' },
  canyon_nest: { name: 'Nido del Cañón', arrive: '¡Llegamos al Nido del Cañón!' },
};

/** Words drawn on screen. */
export const ES_UI = {
  stillHiding: '¡Todavía escondido!',
  findOnTrail: (letter: string) => `Busca la ${letter} en el camino.`,
  found: 'ENCONTRADO',
};

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** Per-letter narrator lines, by kind. */
export const esLetterLine = {
  press: (l: string) => `¡Presiona la ${ES_LETTER_NAMES[l]}!`,
  find: (l: string) => `¿Puedes encontrar la ${ES_LETTER_NAMES[l]}? ¡Busca la tecla que brilla!`,
  here: (l: string) => `¡La ${ES_LETTER_NAMES[l]} está aquí! ¡La tecla que salta!`,
  isFor: (l: string, dinoSpeak: string) => `¡${cap(ES_LETTER_NAMES[l])} de ${dinoSpeak}!`,
};

/** Narrator and dinosaur lines that are the same for every letter, by cue id. */
export const ES_LINES: Record<string, string> = {
  vo_title: '¡Dino Letras! ¡Presiona cualquier tecla para jugar!',
  vo_intro: '¡Hola! Soy Astro. ¡Vamos a encontrar a todos los dinosaurios! Cada uno está escondido. ¡Presiona su letra para saludarlo!',
  vo_welcome_back: '¡Qué bueno verte otra vez! ¡Vamos a encontrar más dinosaurios!',
  vo_hiding_small: '¡Ji, ji, ji!',
  vo_hiding_medium: '¡Ji, ji, no me ves!',
  vo_hiding_large: '¡Jo, jo, me estoy escondiendo!',
  vo_hiding_huge: '¡Ju, ju, encuéntrame!',
  vo_praise_1: '¡Muy bien!',
  vo_praise_2: '¡Lo encontraste!',
  vo_praise_3: '¡Hurra!',
  vo_praise_4: '¡Guau, excelente!',
  vo_praise_5: '¡Yupi!',
  vo_praise_6: '¡Súper!',
  vo_go_1: '¡Vamos!',
  vo_go_2: '¡Allá vamos!',
  vo_go_3: '¿Quién sigue?',
  vo_go_4: '¡Busquemos otro!',
  vo_milestone_5: '¡Cinco dinosaurios! ¡Increíble!',
  vo_milestone_10: '¡Diez dinosaurios! ¡Qué buena exploración!',
  vo_milestone_15: '¡Quince dinosaurios! ¡Guau!',
  vo_milestone_20: '¡Veinte dinosaurios! ¡Ya casi!',
  vo_all_found: '¡Encontraste a todos los dinosaurios! ¡Ya conoces todo tu teclado! ¡Hurra!',
  vo_free_play: '¡Presiona cualquier letra para llamar a un dinosaurio!',
  vo_space: '¡Esa es la barra espaciadora grande! Me ayuda a decirlo otra vez.',
  vo_other_key: '¡Boing! ¡Prueba una tecla con letra!',
  vo_dinodex_open: '¡Aquí están tus amigos dinosaurios!',
  vo_dinodex_empty: 'Tu libro está vacío. ¡Vamos a encontrar dinosaurios!',
  vo_dinodex_locked: '¡Todavía está escondido! Vamos a buscarlo en el camino.',
};
