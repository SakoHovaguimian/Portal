import { memo } from 'react';

import { strings } from '@/strings';
import { getThemePreviewStyle } from '@/themes';

import styles from './ThemeStudio.module.css';
import type { ThemePreviewProps } from '../models/themePreviewProps';

const copy = strings.designSystem.themeStudio;

// Keep the server-rendered swatches scoped to the roles used by ThemeStudio.module.css.
const previewRoles = [
  '--border-width-control', '--border-style-control', '--color-border-secondary', '--color-border-brand',
  '--color-body', '--color-primary', '--color-bg-primary', '--color-bg-secondary', '--color-bg-brand-solid',
  '--color-text-primary', '--color-text-secondary', '--color-text-primary_on-brand', '--color-selection-fill',
  '--font-body', '--font-display', '--font-weight-semibold', '--text-xs', '--text-xs--line-height',
  '--text-sm', '--text-sm--line-height', '--text-lg', '--text-2xl',
  '--radius-card', '--radius-button', '--radius-control', '--dashboard-sidebar-item-radius',
  '--shadow-card', '--shadow-control', '--space-field', '--space-panel', '--button-padding-inline',
] as const;

// A noninteractive specimen keeps the entire choice a single radio target.
export const ThemePreview = memo(function ThemePreview({
  themeId,
  mode,
}: ThemePreviewProps) {

  return (
    <span
      aria-hidden="true"
      className={styles.preview}
      style={getThemePreviewStyle(themeId, mode, previewRoles)}
    >
      <span className={styles.previewRail}>
        <span className={styles.previewMark} />
        <span className={styles.previewRailItem} />
        <span className={styles.previewRailItem} />
        <span className={styles.previewRailItem} />
      </span>
      <span className={styles.previewMain}>
        <span className={styles.previewHeading}>{copy.previewHeading}</span>
        <span className={styles.previewSurface}>
          <span className={styles.previewMetric}>{copy.previewMetric}</span>
          <span className={styles.previewMetricLabel}>
            {copy.previewMetricLabel}
          </span>
        </span>
        <span className={styles.previewRow}>
          <span className={styles.previewProject}>{copy.previewProject}</span>
          <span className={styles.previewAction}>{copy.previewAction}</span>
        </span>
      </span>
    </span>
  );

});
