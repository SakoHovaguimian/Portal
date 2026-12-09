'use client';

import { Button, MenuTrigger, Popover, RouterProvider } from 'react-aria-components';

import { buttonClassName } from '../lib/buttonStyles';
import { cn } from '../lib/cn';
import type { IconMenuProps } from '../models/iconMenuProps';
import { useGuardedNavigate } from '@/providers/useGuardedNavigate';

import { IconMenuList } from './IconMenuList';
import { UiIcon } from './UiIcon';

export function IconMenu<T extends string>({
  label,
  triggerLabel,
  icon = 'moreVertical',
  items,
  disabled = false,
  className,
  onAction,
}: IconMenuProps<T>) {

  const navigate = useGuardedNavigate();

  return (
    <RouterProvider
      navigate={(href) => {
        void navigate(href);
      }}
    >
      <MenuTrigger>
        <span
          title={label}
          className={cn('relative z-20 inline-flex shrink-0', className)}
        >
          <Button
            aria-label={label}
            isDisabled={disabled}
            className={buttonClassName(
              'ghost',
              'min-h-(--control-height-md) min-w-11 gap-1 px-2',
            )}
          >
            <UiIcon
              name={icon}
              strokeWidth={icon === 'moreVertical' ? 3.5 : undefined}
            />
            {triggerLabel && <span>{triggerLabel}</span>}
            {icon !== 'moreVertical' && (
              <UiIcon name="chevronDown" className="size-3" />
            )}
          </Button>
        </span>
        <Popover
          placement={icon === 'moreVertical' ? 'bottom end' : 'bottom start'}
          offset={6}
          className="ui-popover z-100 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-card border-control border-secondary bg-primary p-1 shadow-(--shadow-overlay)"
        >
          <IconMenuList label={label} items={items} onAction={onAction} />
        </Popover>
      </MenuTrigger>
    </RouterProvider>
  );

}
