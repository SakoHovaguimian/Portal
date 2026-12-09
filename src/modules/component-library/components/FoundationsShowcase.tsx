import type { ReactNode } from 'react';

import { UiIcon, type IconName } from '@/components/ui';
import { useThemePreference } from '@/providers/ThemePreferenceProvider';
import { developerCatalogStrings as copy, strings } from '@/strings';
import { getTheme } from '@/themes';

import { BorderTokens } from './tokens/BorderTokens';
import { ColorTokens } from './tokens/ColorTokens';
import { ShadowTokens } from './tokens/ShadowTokens';
import { SpacingTokens } from './tokens/SpacingTokens';
import { TypographyTokens } from './tokens/TypographyTokens';
import { tokenSections } from '../lib/tokenSections';

const icons: IconName[] = ['home', 'box', 'tag', 'user', 'settings', 'search'];

export function FoundationsShowcase() {

  const { themeId, mode } = useThemePreference();
  const theme = getTheme(themeId);

  function renderTokenSection(section: (typeof tokenSections)[keyof typeof tokenSections], children: ReactNode) {

    const { id, title, description } = section;
    return (
      <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="grid min-w-0 gap-5 border-t-control border-secondary pt-6 sm:gap-6">
        <header className="grid gap-1.5">
          <h3 id={`${id}-title`} className="m-0 font-display text-xl font-semibold tracking-tight text-primary">{title}</h3>
          <p className="m-0 text-sm text-secondary">{description}</p>
        </header>
        {children}
      </section>
    );

  }

  function renderIcons() {

    const samples = icons.map((icon) => (
      <span key={icon} className="rounded-sm border-control border-secondary bg-primary p-2 text-secondary">
        <UiIcon name={icon} />
      </span>
    ));

    return (
      <div className="grid gap-2.5 border-t-control border-secondary pt-6">
        <h3 className="m-0 text-sm font-semibold text-primary">{copy.icons}</h3>
        <div className="flex flex-wrap gap-2">{samples}</div>
        <p className="m-0 text-xs text-secondary">{strings.componentLibrary.iconsHint}</p>
      </div>
    );

  }

  return (
    <section id="foundations" tabIndex={-1} aria-labelledby="foundations-title" className="grid min-w-0 gap-8 sm:gap-10">
      <header className="grid gap-2">
        <h2 id="foundations-title" className="m-0 font-display text-3xl font-semibold tracking-tight text-primary">{copy.tokens}</h2>
        <p className="m-0 max-w-[68ch] text-sm text-secondary">{copy.tokensHint}</p>
      </header>
      {renderTokenSection(tokenSections.colors, <ColorTokens theme={theme} mode={mode} />)}
      {renderTokenSection(tokenSections.typography, <TypographyTokens type={theme.typography} />)}
      {renderTokenSection(tokenSections.spacing, <SpacingTokens spacing={theme.spacing} />)}
      {renderTokenSection(tokenSections.borders, <BorderTokens radius={theme.radius} border={theme.border[mode]} />)}
      {renderTokenSection(tokenSections.shadows, <ShadowTokens shadow={theme.shadow[mode]} />)}
      {renderIcons()}
    </section>
  );

}
