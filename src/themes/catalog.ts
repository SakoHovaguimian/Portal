import type { ThemeId } from '@/models/themeId';

import type { ThemeDefinition } from './models/themeDefinition';
import { arcadeTheme } from './presets/arcade';
import { atelierTheme } from './presets/atelier';
import { blueprintTheme } from './presets/blueprint';
import { carbonTheme } from './presets/carbon';
import { cupertinoTheme } from './presets/cupertino';
import { duskTheme } from './presets/dusk';
import { portalTheme } from './presets/portal';
import { studioTheme } from './presets/studio';
import { warmBlueTheme } from './presets/warmBlue';

export const themesById = {
  portal: portalTheme,
  studio: studioTheme,
  atelier: atelierTheme,
  blueprint: blueprintTheme,
  arcade: arcadeTheme,
  dusk: duskTheme,
  cupertino: cupertinoTheme,
  carbon: carbonTheme,
  'warm-blue': warmBlueTheme,
} satisfies Record<ThemeId, ThemeDefinition>;

export const themeCatalog: readonly ThemeDefinition[] =
  Object.values(themesById);

export function getTheme(id: ThemeId): ThemeDefinition {
  return themesById[id];
}
