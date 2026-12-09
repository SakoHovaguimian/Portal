import { developerCatalogStrings as copy } from '@/strings';
import type { ThemeTypography } from '@/themes/models/themeTypography';

export function TypographyTokens({ type }: { type: ThemeTypography }) {

  const styles = [
    { label: copy.display, size: type.displaySize, leading: type.displayLeading, weight: type.headingWeight, font: 'font-display', tracking: type.headingTracking },
    { label: copy.heading, size: type.headingSize, leading: type.headingLeading, weight: type.headingWeight, font: 'font-display', tracking: type.headingTracking },
    { label: copy.body, size: type.bodySize, leading: type.bodyLeading, weight: type.normalWeight, font: 'font-body' },
    { label: copy.control, size: type.controlSize, leading: type.controlLeading, weight: type.mediumWeight, font: 'font-body' },
    { label: copy.caption, size: type.captionSize, leading: type.captionLeading, weight: type.normalWeight, font: 'font-body' },
    { label: copy.mono, size: type.captionSize, leading: type.captionLeading, weight: type.normalWeight, font: 'font-mono' },
  ];

  function renderTypeStyle({ label, size, leading, weight, font, tracking }: (typeof styles)[number]) {

    return (
      <div key={label} className="grid min-w-0 gap-2 border-t-control border-secondary py-3 @lg:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] @lg:items-baseline @lg:gap-4">
        <dt className="grid gap-0.5 text-xs font-semibold text-primary">
          {label}
          <span className="font-mono font-normal text-secondary">{copy.typeMetrics(size, leading, weight)}</span>
        </dt>
        <dd
          className={`m-0 min-w-0 text-primary wrap-anywhere ${font}`}
          style={{ fontSize: size, lineHeight: leading, fontWeight: weight, letterSpacing: tracking }}
        >
          {copy.typographySample}
        </dd>
      </div>
    );

  }

  const specimens = styles.map(renderTypeStyle);
  return <dl className="@container m-0">{specimens}</dl>;

}
