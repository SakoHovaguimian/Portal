import { developerCatalogStrings as copy } from '@/strings';

export const tokenSections = {
  colors: { id: 'colors', title: copy.colors, description: copy.colorsHint },
  typography: { id: 'typography', title: copy.typography, description: copy.typographyHint },
  spacing: { id: 'spacing', title: copy.spacing, description: copy.spacingHint },
  borders: { id: 'borders', title: copy.borders, description: copy.bordersHint },
  shadows: { id: 'shadows', title: copy.shadows, description: copy.shadowsHint },
} as const;
