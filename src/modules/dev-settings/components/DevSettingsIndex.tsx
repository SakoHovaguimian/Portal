import { useRef, useState } from 'react';

import { IconButton, Input, NavigationLink, Select, UiIcon } from '@/components/ui';
import { componentBrowserStrings as browser, developerCatalogStrings as copy, strings } from '@/strings';

import { componentReferences, componentSpecimens } from '@/modules/component-library/componentSpecimens';
import { componentSpecimenAnchor } from '@/modules/component-library/lib/showcaseAnchors';
import type { ComponentSpecimen } from '@/modules/component-library/models/componentSpecimen';
import { navigationGroups } from '../devSettingsNavigation';
import styles from '../DevSettingsScreen.module.css';
import { useDevSettingsActiveSection } from '../useDevSettingsActiveSection';

export function DevSettingsIndex() {

  const activeId = useDevSettingsActiveSection();
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const normalized = query.trim().toLocaleLowerCase('en-US');

  function clearSearch() {

    setQuery('');
    input.current?.focus();

  }

  function renderSearch() {

    return (
      <div className="relative min-w-0" role="search">
        <Input
          ref={input}
          aria-label={browser.search}
          type="search"
          value={query}
          placeholder={browser.search}
          leadingIcon={<UiIcon name="search" />}
          className={`[&::-webkit-search-cancel-button]:hidden ${query ? 'pe-12' : 'pe-2'}`}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <IconButton
            variant="ghost"
            label={browser.clearSearch}
            className="absolute inset-e-1 top-1/2 -translate-y-1/2"
            onClick={clearSearch}
          >
            <UiIcon name="close" className="size-4" />
          </IconButton>
        )}
      </div>
    );

  }

  function renderSectionLinks({ title, links }: (typeof navigationGroups)[number]) {

    const items = links.map((link) => (
      <li key={link.id}>
        <a
          className={styles.indexLink}
          aria-current={link.id === activeId ? 'location' : undefined}
          href={`#${link.id}`}
        >
          {link.title}
        </a>
      </li>
    ));

    return (
      <div key={title} className="grid gap-1.5">
        <p className={styles.indexLabel}>{title}</p>
        <ul className="m-0 grid list-none gap-0.5 p-0">{items}</ul>
      </div>
    );

  }

  function renderJumpSelect() {

    const links = navigationGroups.flatMap((group) => group.links);
    const options = links.map(({ id, title }) => (
      <option key={id} value={id}>{title}</option>
    ));

    function jumpToSection(id: string) {
      window.location.hash = id;
    }

    return (
      <div className={styles.jumpSelect}>
        <Select aria-label={copy.jumpLabel} value={activeId} onValueChange={jumpToSection}>
          {options}
        </Select>
      </div>
    );

  }

  function renderResult(specimen: ComponentSpecimen) {

    return (
      <li key={specimen.id} className="min-w-0">
        <a className={styles.indexLink} href={`#${componentSpecimenAnchor(specimen)}`}>
          <UiIcon name={specimen.icon} className="size-4 shrink-0 text-tertiary" />
          <span className="min-w-0 wrap-anywhere">{specimen.title}</span>
        </a>
      </li>
    );

  }

  function renderSearchResults() {

    const results = [...componentReferences, ...componentSpecimens].filter((item) =>
      `${item.title} ${item.description} ${item.keywords}`
        .toLocaleLowerCase('en-US')
        .includes(normalized));

    return (
      <div className="grid min-w-0 gap-2">
        <p role="status" className="m-0 text-xs text-secondary">
          {results.length ? browser.results(results.length) : browser.emptyTitle}
        </p>
        {results.length ? (
          <ul className="m-0 max-h-[min(18rem,33dvh)] list-none overflow-auto overscroll-contain p-0.5">
            {results.map(renderResult)}
          </ul>
        ) : (
          <p className="m-0 text-xs text-secondary">{browser.emptyDescription}</p>
        )}
      </div>
    );

  }

  const groups = navigationGroups.map(renderSectionLinks);

  return (
    <nav aria-label={copy.navigationLabel} className={styles.index}>
      <div className={styles.indexTools}>
        {renderJumpSelect()}
        {renderSearch()}
      </div>
      {normalized ? renderSearchResults() : <div className={styles.indexGroups}>{groups}</div>}
      <NavigationLink href="/experience" className={`${styles.indexLink} ${styles.experienceLink}`}>
        {strings.ui.experienceScreen.dashboardStylingPreview}
        <UiIcon name="arrowRight" className="ms-auto size-4 shrink-0" />
      </NavigationLink>
    </nav>
  );

}
