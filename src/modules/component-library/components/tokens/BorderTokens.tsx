import { developerCatalogStrings as copy } from '@/strings';
import type { ThemeBorder } from '@/themes/models/themeBorder';
import type { ThemeRadius } from '@/themes/models/themeRadius';

type BorderTokensProps = {
  radius: ThemeRadius;
  border: ThemeBorder;
};

export function BorderTokens({ radius, border }: BorderTokensProps) {

  const corners = [
    [copy.square, '0px'],
    [copy.small, radius.small],
    [copy.control, radius.control],
    [copy.button, radius.button ?? radius.control],
    [copy.avatar, radius.avatar],
    [copy.card, radius.card],
    [copy.overlay, radius.overlay],
    [copy.chip, radius.chip],
  ];
  const strokes = [
    [copy.border, border.color],
    [copy.subtle, border.subtle],
    [copy.control, border.control],
  ];

  function renderCorner([label, value]: string[]) {

    return (
      <div key={label} className="grid justify-items-start gap-1.5 rounded-control border-control border-secondary bg-primary p-3">
        <span aria-hidden="true" className="mb-1 h-9 w-14 border-control border-secondary bg-secondary" style={{ borderRadius: value }} />
        <dt className="text-xs font-semibold text-primary">{label}</dt>
        <dd className="m-0 font-mono text-xs text-secondary">{value}</dd>
      </div>
    );

  }

  function renderStroke([label, value]: string[]) {

    return (
      <div key={label} className="grid min-w-0 gap-1.5 rounded-control border-control border-secondary bg-primary p-3">
        <span aria-hidden="true" className="my-2 border-t" style={{ borderTopColor: value, borderTopStyle: border.style, borderTopWidth: border.width }} />
        <dt className="text-xs font-semibold text-primary">{label}</dt>
        <dd className="m-0 font-mono text-xs text-secondary wrap-anywhere">{value}</dd>
      </div>
    );

  }

  const cornerSpecimens = corners.map(renderCorner);
  const strokeSpecimens = strokes.map(renderStroke);
  return (
    <div className="grid gap-6">
      <div className="grid gap-2.5">
        <h4 className="m-0 text-sm font-semibold text-primary">{copy.corners}</h4>
        <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,6rem),1fr))] gap-2">{cornerSpecimens}</dl>
      </div>
      <div className="grid gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h4 className="m-0 text-sm font-semibold text-primary">{copy.strokes}</h4>
          <span className="font-mono text-xs text-secondary">{copy.borderMetrics(border.width, border.style)}</span>
        </div>
        <dl className="m-0 grid grid-cols-3 gap-2">{strokeSpecimens}</dl>
      </div>
    </div>
  );

}
