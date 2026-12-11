import {
  ThemeIdSchema,
  defaultAppearancePreference,
} from '@/models/appearance';

function serialize(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function getThemeBootstrapScript(): string {

  return `(function () {

  var root = document.documentElement;
  var fallback = ${serialize(defaultAppearancePreference)};
  var themes = ${serialize(ThemeIdSchema.options)};
  var value;
  try {

    value = JSON.parse(localStorage.getItem('semantic-web-theme') || 'null');
    if (!value || !['light', 'dark'].includes(value.mode) || ('themeId' in value && !themes.includes(value.themeId))) {
      value = fallback;
    } else {
      value = { themeId: value.themeId || fallback.themeId, mode: value.mode };
    }

  } catch (error) {
    value = fallback;
  }
  root.classList.toggle('dark-mode', value.mode === 'dark');
  root.dataset.theme = value.mode;
  root.dataset.themeId = value.themeId;
  try {
    root.dataset.motion = localStorage.getItem('portal-motion') === '"reduced"' ? 'reduced' : 'system';
  } catch (error) {
    root.dataset.motion = 'system';
  }

})();`;

}
