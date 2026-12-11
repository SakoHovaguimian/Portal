import plugin from 'tailwindcss/plugin';

import { themeCatalog } from './catalog';
import { compileTheme, type ThemeCssVariables } from './compileTheme';

// Emit shared tokens once, then the differences for each mode and preset.
export default plugin(({ addBase }) => {

  const defaults = compileTheme(themeCatalog[0], 'light');
  addBase({ ':root': differences(defaults, {}) });

  for (const mode of ['light', 'dark'] as const) {

    const selector = `:root[data-theme="${mode}"]`;
    const base = mode === 'light' ? defaults : compileTheme(themeCatalog[0], mode);
    addBase({ [selector]: { ...differences(base, defaults), colorScheme: mode } });
    for (const theme of themeCatalog.slice(1)) {

      const overrides = differences(compileTheme(theme, mode), base);
      addBase({ [`${selector}[data-theme-id="${theme.id}"]`]: overrides });

    }

  }

});

function differences(tokens: ThemeCssVariables, base: ThemeCssVariables) {

  const overrides: ThemeCssVariables = {};
  for (const [property, value] of Object.entries(tokens)) {

    if (base[property as keyof ThemeCssVariables] !== value) {
      overrides[`--portal-${property.slice(2)}`] = value;
    }

  }
  return overrides;

}
