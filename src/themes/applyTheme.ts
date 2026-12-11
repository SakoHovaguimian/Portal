import type { AppearancePreference } from '@/models/appearancePreference';

export function applyTheme(value: AppearancePreference) {

  const root = document.documentElement;
  root.classList.toggle('dark-mode', value.mode === 'dark');
  root.dataset.theme = value.mode;
  root.dataset.themeId = value.themeId;

}
