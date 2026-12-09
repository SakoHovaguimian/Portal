import type { ThemeMode } from '@/models/themeMode';
import { developerCatalogStrings as copy } from '@/strings';
import type { ThemeDefinition } from '@/themes';

export function ColorTokens({ theme, mode }: { theme: ThemeDefinition; mode: ThemeMode }) {

  const groups = [
    { title: copy.background, colors: theme.backgrounds[mode] },
    { title: copy.foreground, colors: theme.foregrounds[mode] },
    { title: copy.palette, colors: theme.palette[mode] },
  ];

  function renderSwatch([key, value]: [string, string]) {

    const role = key as keyof typeof theme.backgrounds.light | keyof typeof theme.foregrounds.light | keyof typeof theme.palette.light;
    const label = copy[role];
    return (
      <div key={key} className="grid min-w-0 overflow-hidden rounded-control border-control border-secondary bg-primary">
        <span aria-hidden="true" className="h-12 border-b-control border-secondary" style={{ backgroundColor: value }} />
        <div className="grid gap-0.5 p-2.5">
          <dt className="text-xs font-semibold text-primary">{label}</dt>
          <dd className="m-0 font-mono text-xs text-secondary wrap-anywhere">{value}</dd>
        </div>
      </div>
    );

  }

  function renderGroup({ title, colors }: (typeof groups)[number]) {

    const swatches = Object.entries(colors).map(renderSwatch);
    return (
      <div key={title} className="grid gap-2.5">
        <h4 className="m-0 text-sm font-semibold text-primary">{title}</h4>
        <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-2">
          {swatches}
        </dl>
      </div>
    );

  }

  const paletteGroups = groups.map(renderGroup);
  return <div className="grid gap-6">{paletteGroups}</div>;

}
