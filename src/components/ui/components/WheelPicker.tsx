'use client';

import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

import { cn } from '../lib/cn';
import { motionDuration, prefersReducedMotion } from '../lib/motionPreferences';
import { useInteractionAnimation } from '../lib/useInteractionAnimation';
import { usePointerDrag } from '../lib/usePointerDrag';
import type { WheelPickerProps } from '../models/wheelPickerProps';

import styles from './WheelPicker.module.css';

const visibleRows = 4;
const settleDelay = 115;

export function WheelPicker<Value extends string | number>({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  describedBy,
  name,
  disabled,
  className,
}: WheelPickerProps<Value>) {

  const [internal, setInternal] = useState(defaultValue);
  const [movement, setMovement] = useState<{ position: number; from: number; to?: number }>();
  const wheel = useRef<HTMLDivElement>(null);
  const dragStart = useRef({ position: 0, index: 0 });
  const wheelPosition = useRef<number | null>(null);
  const wheelTimer = useRef(0);
  const { run, stop } = useInteractionAnimation();
  const selected = value ?? internal;
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === selected));
  const option = options[selectedIndex];
  const maxIndex = Math.max(0, options.length - 1);
  const unavailable = disabled || !options.length;
  const position = !unavailable && movement && (movement.from === selectedIndex || movement.to === selectedIndex)
    ? bound(movement.position)
    : selectedIndex;

  function bound(index: number) {
    return Math.min(maxIndex, Math.max(0, index));
  }

  function rowHeight() {
    return (wheel.current?.clientHeight || 220) / 5;
  }

  function clearScroll() {

    window.clearTimeout(wheelTimer.current);
    wheelPosition.current = null;

  }

  function settle(index: number, from: number) {

    const target = bound(Math.round(index));
    const next = options[target];
    if (next && target !== selectedIndex) {

      if (value === undefined) { setInternal(next.value); }
      onValueChange?.(next.value);

    }

    const duration = motionDuration('--motion-duration-enter', wheel.current ?? undefined);
    if (!duration || Math.abs(from - target) < 0.01) {

      stop();
      setMovement(undefined);
      return;

    }
    setMovement({ position: from, from: selectedIndex, to: target });
    run((elapsed) => {

      const progress = prefersReducedMotion() ? 1 : Math.min(1, elapsed / duration);
      const remaining = (1 - progress) ** 4;
      setMovement(progress < 1 ? {
        position: target + (from - target) * remaining,
        from: selectedIndex,
        to: target,
      } : undefined);
      return progress < 1;

    });

  }

  const finishScroll = useEffectEvent(() => {

    const from = wheelPosition.current;
    clearScroll();
    if (from !== null) { settle(from, from); }

  });

  const scroll = useEffectEvent((event: WheelEvent) => {

    if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) { return; }
    const step = event.deltaMode === 1 ? 0.5 : event.deltaMode === 2 ? 4 : 1 / rowHeight();
    const from = wheelPosition.current ?? position;
    const next = bound(from + event.deltaY * step);
    // At either end of the wheel, let outward scrolling continue the page.
    if (from === next) { return; }
    event.preventDefault();
    stop();
    wheelPosition.current = next;
    setMovement({ position: next, from: selectedIndex });
    window.clearTimeout(wheelTimer.current);
    wheelTimer.current = window.setTimeout(finishScroll, settleDelay);

  });

  useEffect(() => {

    const element = wheel.current;
    if (!element || unavailable) { return; }

    function onWheel(event: WheelEvent) {
      scroll(event);
    }

    const cleanup = () => {

      clearScroll();
      element.removeEventListener('wheel', onWheel);

    };

    element.addEventListener('wheel', onWheel, { passive: false });
    return cleanup;

  }, [unavailable]);

  const drag = usePointerDrag<HTMLDivElement>({
    disabled: unavailable,
    onStart(event) {

      clearScroll();
      stop();
      const row = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-wheel-row]') : null;
      dragStart.current = { position, index: row ? Number(row.dataset.wheelRow) : Math.round(position) };
      event.currentTarget.focus({ preventScroll: true });

    },
    onMove(_, { dy }) {
      setMovement({ position: bound(dragStart.current.position - dy / rowHeight()), from: selectedIndex });
    },
    onEnd(_, { dy, velocityY }, canceled) {

      if (canceled) {

        setMovement(undefined);
        return;

      }
      const from = bound(dragStart.current.position - dy / rowHeight());
      const carry = prefersReducedMotion() ? 0 : Math.max(-4, Math.min(4, -velocityY * 3));
      settle(Math.abs(dy) < 5 ? dragStart.current.index : from + carry, from);

    },
  });

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {

    if (unavailable) { return; }
    const targets: Record<string, number> = {
      ArrowUp: selectedIndex + 1,
      ArrowDown: selectedIndex - 1,
      PageUp: selectedIndex + visibleRows,
      PageDown: selectedIndex - visibleRows,
      Home: 0,
      End: maxIndex,
    };
    const target = targets[event.key];
    if (typeof target !== 'number' || event.altKey || event.ctrlKey || event.metaKey) { return; }
    event.preventDefault();
    clearScroll();
    settle(target, position);

  }

  function renderRows() {

    const first = Math.max(0, Math.floor(position) - visibleRows);
    const last = Math.min(options.length, Math.ceil(position) + visibleRows + 1);
    const rows = options.slice(first, last).map((row, index) => {

      const offset = first + index - position;
      return (
        <div
          key={row.value}
          className={styles.row}
          data-wheel-row={first + index}
          data-current={Math.abs(offset) <= 0.5 || undefined}
          style={{
            '--wheel-angle': `${offset * -17}deg`,
            '--wheel-weight': Math.max(0, 1 - Math.abs(offset) * 0.24),
          } as CSSProperties}
        >
          {row.label}
        </div>
      );

    });

    return <div className={styles.drum} aria-hidden="true">{rows}</div>;

  }

  return (
    <div className={cn('grid min-w-0 gap-2', className)}>
      <span className="text-sm font-medium text-secondary" aria-hidden="true">{label}</span>
      <div
        {...drag}
        ref={wheel}
        role="spinbutton"
        tabIndex={unavailable ? -1 : 0}
        aria-label={label}
        aria-describedby={describedBy}
        aria-disabled={unavailable || undefined}
        aria-valuemin={options.length ? 1 : undefined}
        aria-valuemax={options.length || undefined}
        aria-valuenow={options.length ? selectedIndex + 1 : undefined}
        aria-valuetext={option?.label}
        className={cn(styles.wheel, 'rounded-card border-control border-secondary bg-primary shadow-(--shadow-control) outline-none focus-visible:ring-2 focus-visible:ring-brand')}
        onKeyDown={onKeyDown}
      >
        <div className={styles.band} aria-hidden="true" />
        {renderRows()}
      </div>
      {name && option && <input type="hidden" name={name} value={option.value} disabled={unavailable} />}
    </div>
  );

}
