import { useState } from 'react';
import { Menu, MenuItem, Popover, SubmenuTrigger } from 'react-aria-components';

import { cn } from '../lib/cn';
import type { IconMenuItem } from '../models/iconMenuItem';
import type { IconMenuListProps } from '../models/iconMenuListProps';

import styles from './IconMenu.module.css';
import { UiIcon } from './UiIcon';

export function IconMenuList<T extends string>({
  label,
  items,
  onAction,
}: IconMenuListProps<T>) {

  const [highlight, setHighlight] = useState<{ top: number; height: number }>();
  const [visible, setVisible] = useState(false);

  function moveHighlight(target: EventTarget | null, container: HTMLElement) {

    const hovered = target instanceof Element && container.contains(target)
      ? target.closest<HTMLElement>('[data-icon-menu-item]:not([data-disabled])')
      : null;
    const row = hovered ?? container.querySelector<HTMLElement>('[data-icon-menu-item][data-open]');
    const active = row?.offsetParent === container;
    if (active && row) {

      const { offsetTop: top, offsetHeight: height } = row;
      setHighlight((previous) => previous?.top === top && previous.height === height
        ? previous
        : { top, height });

    }
    setVisible(active);

  }

  function renderMenuItem(item: IconMenuItem<T>) {

    const children = item.children?.length ? item.children : undefined;
    const row = (
      <MenuItem
        key={item.id}
        id={item.id}
        data-icon-menu-item
        textValue={item.label}
        href={children ? undefined : item.href}
        isDisabled={item.disabled}
        onAction={children ? undefined : () => onAction?.(item.id)}
        className={cn(
          'relative flex min-h-(--control-height-md) cursor-pointer items-center gap-3 rounded-control px-3 py-2 text-sm text-primary outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand pressed:bg-secondary disabled:cursor-not-allowed disabled:text-disabled',
          (item.variant === 'destructive' || item.intent === 'danger') &&
            'text-error-primary hover:text-error-primary_hover focus:text-error-primary_hover',
        )}
      >
        <UiIcon name={item.icon} fill={item.selected ? 'currentColor' : 'none'} />
        <span className="min-w-0 flex-1 wrap-anywhere">{item.label}</span>
        {children && <UiIcon name="chevronRight" className="size-4 text-tertiary" />}
      </MenuItem>
    );

    return children ? (
      <SubmenuTrigger key={item.id}>
        {row}
        <Popover
          placement="end top"
          offset={6}
          className="ui-popover z-100 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-card border-control border-secondary bg-primary p-1 shadow-(--shadow-overlay)"
        >
          <IconMenuList label={item.label} items={children} onAction={onAction} />
        </Popover>
      </SubmenuTrigger>
    ) : row;

  }

  // Dynamic collections assign the item ID to the submenu branch. Explicit
  // children let React Aria generate a distinct key for the branch itself.
  const menuItems = items.map(renderMenuItem);

  return (
    <div
      className="relative isolate max-h-[min(24rem,60dvh)] min-w-48 overflow-y-auto"
      onFocus={(event) => moveHighlight(event.target, event.currentTarget)}
      onPointerMove={(event) => {

        if (event.pointerType === 'mouse') { moveHighlight(event.target, event.currentTarget); }

      }}
      onPointerLeave={(event) => moveHighlight(event.currentTarget.ownerDocument.activeElement, event.currentTarget)}
    >
      {highlight && (
        <span
          aria-hidden="true"
          className={cn(styles.highlight, 'pointer-events-none absolute inset-x-0 top-0 rounded-control bg-secondary_subtle')}
          data-visible={visible || undefined}
          style={{ height: highlight.height, translate: `0 ${highlight.top}px` }}
        />
      )}
      <Menu aria-label={label} className="outline-none">
        {menuItems}
      </Menu>
    </div>
  );

}
