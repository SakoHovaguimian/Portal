import { componentBrowserStrings as browser, developerCatalogStrings as copy, portalDemoStrings, strings } from '@/strings';

import { componentCategories } from '@/modules/component-library/componentSpecimens';
import { componentCategoryAnchor, componentLibraryAnchor } from '@/modules/component-library/lib/showcaseAnchors';
import { tokenSections } from '@/modules/component-library/lib/tokenSections';

export const overviewAnchor = 'overview';

export const runtimeAnchor = 'runtime-settings';

const workspaceLinks = [
  { id: overviewAnchor, title: copy.overview },
  { id: 'theme', title: strings.designSystem.theme },
  { id: runtimeAnchor, title: portalDemoStrings.runtimeTitle },
];

const tokenLinks = [
  { id: 'foundations', title: copy.tokens },
  ...Object.values(tokenSections),
];

const categoryLinks = componentCategories.map((category) => ({
  id: componentCategoryAnchor(category),
  title: browser.categories[category],
}));

const componentLinks = [
  { id: componentLibraryAnchor, title: browser.title },
  ...categoryLinks.slice(0, 1),
  { id: 'buttons', title: strings.componentLibrary.buttons },
  ...categoryLinks.slice(1),
];

export const navigationGroups = [
  { title: copy.workspace, links: workspaceLinks },
  { title: copy.tokens, links: tokenLinks },
  { title: copy.components, links: componentLinks },
];

export const anchorsInDocumentOrder = [
  overviewAnchor,
  ...tokenLinks.map(({ id }) => id),
  ...componentLinks.map(({ id }) => id),
  'theme',
  runtimeAnchor,
];
