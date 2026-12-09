import { PageHeader, UiIcon } from '@/components/ui';
import { useThemePreference } from '@/providers/ThemePreferenceProvider';
import { componentBrowserStrings, developerCatalogStrings as copy, portalDemoStrings, strings } from '@/strings';

import { componentSpecimens } from '@/modules/component-library/componentSpecimens';
import { componentLibraryAnchor } from '@/modules/component-library/lib/showcaseAnchors';
import { tokenSections } from '@/modules/component-library/lib/tokenSections';
import { overviewAnchor } from '../devSettingsNavigation';
import styles from '../DevSettingsScreen.module.css';

export function DevSettingsOverview() {

  const { themeId } = useThemePreference();
  const destinations = [
    { id: 'foundations', title: copy.tokens, detail: copy.tokenCount(Object.keys(tokenSections).length), icon: 'layers' },
    { id: componentLibraryAnchor, title: componentBrowserStrings.title, detail: copy.componentCount(componentSpecimens.length), icon: 'grid' },
    { id: 'theme', title: strings.designSystem.theme, detail: strings.designSystem.themeStudio.themes[themeId].name, icon: 'sun' },
  ] as const;

  function renderDestination({ id, title, detail, icon }: (typeof destinations)[number]) {

    return (
      <li key={id} className="min-w-0">
        <a href={`#${id}`} className={styles.destination}>
          <UiIcon name={icon} className="size-4 shrink-0 text-brand-secondary" />
          <span className="grid min-w-0 gap-0.5">
            <span className="text-sm font-semibold text-primary">{title}</span>
            <span className="text-xs text-secondary">{detail}</span>
          </span>
          <UiIcon name="chevronRight" className="ms-auto size-4 shrink-0 text-tertiary" />
        </a>
      </li>
    );

  }

  const links = destinations.map(renderDestination);
  return (
    <section id={overviewAnchor} tabIndex={-1} className={styles.overview}>
      <PageHeader title={portalDemoStrings.title} description={copy.description} />
      <ul className={styles.destinations}>{links}</ul>
    </section>
  );

}
