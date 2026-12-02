// Dino World placeholder art, drawn as SVG strings.
//
// Every function here stands in for a sprite in sprites.ts. When the painted
// art arrives, add its file to DELIVERED in sprites.ts and the game shows the
// image instead (see `spriteOr` below). The shapes are deliberately soft:
// big eyes, round bodies, smiles, no teeth.

import type { Dino, Zone } from './dinos';
import { DELIVERED, SPRITE_BASE } from './sprites';

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  const r = c((n >> 16) & 255), g = c((n >> 8) & 255), b = c(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

const eye = (x: number, y: number, r: number) =>
  `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#2b2b3a" stroke-width="1.5"/>` +
  `<circle class="pupil" cx="${x - r * 0.3}" cy="${y + r * 0.1}" r="${r * 0.55}" fill="#2b2b3a"/>` +
  `<circle cx="${x - r * 0.45}" cy="${y - r * 0.2}" r="${r * 0.2}" fill="#fff"/></g>`;
const blush = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#ff8fa3" opacity=".55"/>`;
const smile = (x: number, y: number, w = 10) =>
  `<path class="mouth" d="M${x - w / 2},${y} Q${x},${y + w * 0.6} ${x + w / 2},${y}" stroke="#2b2b3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const leg = (x: number, y: number, w: number, h: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2.2}" fill="${fill}"/><ellipse cx="${x + w / 2 - 2}" cy="${y + h - 2}" rx="${w / 2 + 3}" ry="4" fill="${fill}"/>`;
const spots = (pts: [number, number, number][], fill: string) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity=".55"/>`).join('');

/** A friendly placeholder dinosaur, facing left, in a 200 × 160 box (feet at y≈152). */
export function dinoSVG(d: Dino): string {
  const c = d.color, b = d.belly, a = d.accent, dk = shade(c, -0.12);
  let s = '';
  switch (d.body) {
    case 'sauropod':
      s += `<path d="M160,92 Q196,98 199,132 Q186,112 156,114 Z" fill="${c}"/>`;
      s += leg(140, 104, 17, 48, dk) + leg(98, 104, 17, 48, dk);
      s += `<ellipse cx="125" cy="94" rx="50" ry="33" fill="${c}"/>`;
      s += `<ellipse cx="120" cy="110" rx="34" ry="15" fill="${b}"/>`;
      s += leg(112, 108, 17, 44, c) + leg(152, 108, 17, 44, c);
      s += `<path d="M108,84 Q74,72 50,30" stroke="${c}" stroke-width="24" fill="none" stroke-linecap="round"/>`;
      s += `<ellipse cx="40" cy="26" rx="24" ry="16" fill="${c}"/>`;
      s += spots([[135, 80, 6], [150, 92, 4], [118, 74, 4], [85, 70, 3]], a);
      s += eye(38, 20, 7) + blush(48, 32) + smile(26, 32, 9);
      break;
    case 'theropod': {
      const snout = d.feature === 'snout';
      s += `<path d="M138,78 Q182,66 199,52 Q192,84 142,100 Z" fill="${c}"/>`;
      s += leg(122, 100, 18, 52, dk);
      s += `<ellipse cx="114" cy="86" rx="42" ry="31" fill="${c}" transform="rotate(-15 114 86)"/>`;
      s += `<ellipse cx="100" cy="98" rx="25" ry="18" fill="${b}"/>`;
      s += `<ellipse cx="118" cy="108" rx="17" ry="21" fill="${c}"/>` + leg(104, 112, 19, 40, c);
      s += `<path d="M84,96 q-12,3 -13,13" stroke="${dk}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      if (d.feature === 'feathers') s += spots([[100, 58, 8], [118, 60, 7], [134, 66, 6], [86, 52, 7]], a).replace(/opacity=".55"/g, 'opacity=".9"');
      s += `<ellipse cx="60" cy="54" rx="35" ry="25" fill="${c}"/>`;
      if (snout) s += `<ellipse cx="28" cy="60" rx="24" ry="11" fill="${c}"/>`;
      s += `<ellipse cx="${snout ? 34 : 46}" cy="66" rx="${snout ? 30 : 26}" ry="9" fill="${b}"/>`;
      if (d.feature === 'horn') s += `<path d="M30,44 L28,26 L42,42 Z" fill="${a}"/>`;
      if (d.feature === 'bump') s += `<circle cx="58" cy="30" r="9" fill="${a}"/>`;
      s += `<path d="M70,32 q8,-6 16,0" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      s += spots([[124, 80, 5], [138, 88, 4], [110, 72, 4]], a);
      s += eye(58, 45, 9) + blush(72, 60) + smile(36, 62, 12);
      break;
    }
    case 'raptor': {
      const fluffy = d.feature === 'feathers';
      s += `<path d="M132,84 Q178,78 199,66 Q188,94 136,98 Z" fill="${c}"/>`;
      if (fluffy) s += `<path d="M178,72 l20,-8 l-6,14 l10,4 l-20,6 Z" fill="${a}"/>`;
      s += leg(118, 98, 12, 54, dk);
      s += `<ellipse cx="110" cy="88" rx="34" ry="23" fill="${c}" transform="rotate(-15 110 88)"/>`;
      s += `<ellipse cx="100" cy="96" rx="20" ry="13" fill="${b}"/>`;
      s += `<ellipse cx="114" cy="104" rx="12" ry="16" fill="${c}"/>` + leg(104, 108, 13, 44, c);
      s += `<path d="M92,80 L66,56" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`;
      s += `<path d="M86,90 q-12,4 -14,14" stroke="${dk}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      if (fluffy) s += `<path d="M90,86 q-16,6 -20,22 l10,-4 l2,8 Z" fill="${a}"/>`;
      s += `<ellipse cx="54" cy="52" rx="24" ry="17" fill="${c}"/>`;
      s += `<ellipse cx="38" cy="60" rx="17" ry="7" fill="${b}"/>`;
      s += `<ellipse cx="62" cy="34" rx="5" ry="9" fill="${a}" transform="rotate(-20 62 34)"/><ellipse cx="72" cy="38" rx="4" ry="8" fill="${a}" transform="rotate(10 72 38)"/>`;
      s += spots([[118, 82, 4], [104, 76, 3]], a);
      s += eye(53, 46, 8) + blush(64, 58) + smile(34, 58, 9);
      break;
    }
    case 'ceratopsian': {
      const xeno = d.id === 'xenoceratops';
      s += `<path d="M162,96 Q192,104 197,126 Q176,116 156,114 Z" fill="${c}"/>`;
      s += leg(142, 108, 18, 44, dk) + leg(104, 108, 18, 44, dk);
      s += `<ellipse cx="126" cy="98" rx="50" ry="34" fill="${c}"/>`;
      s += `<ellipse cx="124" cy="114" rx="36" ry="13" fill="${b}"/>`;
      s += leg(122, 112, 18, 40, c) + leg(158, 112, 18, 40, c);
      for (let i = 0; i < 9; i++) {
        const ang = Math.PI * (0.55 + i * 0.13);
        const x = 74 + Math.cos(ang) * -36, y = 78 - Math.sin(ang) * 36;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${xeno ? shade(a, -0.15) : a}"/>`;
        if (xeno && i % 2 === 0) s += `<path d="M${x.toFixed(1)},${(y - 6).toFixed(1)} l4,-14 l4,14 Z" fill="${shade(a, -0.25)}"/>`;
      }
      s += `<circle cx="74" cy="80" r="34" fill="${a}"/>`;
      s += `<circle cx="74" cy="80" r="22" fill="${shade(a, 0.12)}"/>`;
      s += `<ellipse cx="54" cy="98" rx="29" ry="25" fill="${c}"/>`;
      s += `<path d="M30,96 Q18,106 30,116 L44,110 Z" fill="${b}"/>`;
      s += `<path d="M44,78 L${xeno ? 38 : 34},${xeno ? 58 : 46} L54,76 Z" fill="${b}" stroke="${shade(b, -0.2)}" stroke-width="1.5"/>`;
      s += `<path d="M60,76 L${xeno ? 62 : 66},${xeno ? 56 : 44} L70,78 Z" fill="${b}" stroke="${shade(b, -0.2)}" stroke-width="1.5"/>`;
      if (xeno) s += `<path d="M30,96 L24,86 L36,92 Z" fill="${b}"/>`;
      s += eye(52, 92, 8) + blush(64, 106) + smile(36, 108, 9);
      break;
    }
    case 'armored': {
      const club = d.feature === 'club';
      s += `<path d="M160,112 Q180,110 188,104" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
      if (club) s += `<ellipse cx="190" cy="102" rx="11" ry="9" fill="${a}"/>`;
      s += leg(140, 122, 18, 30, dk) + leg(76, 122, 18, 30, dk);
      for (let i = 0; i < 7; i++) s += `<path d="M${62 + i * 18},134 l9,10 l9,-10 Z" fill="${a}"/>`;
      s += `<path d="M50,128 Q52,74 112,72 Q172,74 174,128 Z" fill="${c}"/>`;
      for (let r = 0; r < 2; r++) for (let i = 0; i < 6 - r; i++) s += `<circle cx="${72 + i * 18 + r * 9}" cy="${92 + r * 18}" r="6" fill="${a}"/>`;
      s += `<ellipse cx="112" cy="128" rx="58" ry="8" fill="${b}"/>`;
      s += leg(94, 124, 18, 28, c) + leg(150, 124, 18, 28, c);
      s += `<ellipse cx="44" cy="118" rx="22" ry="17" fill="${c}"/>`;
      s += `<ellipse cx="30" cy="124" rx="12" ry="7" fill="${b}"/>`;
      s += eye(42, 112, 7) + blush(52, 124) + smile(28, 124, 8);
      break;
    }
    case 'plated': {
      const spiky = d.id === 'kentrosaurus', flat = d.id === 'wuerhosaurus';
      const xs = [80, 96, 112, 128, 144, 160];
      xs.forEach((x, i) => {
        const h = [18, 28, 34, 32, 26, 18][i];
        if (spiky && i > 2) s += `<path d="M${x - 5},${86 - i} L${x},${86 - i - h} L${x + 5},${86 - i} Z" fill="${a}"/>`;
        else if (flat) s += `<rect x="${x - 8}" y="${78 - h * 0.7}" width="16" height="${h * 0.8}" rx="5" fill="${a}"/>`;
        else s += `<path d="M${x - 10},${84} Q${x},${84 - h * 1.5} ${x + 10},${84} Z" fill="${a}"/>`;
      });
      s += `<path d="M160,100 Q190,100 197,82 Q186,112 154,116 Z" fill="${c}"/>`;
      s += `<path d="M188,86 l10,-12 l-2,14 Z M182,92 l12,-6 l-6,10 Z" fill="${shade(a, -0.1)}"/>`;
      s += leg(140, 108, 17, 44, dk) + leg(100, 108, 17, 44, dk);
      s += `<ellipse cx="120" cy="100" rx="50" ry="30" fill="${c}"/>`;
      s += `<ellipse cx="118" cy="114" rx="36" ry="12" fill="${b}"/>`;
      s += leg(114, 110, 17, 42, c) + leg(150, 110, 17, 42, c);
      s += `<path d="M84,104 L58,114" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
      s += `<ellipse cx="48" cy="116" rx="20" ry="14" fill="${c}"/>`;
      s += `<ellipse cx="34" cy="122" rx="11" ry="6" fill="${b}"/>`;
      s += eye(46, 110, 7) + blush(56, 122) + smile(32, 122, 8);
      break;
    }
    case 'hadrosaur': {
      s += `<path d="M150,88 Q190,92 199,112 Q180,108 150,108 Z" fill="${c}"/>`;
      if (d.feature === 'tube') s += `<path d="M64,40 L104,22" stroke="${a}" stroke-width="10" stroke-linecap="round"/>`;
      s += leg(132, 108, 18, 44, dk);
      s += `<ellipse cx="120" cy="92" rx="46" ry="31" fill="${c}" transform="rotate(-10 120 92)"/>`;
      s += `<ellipse cx="112" cy="106" rx="32" ry="14" fill="${b}"/>`;
      s += `<ellipse cx="136" cy="110" rx="20" ry="24" fill="${c}"/>` + leg(124, 116, 19, 36, c);
      s += leg(88, 110, 11, 42, dk);
      if (d.feature === 'thumbs') s += `<path d="M86,128 l-8,-6 l9,-2 Z" fill="${b}"/>`;
      s += `<path d="M96,80 L66,54" stroke="${c}" stroke-width="22" stroke-linecap="round"/>`;
      if (d.feature === 'fan') s += `<circle cx="66" cy="32" r="17" fill="${a}"/>`;
      s += `<ellipse cx="56" cy="50" rx="27" ry="18" fill="${c}"/>`;
      s += `<ellipse cx="32" cy="58" rx="17" ry="9" fill="${b}"/>`;
      if (!d.feature || d.feature === 'thumbs') s += `<ellipse cx="66" cy="34" rx="8" ry="5" fill="${a}"/>`;
      s += spots([[128, 82, 5], [142, 92, 4], [112, 76, 4]], a);
      s += eye(56, 44, 8) + blush(68, 58) + smile(30, 58, 9);
      break;
    }
  }
  return `<svg class="dino-svg" viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse class="shadow" cx="110" cy="153" rx="80" ry="7" fill="#000" opacity=".12"/><g class="body">${s}</g></svg>`;
}

