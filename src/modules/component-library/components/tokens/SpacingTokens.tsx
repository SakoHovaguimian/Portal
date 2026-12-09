import { developerCatalogStrings as copy } from '@/strings';
import type { ThemeSpacing } from '@/themes/models/themeSpacing';

const roles = ['unit', 'field', 'panel', 'page', 'section', 'controlSmall', 'controlMedium', 'controlLarge'] as const;

export function SpacingTokens({ spacing }: { spacing: ThemeSpacing }) {

  function renderSpace(role: (typeof roles)[number]) {

    const value = spacing[role];
    return (
      <div key={role} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-3 border-t-control border-secondary py-2.5 sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)]">
        <dt className="text-xs font-medium text-primary">{copy[role]}</dt>
        <dd className="m-0 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <span aria-hidden="true" className="h-3 max-w-full rounded-sm bg-brand-solid" style={{ width: `calc(${value} * 3)` }} />
          <span className="font-mono text-xs text-secondary">{value}</span>
        </dd>
      </div>
    );

  }

  const bars = roles.map(renderSpace);
  return <dl className="m-0">{bars}</dl>;

}
