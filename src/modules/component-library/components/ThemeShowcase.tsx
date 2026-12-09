import { developerCatalogStrings as copy, strings } from '@/strings';

import { ThemeControls } from '@/modules/settings/components/ThemeControls';

export function ThemeShowcase() {

  return (
    <section id="theme" tabIndex={-1} aria-labelledby="theme-title" className="grid min-w-0 gap-6">
      <header className="grid gap-2">
        <h2 id="theme-title" className="m-0 font-display text-3xl font-semibold tracking-tight text-primary">{strings.designSystem.theme}</h2>
        <p className="m-0 max-w-[68ch] text-sm text-secondary">{copy.themeHint}</p>
      </header>
      <ThemeControls />
    </section>
  );

}