/** Astro the explorer, placeholder: a round kid in a safari hat holding the Dinodex. */
export function explorerSVG(): string {
  return `<svg class="explorer-svg" viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="40" cy="106" rx="24" ry="4" fill="#000" opacity=".15"/>
  <g class="leg leg-back"><rect x="30" y="72" width="10" height="30" rx="5" fill="#5b4a3a"/><ellipse cx="33" cy="102" rx="8" ry="4" fill="#3a2e24"/></g>
  <g class="leg leg-front"><rect x="42" y="72" width="10" height="30" rx="5" fill="#6b5846"/><ellipse cx="45" cy="102" rx="8" ry="4" fill="#3a2e24"/></g>
  <rect x="22" y="44" width="38" height="36" rx="14" fill="#4f9d7a"/>
  <path d="M28,46 L50,78" stroke="#8a5a2b" stroke-width="4"/>
  <rect x="44" y="58" width="18" height="14" rx="3" fill="#c0392b"/><rect x="46" y="60" width="14" height="10" rx="2" fill="#f6e3b4"/>
  <circle cx="40" cy="30" r="18" fill="#f2c9a0"/>
  <path d="M18,24 Q40,0 62,24 Z" fill="#d8b36a"/><rect x="14" y="22" width="52" height="6" rx="3" fill="#b8924a"/>
  <circle cx="34" cy="32" r="3" fill="#2b2b3a"/><circle cx="47" cy="32" r="3" fill="#2b2b3a"/>
  <circle cx="33" cy="31" r="1" fill="#fff"/><circle cx="46" cy="31" r="1" fill="#fff"/>
  <ellipse cx="29" cy="38" rx="3.5" ry="2" fill="#ff8fa3" opacity=".6"/><ellipse cx="52" cy="38" rx="3.5" ry="2" fill="#ff8fa3" opacity=".6"/>
  <path d="M36,39 Q40.5,43 45,39" stroke="#2b2b3a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g class="arm"><rect x="54" y="48" width="8" height="22" rx="4" fill="#f2c9a0" transform="rotate(-20 58 50)"/></g>
</svg>`;
}

