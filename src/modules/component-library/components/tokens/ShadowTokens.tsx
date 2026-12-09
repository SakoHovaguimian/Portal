import { developerCatalogStrings as copy } from '@/strings';
import type { ThemeShadow } from '@/themes/models/themeShadow';

const roles = ['control', 'card', 'overlay', 'sidebar', 'inset', 'illustration'] as const;

export function ShadowTokens({ shadow }: { shadow: ThemeShadow }) {

  function renderShadow(label: string, value: string) {

    return (
      <div key={label} className="grid content-start gap-2.5 rounded-control border-control border-secondary bg-primary p-3">
        <span aria-hidden="true" className="grid justify-items-center rounded-sm bg-secondary p-4">
          <span className="h-10 w-20 rounded-control border-control border-secondary bg-primary" style={{ boxShadow: value }} />
        </span>
        <dt className="text-xs font-semibold text-primary">{label}</dt>
        <dd className="m-0 font-mono text-xs text-secondary wrap-anywhere">{value}</dd>
      </div>
    );

  }

  const specimens = roles.map((role) => renderShadow(copy[role], shadow[role]));
  return (
    <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-2">
      {renderShadow(copy.flat, 'none')}
      {specimens}
    </dl>
  );

}
