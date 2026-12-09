'use client';

import { InlineLoading, Page, QueryBoundary } from '@/components/ui';
import type { DemoSettings } from '@/models/demoSettings';

import { ComponentLibraryScreen } from '@/modules/component-library/ComponentLibraryScreen';
import { FoundationsShowcase } from '@/modules/component-library/components/FoundationsShowcase';
import { ThemeShowcase } from '@/modules/component-library/components/ThemeShowcase';
import { useComponentLibraryEntry } from '@/modules/component-library/lib/useComponentLibraryEntry';
import { DevSettingsForm } from './components/DevSettingsForm';
import { DevSettingsIndex } from './components/DevSettingsIndex';
import { DevSettingsOverview } from './components/DevSettingsOverview';
import { runtimeAnchor } from './devSettingsNavigation';
import styles from './DevSettingsScreen.module.css';
import { useDevSettings } from './hooks';

export function DevSettingsScreen() {

  const query = useDevSettings();
  useComponentLibraryEntry();

  function renderSettingsForm(settings: DemoSettings) {

    return (
      <DevSettingsForm
        key={`${settings.demoMode}-${settings.scenario}-${settings.latencyMs}`}
        settings={settings}
      />
    );

  }

  function renderRuntime() {

    return (
      <div id={runtimeAnchor} tabIndex={-1} className="min-w-0">
        <QueryBoundary query={query} loadingFallback={<InlineLoading />}>
          {renderSettingsForm}
        </QueryBoundary>
      </div>
    );

  }

  return (
    <Page className={styles.page}>
      <DevSettingsIndex />
      <div className={styles.content}>
        <DevSettingsOverview />
        <FoundationsShowcase />
        <ComponentLibraryScreen />
        <ThemeShowcase />
        {renderRuntime()}
      </div>
    </Page>
  );

}