export function bushSVG(hue = '#4caf50'): string {
  const dk = shade(hue, -0.1), lt = shade(hue, 0.08);
  return `<svg class="bush-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="50" cy="80" r="45" fill="${dk}"/><circle cx="170" cy="82" r="44" fill="${dk}"/>
  <circle cx="110" cy="60" r="56" fill="${hue}"/><circle cx="70" cy="70" r="40" fill="${hue}"/><circle cx="150" cy="70" r="42" fill="${hue}"/>
  <rect x="10" y="80" width="200" height="50" rx="20" fill="${hue}"/>
  <circle cx="92" cy="40" r="10" fill="${lt}"/><circle cx="140" cy="54" r="8" fill="${lt}"/><circle cx="56" cy="62" r="7" fill="${lt}"/>
  <circle cx="80" cy="96" r="5" fill="#ff7aa8"/><circle cx="150" cy="100" r="5" fill="#ffd166"/><circle cx="118" cy="86" r="5" fill="#fff"/>
</svg>`;
}

export function stoneSVG(letter: string): string {
  return `<svg class="stone-svg" viewBox="0 0 90 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="45" cy="96" rx="36" ry="4" fill="#000" opacity=".15"/>
  <path d="M10,96 Q4,40 22,18 Q45,2 68,18 Q86,40 80,96 Z" fill="#b9b2a6"/>
  <path d="M16,92 Q12,44 26,24 Q45,10 64,24 Q78,44 74,92 Z" fill="#cfc8bc"/>
  <text x="45" y="74" text-anchor="middle" font-family="Hind, system-ui, sans-serif" font-weight="700" font-size="48" class="stone-letter">${letter}</text>
</svg>`;
}

