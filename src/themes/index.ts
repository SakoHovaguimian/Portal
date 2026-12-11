import type { ThemeId } from '@/models/themeId';
import type { ThemeMode } from '@/models/themeMode';

import { getTheme } from './catalog';
import { compileTheme, themeVariablesToStyle, type ThemeCssVariables } from './compileTheme';

export { themeCatalog, themesById, getTheme } from './catalog';

export { compileTheme, themeVariablesToStyle } from './compileTheme';

export type { ThemeDefinition } from './models/themeDefinition';

export function getThemePreviewStyle(
  themeId: ThemeId,
  mode: ThemeMode = 'light',
  roles?: readonly (keyof ThemeCssVariables)[],
) {

  const tokens = compileTheme(getTheme(themeId), mode);
  const variables: ThemeCssVariables = roles ? {} : tokens;
  if (roles) {

    // Include transitive aliases so they resolve in the preview, not against the page.
    const required = new Set(roles);
    for (const name of required) {

      const value = tokens[name];
      if (value === undefined) { continue; }
      variables[name] = value;
      for (const match of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
        required.add(match[1] as keyof ThemeCssVariables);
      }

    }

  }
  return {
    ...themeVariablesToStyle(variables),
    colorScheme: mode,
  };

}
