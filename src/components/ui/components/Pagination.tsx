'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';

import { cn } from '../lib/cn';
import { paginationItems } from '../lib/paginationItems';
import type { PaginationItem } from '../models/paginationItem';
import type { PaginationProps } from '../models/paginationProps';
import { collectionMotionStrings, strings } from '@/strings';

import styles from './Pagination.module.css';
import { UiIcon } from './UiIcon';

const copy = collectionMotionStrings.pagination;

function boundedInteger(value: number, minimum: number, maximum: number) {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, Math.floor(value))) : minimum;
}

export function Pagination({
  totalPages,
  page,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  boundaries = 1,
  jump = 5,
  getHref,
  label = copy.title,
  disabled = false,
  className,
}: PaginationProps) {

  const [internalPage, setInternalPage] = useState(defaultPage);
  const list = useRef<HTMLOListElement>(null);
  const focusedControl = useRef<HTMLElement | null>(null);
  const total = boundedInteger(totalPages, 0, Number.MAX_SAFE_INTEGER);
  const current = boundedInteger(page ?? internalPage, 1, Math.max(1, total));

  useLayoutEffect(() => {

    const previous = focusedControl.current;
    focusedControl.current = null;
    if (!previous || previous.isConnected || document.activeElement !== document.body) { return; }
    list.current?.querySelector<HTMLElement>('[aria-current="page"]')?.focus({ preventScroll: true });

  }, [current]);

  if (total < 2) { return null; }
  const items = paginationItems(current, total, boundedInteger(siblings, 0, Math.min(10, total)), boundedInteger(boundaries, 1, Math.min(10, total)));
  const jumpSize = boundedInteger(jump, 1, total);
  const markerStyle = { '--pagination-index': items.indexOf(current) } as CSSProperties;
  const summary = copy.positionLabel(current, total);

  function activate(target: number, event: MouseEvent<HTMLElement>) {

    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) { return; }
    if (target === current || onPageChange) { event.preventDefault(); }
    if (target === current) { return; }
    if (event.currentTarget === document.activeElement) { focusedControl.current = event.currentTarget; }
    if (page === undefined) { setInternalPage(target); }
    onPageChange?.(target);

  }

  function renderControl(target: number, name: string, content: ReactNode, className?: string, currentPage = false) {

    const unavailable = disabled || target < 1 || target > total;
    const href = unavailable ? undefined : getHref?.(target);
    const controlProps = {
      'aria-label': name,
      'aria-current': currentPage ? 'page' : undefined,
      className: cn(styles.control, className),
    } as const;
    if (href) {

      return (
        <a {...controlProps} href={href} onClick={(event) => activate(target, event)}>
          {content}
        </a>
      );

    }
    return (
      <button
        {...controlProps}
        type="button"
        aria-disabled={unavailable || undefined}
        disabled={disabled}
        onClick={(event) => {

          if (!unavailable) { activate(target, event); }

        }}
      >
        {content}
      </button>
    );

  }

  function renderPageItem(item: PaginationItem) {

    if (typeof item === 'number') {

      return (
        <li key={item} className={styles.page}>
          {renderControl(item, copy.pageLabel(item), <span className={styles.number}>{item}</span>, undefined, item === current)}
        </li>
      );

    }
    const back = item.direction === 'back';
    const target = boundedInteger(current + (back ? -jumpSize : jumpSize), item.first, item.last);
    const distance = Math.abs(target - current);
    const name = back ? copy.jumpBackLabel(distance) : copy.jumpForwardLabel(distance);
    return (
      <li key={item.direction} className={styles.page}>
        {renderControl(target, name, <UiIcon name={back ? 'chevronsLeft' : 'chevronsRight'} className="size-4 rtl:rotate-180" />, styles.jump)}
      </li>
    );

  }

  function renderDirection(previous: boolean) {

    const name = previous ? strings.directory.previousPage : strings.directory.nextPage;
    const content = (
      <>
        <UiIcon name={previous ? 'chevronLeft' : 'chevronRight'} className="size-4 rtl:rotate-180" />
        <span className={styles.directionLabel}>{name}</span>
      </>
    );
    const directionClass = cn(styles.direction, previous ? styles.previous : styles.next);
    return renderControl(current + (previous ? -1 : 1), name, content, directionClass);

  }

  return (
    <nav aria-label={label} className={cn(styles.container, className)}>
      <div className={styles.layout}>
        {renderDirection(true)}
        <ol ref={list} className={styles.pages} style={markerStyle}>
          {items.map(renderPageItem)}
        </ol>
        {renderDirection(false)}
        <p className={styles.summary} role="status" aria-atomic="true">{summary}</p>
      </div>
    </nav>
  );

}