export function eggSVG(color = '#f6efe0', spotsColor = '#e3d3b4'): string {
  return `<svg viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20,2 C34,2 38,28 38,34 C38,44 30,48 20,48 C10,48 2,44 2,34 C2,28 6,2 20,2 Z" fill="${color}" stroke="rgba(0,0,0,.15)" stroke-width="2"/><circle cx="14" cy="20" r="3" fill="${spotsColor}"/><circle cx="26" cy="30" r="4" fill="${spotsColor}"/><circle cx="16" cy="38" r="2.5" fill="${spotsColor}"/></svg>`;
}

/** The arch of leaves between two zones. */
export function gateSVG(): string {
  const leaves = [30, 50, 85, 120, 140].map((x, i) => `<circle cx="${x}" cy="${[110, 50, 28, 50, 110][i]}" r="16"/>`).join('');
  const flowers = [40, 85, 130].map((x, i) => `<circle cx="${x}" cy="${[80, 26, 80][i]}" r="7"/>`).join('');
  return `<svg viewBox="0 0 170 230" aria-hidden="true"><path d="M20,230 L20,90 Q85,-10 150,90 L150,230" stroke="#5c8f3a" stroke-width="22" fill="none" stroke-linecap="round"/><g fill="#7cc35a">${leaves}</g><g fill="#ff7aa8">${flowers}</g></svg>`;
}

