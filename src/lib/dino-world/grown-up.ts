// The grown-up panel: settings behind a press-and-hold button, so little
// hands do not open it by accident.

import { audio } from './audio';
import { byId } from './dom';
import type { Lang } from './language';
import { loadObject, save } from './storage';

export type Mode = 'trail' | 'mixed' | 'free';

export interface Settings {
  lang: Lang;
  mode: Mode;
  layout: 'qwerty' | 'abc';
  lower: boolean;
  fingers: boolean;
  letters: string;
  voice: boolean;
  music: boolean;
  sound: boolean;
  lock: boolean;
}

const SETTINGS_KEY = 'dinoLetters:settings';
const DEFAULTS: Settings = { lang: 'en', mode: 'trail', layout: 'qwerty', lower: false, fingers: false, letters: '', voice: true, music: true, sound: true, lock: false };
const TOGGLES = ['lower', 'fingers', 'voice', 'music', 'sound', 'lock'] as const;
const HOLD_MS = 1500;

export function loadSettings(): Settings {
  return loadObject(SETTINGS_KEY, DEFAULTS);
}

/** Full screen and, where the browser allows it, keyboard lock. Best effort. */
export async function lockScreen(): Promise<void> {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    const kbApi = (navigator as unknown as { keyboard?: { lock?: (codes?: string[]) => Promise<void> } }).keyboard;
    await kbApi?.lock?.();
  } catch {
    /* not supported or refused: keep playing */
  }
}

export interface GrownUpHooks {
  current(): Settings;
  onOpen(): void;
  /** `restart` is true when the grown-up asked to start the trail over. */
  onClose(settings: Settings, restart: boolean): void;
}

export class GrownUpPanel {
  private el = byId('grown');
  private form = byId<HTMLFormElement>('grownForm');

  constructor(private hooks: GrownUpHooks) {
    this.bindHoldButton();
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.close();
    });
    this.form.addEventListener('change', () => audio.play('ui_toggle'));
    byId('restartBtn').addEventListener('click', () => this.close(true));
    byId('fullBtn').addEventListener('click', () => void lockScreen());
  }

  get isOpen(): boolean {
    return !this.el.hidden;
  }

  open(): void {
    audio.play('ui_grownup_open');
    audio.stopVoice();
    this.fill(this.hooks.current());
    this.el.hidden = false;
    this.hooks.onOpen();
  }

  close(restart = false): void {
    const settings = this.read();
    save(SETTINGS_KEY, settings);
    this.el.hidden = true;
    this.hooks.onClose(settings, restart);
  }

  private bindHoldButton(): void {
    const btn = byId('grownBtn');
    let timer = 0;
    const cancel = (): void => {
      clearTimeout(timer);
      if (btn.classList.contains('holding')) audio.stop('ui_grownup_hold');
      btn.classList.remove('holding');
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.unlock();
      btn.classList.add('holding');
      audio.play('ui_grownup_hold');
      timer = window.setTimeout(() => {
        clearTimeout(timer);
        btn.classList.remove('holding');
        this.open();
      }, HOLD_MS);
    });
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('pointercancel', cancel);
    // Keyboard users: Enter on the focused button opens it straight away.
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) this.open();
    });
  }

  private fill(s: Settings): void {
    const f = this.form;
    (f.querySelector(`input[name="lang"][value="${s.lang}"]`) as HTMLInputElement).checked = true;
    (f.querySelector(`input[name="mode"][value="${s.mode}"]`) as HTMLInputElement).checked = true;
    (f.querySelector(`input[name="layout"][value="${s.layout}"]`) as HTMLInputElement).checked = true;
    for (const k of TOGGLES) (f.elements.namedItem(k) as HTMLInputElement).checked = s[k];
    (f.elements.namedItem('letters') as HTMLInputElement).value = s.letters;
  }

  private read(): Settings {
    const fd = new FormData(this.form);
    return {
      lang: (fd.get('lang') as Lang | null) ?? 'en',
      mode: (fd.get('mode') as Mode | null) ?? 'trail',
      layout: (fd.get('layout') as Settings['layout'] | null) ?? 'qwerty',
      lower: fd.has('lower'),
      fingers: fd.has('fingers'),
      letters: String(fd.get('letters') ?? '').toUpperCase().replace(/[^A-ZÑ]/g, ''),
      voice: fd.has('voice'),
      music: fd.has('music'),
      sound: fd.has('sound'),
      lock: fd.has('lock'),
    };
  }
}
