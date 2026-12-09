'use client';

import { useRef, useState } from 'react';

import { cn } from '../lib/cn';
import { useListMotion } from '../lib/useListMotion';
import type { ReorderUndo } from '../models/reorderUndo';
import type { ReorderableListProps } from '../models/reorderableListProps';
import { useReorderDrag } from '../useReorderDrag';
import { strings } from '@/strings';

import { Button } from './Button';
import { IconButton } from './IconButton';
import { ListGroup } from './ListRow';
import { UiIcon } from './UiIcon';

// Pointer handles support mouse, pen, and touch; arrows provide a keyboard alternative.
export function ReorderableList<T extends { id: string }>({
  items,
  variant = 'list',
  disabled,
  undo = false,
  label,
  handleLabel,
  upLabel,
  downLabel,
  onMove,
  renderItem,
}: ReorderableListProps<T>) {

  const skipMotion = useRef(false);
  const [lastMove, setLastMove] = useState<ReorderUndo>();
  const [announcement, setAnnouncement] = useState('');
  const listRef = useListMotion(skipMotion);
  const reorder = useReorderDrag(listRef, (id, targetId) => {

    skipMotion.current = true;
    move(id, targetId);

  });
  const copy = strings.ui.reorderableList;
  const canUndo = undo && lastMove?.order.length === items.length && items.every((item, index) => item.id === lastMove.order[index]);

  function move(id: string, targetId: string) {

    const from = items.findIndex((item) => item.id === id);
    const to = items.findIndex((item) => item.id === targetId);
    if (from === to || from < 0 || to < 0) { return; }
    if (undo) {

      const order = items.map((item) => item.id);
      order.splice(from, 1);
      order.splice(to, 0, id);
      setLastMove({ id, targetId: items[from + Math.sign(to - from)].id, order });

    }
    onMove(id, targetId);
    setAnnouncement(copy.movedMessage(to + 1, items.length));

  }

  function focusHandle(id: string) {

    // Moving a keyed row can blur its active control in Safari. Keep keyboard
    // focus on its handle, including when an arrow becomes disabled at an edge.
    requestAnimationFrame(() => {

      const rows = Array.from(listRef.current?.querySelectorAll<HTMLElement>(':scope > [data-motion-key]') ?? []);
      const row = rows.find((item) => item.dataset.motionKey === id);
      const handle = row?.querySelector<HTMLElement>('[data-reorder-handle]');
      if (handle && !handle.hasAttribute('disabled')) { handle.focus({ preventScroll: true }); }

    });

  }

  function moveAndFocus(id: string, targetId: string) {

    move(id, targetId);
    focusHandle(id);

  }

  function undoMove() {

    if (!lastMove || !canUndo || disabled || reorder.drag) { return; }
    const position = items.findIndex((item) => item.id === lastMove.targetId);
    onMove(lastMove.id, lastMove.targetId);
    setLastMove(undefined);
    setAnnouncement(copy.movedMessage(position + 1, items.length));
    focusHandle(lastMove.id);

  }

  function renderItemRow(item: (typeof items)[number], index: number) {

    return (
      <li
        key={item.id}
        data-motion-key={item.id}
        data-variant={variant}
        data-first={reorder.position(item.id, index) === 0 || undefined}
        data-last={
          reorder.position(item.id, index) === items.length - 1 || undefined
        }
        data-reordering={Boolean(reorder.drag) || undefined}
        data-dragging={reorder.drag?.id === item.id || undefined}
        className={cn(
          'ui-reorder-row relative',
          variant === 'cards' &&
              'rounded-card border-control border-secondary bg-primary',
        )}
        style={{ translate: `0 ${reorder.offset(item.id)}px` }}
      >
        {renderItem(
          item,
          index,
          <div className="flex shrink-0 gap-1">
            <IconButton
              variant="ghost"
              label={upLabel(item)}
              disabled={disabled || index === 0}
              onClick={() => moveAndFocus(item.id, items[index - 1].id)}
            >
              <UiIcon name="arrowUp" />
            </IconButton>
            <IconButton
              variant="ghost"
              label={downLabel(item)}
              disabled={disabled || index === items.length - 1}
              onClick={() => moveAndFocus(item.id, items[index + 1].id)}
            >
              <UiIcon name="arrowUp" className="rotate-180" />
            </IconButton>
          </div>,
          <IconButton
            variant="ghost"
            label={handleLabel(item)}
            data-reorder-handle
            disabled={disabled || items.length < 2}
            className="touch-none cursor-grab active:cursor-grabbing"
            onPointerDown={(event) => {

              if (disabled || event.button !== 0 || items.length < 2) { return; }
              event.preventDefault();
              event.currentTarget.focus();
              event.currentTarget.setPointerCapture(event.pointerId);
              reorder.start(item.id, event.clientY);

            }}
            onPointerMove={(event) => reorder.move(event.clientY)}
            onPointerUp={(event) => {

              if (!disabled) { reorder.drop(event.clientY); } else { reorder.cancel(); }

            }}
            onPointerCancel={reorder.cancel}
            onLostPointerCapture={reorder.cancel}
            onKeyDown={(event) => {

              if (event.key === 'Escape') { reorder.cancel(); }
              if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') { return; }
              event.preventDefault();
              const next = items[index + (event.key === 'ArrowUp' ? -1 : 1)];
              if (!disabled && next && !reorder.drag) { moveAndFocus(item.id, next.id); }

            }}
          >
            <UiIcon name="grip" />
          </IconButton>,
        )}
      </li>
    );

  }

  const itemRows = items.map(renderItemRow);

  return (
    <>
      <ListGroup
        ordered
        label={label}
        listRef={listRef}
        className={cn(
          'relative',
          variant === 'cards' && 'gap-4 divide-y-0 overflow-visible rounded-none border-0 bg-transparent',
        )}
      >
        {itemRows}
      </ListGroup>
      <p role="status" className="sr-only">{announcement}</p>
      {canUndo && (
        <div className="mt-2 flex justify-end">
          <Button variant="ghost" disabled={disabled || Boolean(reorder.drag)} onClick={undoMove}>
            <UiIcon name="undo" />
            {copy.undo}
          </Button>
        </div>
      )}
    </>
  );

}