/** The speaker on the space bar: press it to hear the prompt again. */
export function speakerSVG(): string {
  return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h8l10-8v28l-10-8H8z" fill="currentColor"/><path d="M32 16q6 8 0 16M37 11q10 13 0 26" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
}

/** A hand pointing down at the key to press, for the strongest hint. */
export function handSVG(): string {
  return '<svg viewBox="0 0 64 64"><path d="M26 58c3 0 5-2 5-5V35l3 1c3 1 6-1 6-4l4 1c3 0 5-2 5-4h3c3 0 5-2 5-5v-8C57 8 51 2 43 2H34c-5 0-9 3-11 7L14 24c-2 3 0 6 3 6 2 0 3-1 4-2l1-2v27c0 3 2 5 4 5z" fill="#f2c9a0" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round" transform="rotate(180 32 32)"/></svg>';
}

// ── Scenery ──────────────────────────────────────────────────────────────
const enc = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

export function farLayer(z: Zone): string {
  let shapes = '';
  if (z.id === 'volcano_ridge') {
    shapes = `<path d="M0,300 L0,200 Q150,150 300,190 L420,90 Q450,70 480,90 L600,190 Q750,150 900,200 Q1050,170 1200,200 L1200,300 Z" fill="${z.far}"/><path d="M420,90 Q450,70 480,90 L470,110 Q450,100 430,110 Z" fill="${shade(z.far, -0.15)}"/><circle cx="440" cy="60" r="14" fill="#fff" opacity=".6"/><circle cx="460" cy="40" r="18" fill="#fff" opacity=".5"/><circle cx="452" cy="16" r="22" fill="#fff" opacity=".4"/>`;
  } else if (z.id === 'canyon_nest') {
    shapes = `<path d="M0,300 L0,120 L140,120 L160,150 L320,150 L340,100 L520,100 L540,160 L760,160 L780,110 L980,110 L1000,140 L1200,140 L1200,300 Z" fill="${z.far}"/><path d="M0,170 L1200,190 L1200,200 L0,180 Z" fill="${shade(z.far, -0.08)}"/>`;
  } else {
    shapes = `<path d="M0,300 L0,190 Q150,120 300,180 Q450,110 600,170 Q750,120 900,180 Q1050,130 1200,190 L1200,300 Z" fill="${z.far}"/>`;
    if (z.id === 'meadow') shapes += `<g fill="#fff" opacity=".85"><ellipse cx="200" cy="60" rx="50" ry="18"/><ellipse cx="230" cy="48" rx="30" ry="18"/><ellipse cx="820" cy="80" rx="60" ry="18"/><ellipse cx="850" cy="66" rx="32" ry="18"/></g>`;
    if (z.id === 'river_delta') shapes += `<g fill="#fff" opacity=".8"><ellipse cx="500" cy="70" rx="70" ry="16"/><ellipse cx="530" cy="56" rx="30" ry="16"/></g>`;
    if (z.id === 'fern_forest') shapes += `<g fill="${shade(z.far, -0.08)}">${[60, 240, 420, 660, 880, 1080].map((x) => `<path d="M${x},200 L${x + 30},90 L${x + 60},200 Z"/>`).join('')}</g>`;
  }
  return enc(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300">${shapes}</svg>`);
}

export function nearLayer(z: Zone): string {
  let s = `<path d="M0,300 L0,230 Q100,200 200,226 Q300,196 400,224 Q500,202 600,226 Q700,198 800,222 Q900,204 1000,226 L1000,300 Z" fill="${z.near}"/>`;
  const dk = shade(z.near, -0.08);
  if (z.id === 'meadow') s += [80, 420, 760].map((x) => `<rect x="${x + 14}" y="150" width="12" height="70" fill="#8a6a44"/><circle cx="${x + 20}" cy="140" r="38" fill="${dk}"/><circle cx="${x + 4}" cy="156" r="24" fill="${dk}"/>`).join('');
  if (z.id === 'fern_forest') s += [40, 300, 560, 820].map((x) => `<path d="M${x + 30},230 Q${x},170 ${x - 20},150 M${x + 30},230 Q${x + 30},160 ${x + 40},130 M${x + 30},230 Q${x + 60},170 ${x + 90},155" stroke="${dk}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('');
  if (z.id === 'river_delta') s += `<path d="M0,262 Q250,250 500,262 Q750,274 1000,262 L1000,300 L0,300 Z" fill="#7cc6e8"/>` + [120, 520, 860].map((x) => `<path d="M${x},262 l0,-46 M${x + 8},262 l2,-38 M${x - 8},262 l-2,-34" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>`).join('');
  if (z.id === 'volcano_ridge') s += [160, 600, 900].map((x) => `<path d="M${x},230 L${x + 30},180 L${x + 80},190 L${x + 100},230 Z" fill="${dk}"/>`).join('');
  if (z.id === 'canyon_nest') s += [100, 500, 820].map((x) => `<rect x="${x}" y="150" width="70" height="80" rx="8" fill="${dk}"/><rect x="${x - 6}" y="146" width="82" height="12" rx="6" fill="${shade(z.near, 0.05)}"/>`).join('');
  return enc(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="300" viewBox="0 0 1000 300">${s}</svg>`);
}

/** A small prop that sits on the trail between dinosaurs. */
export function propSVG(z: Zone, seed: number): string {
  const k = seed % 3;
  const dk = shade(z.near, -0.05);
  let s = '';
  switch (z.id) {
    case 'meadow':
      s = k === 0 ? `<circle cx="20" cy="50" r="6" fill="#ff7aa8"/><circle cx="40" cy="56" r="6" fill="#ffd166"/><circle cx="60" cy="48" r="6" fill="#fff"/><path d="M20,56 v20 M40,62 v14 M60,54 v22" stroke="#3f8f3f" stroke-width="3"/>`
        : k === 1 ? `<path d="M40,10 L70,76 L10,76 Z" fill="${dk}"/><path d="M40,0 L64,50 L16,50 Z" fill="${shade(dk, 0.06)}"/><rect x="36" y="70" width="8" height="8" fill="#8a6a44"/>`
        : `<ellipse cx="40" cy="64" rx="32" ry="16" fill="#a9a39a"/><ellipse cx="34" cy="58" rx="12" ry="5" fill="#c8c2b8"/>`;
      break;
    case 'fern_forest':
      s = k === 2 ? `<rect x="36" y="30" width="10" height="48" fill="#8a6a44"/><path d="M41,30 q-30,-6 -38,10 M41,30 q30,-6 38,10 M41,30 q-20,-22 -30,-20 M41,30 q20,-22 30,-20" stroke="${dk}" stroke-width="7" fill="none" stroke-linecap="round"/>`
        : `<path d="M40,78 Q20,50 4,40 M40,78 Q40,40 46,14 M40,78 Q60,50 78,38" stroke="${dk}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      break;
    case 'river_delta':
      s = k === 0 ? `<ellipse cx="40" cy="70" rx="38" ry="10" fill="#7cc6e8"/><ellipse cx="30" cy="68" rx="10" ry="4" fill="#5fb36a"/><ellipse cx="54" cy="72" rx="8" ry="3" fill="#5fb36a"/>`
        : `<path d="M30,78 v-50 M40,78 v-60 M50,78 v-44" stroke="${dk}" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="20" rx="4" ry="10" fill="#8a6a44"/>`;
      break;
    case 'volcano_ridge':
      s = k === 0 ? `<path d="M6,78 L20,40 L46,30 L72,48 L76,78 Z" fill="#9a8478"/><path d="M20,40 L46,30 L40,50 Z" fill="#b39d90"/>`
        : `<ellipse cx="40" cy="72" rx="30" ry="8" fill="#9a8478"/><g class="steam"><circle cx="40" cy="50" r="8" fill="#fff" opacity=".6"/><circle cx="46" cy="34" r="10" fill="#fff" opacity=".45"/></g>`;
      break;
    case 'canyon_nest':
      s = k === 0 ? `<ellipse cx="40" cy="68" rx="34" ry="12" fill="#a8733f"/><ellipse cx="30" cy="58" rx="8" ry="10" fill="#f6efe0"/><ellipse cx="48" cy="56" rx="8" ry="10" fill="#e8f0ff"/><path d="M8,66 q32,14 64,0" stroke="#8a5a2b" stroke-width="4" fill="none"/>`
        : `<path d="M30,78 L36,30 L44,78 Z M44,78 L54,44 L58,78 Z M20,78 L24,50 L32,78 Z" fill="#b48ae6" opacity=".9"/>`;
      break;
  }
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
}

/** Use a delivered sprite image if there is one, else the placeholder SVG. */
export function spriteOr(id: string, placeholder: string, alt = ''): string {
  const file = DELIVERED[id];
  if (!file) return placeholder;
  return `<img src="${SPRITE_BASE}${file}" alt="${alt}" draggable="false">`;
}
