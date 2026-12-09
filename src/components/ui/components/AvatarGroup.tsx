'use client';

import { useId, useState } from 'react';
import { Button, Dialog, DialogTrigger, Popover } from 'react-aria-components';

import { cn } from '../lib/cn';
import { useListMotion } from '../lib/useListMotion';
import type { AvatarGroupProps } from '../models/avatarGroupProps';
import { componentExpansionStrings as copy } from '@/strings';

import { Avatar } from './Avatar';
import styles from './AvatarGroup.module.css';

export function AvatarGroup({
  label,
  items,
  max = 4,
  size = 'md',
  overflow = 'popover',
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  className,
}: AvatarGroupProps) {

  const id = useId();
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const inlineOpen = overflow === 'inline' && (expanded ?? internalExpanded);
  const listRef = useListMotion<HTMLDivElement>();
  const limit = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 4;
  const visible = inlineOpen ? items : items.slice(0, limit);
  const hidden = items.slice(limit);
  const triggerClassName = cn('-ms-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-avatar outline-none hover:opacity-80 focus-visible:ring-2 focus-visible:ring-brand');
  const countClass = cn(
    'inline-flex items-center justify-center rounded-avatar bg-secondary text-xs font-semibold text-secondary ring-2 ring-primary',
    size === 'sm' ? 'size-8' : size === 'lg' ? 'size-16' : 'size-11',
  );

  function renderOverflow() {

    if (!(hidden.length > 0)) {
      return null;
    }

    if (overflow === 'inline') {

      return (
        <div data-motion-key="overflow">
          <Button
            aria-expanded={inlineOpen}
            aria-controls={id}
            aria-label={inlineOpen ? copy.avatar.showFewer : copy.avatar.showMore(hidden.length)}
            className={triggerClassName}
            onPress={() => {

              if (expanded === undefined) { setInternalExpanded(!inlineOpen); }
              onExpandedChange?.(!inlineOpen);

            }}
          >
            <span className={countClass} aria-hidden="true">
              {copy.avatar.overflow(inlineOpen ? -hidden.length : hidden.length)}
            </span>
          </Button>
        </div>
      );

    }

    function renderHiddenAvatar({ id, ...item }: (typeof hidden)[number]) {

      return (
        <li key={id} className="flex items-center gap-3">
          <Avatar {...item} size="sm" />
          <span className="text-sm wrap-anywhere text-secondary">
            {item.name}
          </span>
        </li>
      );

    }

    const hiddenAvatars = hidden.map(renderHiddenAvatar);

    return (
      <DialogTrigger>
        <Button
          aria-label={copy.avatar.showMore(hidden.length)}
          className={triggerClassName}
        >
          <span className={countClass} aria-hidden="true">
            {copy.avatar.overflow(hidden.length)}
          </span>
        </Button>
        <Popover
          offset={8}
          className="ui-popover z-100 max-w-[calc(100vw-1.5rem)] rounded-overlay border-control border-secondary bg-primary p-4 shadow-(--shadow-overlay)"
        >
          <Dialog
            aria-label={label}
            className="max-h-[min(20rem,60dvh)] overflow-y-auto outline-none"
          >
            <ul className="m-0 grid list-none gap-3 p-0">
              {hiddenAvatars}
            </ul>
          </Dialog>
        </Popover>
      </DialogTrigger>
    );

  }

  function renderVisibleAvatar({ id, ...item }: (typeof visible)[number], index: number) {

    return (
      <div key={id} data-motion-key={`avatar-${id}`} className={styles.item} title={item.name}>
        <Avatar {...item} size={size} className={cn('ring-2 ring-primary', index > 0 && '-ms-2')} />
      </div>
    );

  }

  const visibleAvatars = visible.map(renderVisibleAvatar);

  return (
    <div
      ref={listRef}
      id={id}
      role="group"
      aria-label={label}
      className={cn('relative flex flex-wrap items-center gap-y-2', className)}
    >
      {visibleAvatars}
      {renderOverflow()}
    </div>
  );

}
