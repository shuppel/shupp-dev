// The Scattered Atlas: phone sheets.
//
// On phones (and desktop windows sized like one) the game hands its menu and
// terminals to the page, which shows them as one scrolling HTML sheet over the
// paused game. The game asks with `sheet` and a value: a tab index, or
// `terminal:<destination id>`, optionally followed by `|hatch`.

import type { Destination as Dest, KeyItem, PlayerStats, SkillCard as Card } from './registry';

// The sheets read only these fields; the hatch relic below is not a registry item.
type Item = Pick<KeyItem, 'name' | 'from' | 'note' | 'type' | 'rarity' | 'year' | 'bonus'>;
type Registry = { destinations?: Dest[]; player?: { stats?: Partial<PlayerStats> } };

const $ = (id: string) => document.getElementById(id)!;

export function createSheets(registry: Registry, audio: { sfx(name: string): void }, onClose: () => void) {
  const stats = registry.player?.stats ?? {};
  const esc = (s: unknown) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const TIER: Record<string, number> = { common: 0, uncommon: 1, rare: 2, unique: 3, legendary: 4 };
  // Same picks as item_image / card_image in atlas/src/ui.rs.
  const icon = (row: number, col: number) => `<span class="ticon" style="background-position:${-col * 40}px ${-row * 40}px" aria-hidden="true"></span>`;
  const itemIcon = (it: Item) => {
    const col = it.type === 'scroll' || it.type === 'codex' ? 0 : /DEV/.test(it.bonus) ? 1 : /PRO|GTM/.test(it.bonus) ? 2 : 3;
    return icon(TIER[it.rarity] ?? 0, col);
  };
  const cardIcon = (c: Card) => icon(c.mastery >= 5 ? 4 : c.mastery === 4 ? 2 : c.mastery === 3 ? 1 : 0, c.suit === 'discipline' ? 2 : c.suit === 'special' ? 3 : 1);
  const SUITS: [string, string][] = [['skill', 'Proficiencies'], ['discipline', 'Disciplines'], ['special', 'Philosophies'], ['equipment', 'Skills']];
  const TABS = ['Status', 'Items', 'Skills', 'Quests'];
  let hatch = false;

  function statusHtml() {
    const profile = (stats.cards ?? []).filter((c) => c.suit === 'profile');
    const type = profile.find((c) => !c.name.includes('·'));
    const strengths = profile.filter((c) => c.name.includes('·'));
    const current = (stats.questLog ?? []).find((q) => q.current);
    return `
      <div class="s-hero"><img src="/atlas/assets/portraits/full_body.png" alt="" width="96" height="196" />
        <div><p class="s-name">${esc(stats.name)}</p><p class="s-class">Class · ${esc(stats.title)}</p><p class="s-muted">${esc(stats.location)}</p><p class="s-lv">LV <b>${esc(stats.level)}</b></p></div></div>
      <h3>Attributes</h3>
      <dl class="s-attrs">${(stats.attributes ?? []).map((a) => `<div><dt>${esc(a.label)}</dt><dd>${esc(a.value)}</dd><p>${esc(a.note)}</p></div>`).join('')}</dl>
      <h3>Competencies</h3>
      <ul class="s-bars">${(stats.radar ?? []).map((a) => `<li><span>${esc(a.label)}</span><i style="width:${Math.min(100, a.value * 10)}%"></i><b>${Math.round(a.value)}</b></li>`).join('')}</ul>
      ${type ? `<h3>Alignment</h3><div class="s-align">${icon(3, 2)}<p><b>${esc(type.name)}</b> · The Visionary</p></div>
        <ul class="s-strengths">${strengths.map((c, i) => `<li>${icon(5, i % 4)}${esc(c.name.replace(' · ', ' '))}</li>`).join('')}</ul>` : ''}
      ${current ? `<h3>Current quest</h3><p class="s-quest"><b>${esc(current.title)}</b><br><span>${esc(current.place)} · ${esc(current.years)}</span></p>` : ''}`;
  }
  function itemsHtml() {
    const items: Item[] = [...(stats.inventory?.keyItems ?? [])];
    if (hatch) items.push({ name: "Dave's Socket Wrench", from: 'Engine room hatch', note: 'Brass, heavy, stamped "D." on the handle. Dave says he lost it years ago. He didn\'t.', type: 'relic', rarity: 'legendary', bonus: '+1 LCK' });
    return `<ul class="s-items">${items.map((it) => `
      <li class="r-${esc(it.rarity)}">${itemIcon(it)}<div><p class="s-iname">${esc(it.name)}</p>
        <p class="s-meta">${esc(it.rarity)} · ${esc(it.from)}${it.year ? ` · ${it.year}` : ''} · ${esc(it.bonus)}</p><p>${esc(it.note)}</p></div></li>`).join('')}</ul>`;
  }
  function skillsHtml() {
    const cards = stats.cards ?? [];
    return SUITS.map(([suit, label]) => {
      const deck = cards.filter((c) => c.suit === suit);
      if (!deck.length) return '';
      return `<h3>${label}</h3><ul class="s-cards">${deck.map((c) => `
        <li>${cardIcon(c)}<div><p class="s-iname">${esc(c.name)}</p><p class="s-meta">Mastery ${c.mastery} / 5 · +${Math.ceil(c.mastery / 2)} ${esc(c.feeds)}</p><p>${esc(c.flavor)}</p></div></li>`).join('')}</ul>`;
    }).join('');
  }
  function questsHtml() {
    const quests = stats.questLog ?? [];
    const training = stats.training ?? [];
    return `${quests.map((q) => `
      <article class="s-q${q.current ? ' now' : ''}"><p class="s-iname">${esc(q.title)}</p><p class="s-meta">${esc(q.place)} · ${esc(q.years)}${q.current ? ' · active' : ''}</p>
        <p>${esc(q.summary)}</p>${q.feats?.length ? `<ul>${q.feats.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
        ${q.tech?.length ? `<p class="s-tech">${q.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</p>` : ''}</article>`).join('')}
      ${training.length ? `<h3>Training</h3><ul class="s-train">${training.map((t) => `<li><b>${esc(t.title)}</b><br><span>${esc(t.place)} · ${esc(t.years)}</span></li>`).join('')}</ul>` : ''}
      <p><a class="s-btn" href="/resume">Open the full resume</a></p>`;
  }
  // Terminals on phones: a full-screen list; tapping an entry opens a second
  // screen with its preview (the page at phone width) and an Open button.
  const external = (href: string) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '');
  let termDest: Dest | null = null;
  let termQuery = '';
  let termScroll = 0;
  function termMatches(d: Dest) {
    const q = termQuery.trim().toLowerCase();
    return d.items.map((it, k) => ({ it, k })).filter(({ it }) => !q || `${it.title} ${it.meta ?? ''} ${it.description ?? ''}`.toLowerCase().includes(q));
  }
  function termRows(d: Dest) {
    const rows = termMatches(d);
    return rows.length
      ? rows.map(({ it, k }) => `<li><button type="button" data-k="${k}"><b>${esc(it.title)}</b>${it.meta ? `<span class="s-meta">${esc(it.meta)}</span>` : ''}</button></li>`).join('')
      : '<li class="s-muted">Nothing matches.</li>';
  }
  function showTermList() {
    const d = termDest!;
    $('sheet-title').textContent = d.name;
    $('sheet-body').innerHTML = `<p class="s-muted">${esc(d.preview)}</p>
      <input class="s-find" id="s-find" type="search" placeholder="Find" aria-label="Find in ${esc(d.label)}" value="${esc(termQuery)}" />
      <p class="s-count" id="s-count">${termMatches(d).length} of ${d.items.length}</p>
      <ul class="s-links" id="s-rows">${termRows(d)}</ul>
      <p><a class="s-btn" href="${esc(d.href)}">Open ${esc(d.label)}</a></p>`;
    const find = $('s-find') as HTMLInputElement;
    find.addEventListener('input', () => {
      termQuery = find.value;
      $('s-rows').innerHTML = termRows(d);
      $('s-count').textContent = `${termMatches(d).length} of ${d.items.length}`;
    });
    $('sheet-body').scrollTop = termScroll;
  }
  function showTermItem(k: number) {
    const d = termDest!;
    const it = d.items[k];
    termScroll = $('sheet-body').scrollTop;
    audio.sfx('ui_confirm');
    $('sheet-body').innerHTML = `<button type="button" class="s-back" id="s-back">‹ All of ${esc(d.label)}</button>
      <h3 class="s-title">${esc(it.title)}</h3>
      ${it.meta ? `<p class="s-meta">${esc(it.meta)}</p>` : ''}
      ${it.description ? `<p>${esc(it.description)}</p>` : ''}
      ${it.href.startsWith('/') ? `<div class="s-preview"><iframe src="${esc(it.href)}" title="Preview of ${esc(it.title)}" loading="lazy" tabindex="-1"></iframe></div>` : ''}
      <p class="s-actions"><a class="s-btn" href="${esc(it.href)}"${external(it.href)}>Open page ›</a></p>`;
    $('s-back').addEventListener('click', () => { audio.sfx('ui_cancel'); showTermList(); });
    $('sheet-body').scrollTop = 0;
  }
  $('sheet-body').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('#s-rows button') as HTMLElement | null;
    if (b && termDest) showTermItem(Number(b.dataset.k));
  });
  function showTab(i: number) {
    $('sheet-title').textContent = TABS[i];
    $('sheet-tabs').querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', String(i === j)));
    $('sheet-body').innerHTML = [statusHtml, itemsHtml, skillsHtml, questsHtml][i]();
    $('sheet-body').scrollTop = 0;
  }
  function openSheet(value: string) {
    const [what, flag] = value.split('|');
    hatch = flag === 'hatch';
    const tabs = $('sheet-tabs');
    if (what.startsWith('terminal:')) {
      const d = (registry.destinations ?? []).find((x) => x.id === what.slice(9));
      tabs.hidden = true;
      termDest = d ?? null;
      termQuery = '';
      termScroll = 0;
      if (d) showTermList();
      else { $('sheet-title').textContent = 'Terminal'; $('sheet-body').innerHTML = ''; }
    } else {
      tabs.hidden = false;
      termDest = null;
      tabs.innerHTML = TABS.map((t, i) => `<button type="button" data-i="${i}">${t}</button>`).join('');
      tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { audio.sfx('ui_tab_switch'); showTab(Number((b as HTMLElement).dataset.i)); }));
      showTab(Math.min(Number(what) || 0, TABS.length - 1));
    }
    $('sheet').hidden = false;
    audio.sfx(what.startsWith('terminal:') ? 'fx_console_activate' : 'ui_menu_open');
    $('sheet-close').focus();
  }
  function closeSheet() {
    if ($('sheet').hidden) return;
    $('sheet').hidden = true;
    audio.sfx('ui_menu_close');
    onClose();
    $('atlas-canvas').focus();
  }
  $('sheet-close').addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

  return { open: openSheet };
}
