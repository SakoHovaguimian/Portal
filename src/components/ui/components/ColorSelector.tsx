'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Radio, RadioGroup } from 'react-aria-components';

import { cn } from '../lib/cn';
import type { ColorSelectorOption } from '../models/colorSelectorOption';
import type { ColorSelectorProps } from '../models/colorSelectorProps';

import styles from './ColorSelector.module.css';

export function ColorSelector({
  className,
  disabled,
  label,
  onValueChange,
  options,
  value,
}: ColorSelectorProps) {

  const group = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ left: number; top: number }>();

  useLayoutEffect(() => {

    const node = group.current;
    if (!node) { return; }
    const measure = () => {

      const selected = node.querySelector<HTMLElement>('[data-selected]');
      if (!selected) {

        setPosition(undefined);
        return;

      }
      const { offsetLeft: left, offsetTop: top } = selected;
      setPosition((previous) => previous?.left === left && previous.top === top
        ? previous
        : { left, top });

    };
    measure();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    observer?.observe(node);
    const cleanup = () => observer?.disconnect();
    return cleanup;

  }, [options, value]);

  function renderSwatch(option: ColorSelectorOption) {

    return (
      <Radio
        key={option.value}
        value={option.value}
        isDisabled={option.disabled}
        className="relative grid size-(--control-height-md) shrink-0 cursor-pointer place-items-center rounded-full outline-none data-disabled:cursor-not-allowed data-disabled:opacity-60 data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-brand"
      >
        <span className="sr-only">{option.label}</span>
        <span aria-hidden="true" title={option.label} className="size-6 rounded-full border-control border-control-border" style={{ backgroundColor: option.color }} />
      </Radio>
    );

  }

  const swatches = options.map(renderSwatch);

  return (
    <RadioGroup
      ref={group}
      aria-label={label}
      orientation="horizontal"
      isDisabled={disabled}
      value={value}
      onChange={onValueChange}
      className={cn('relative flex flex-wrap items-center gap-1', className)}
    >
      {position && (
        <span
          aria-hidden="true"
          className={cn(styles.ring, 'pointer-events-none absolute top-0 left-0 z-1 size-(--control-height-md) rounded-full border-2 border-brand')}
          style={{ translate: `${position.left}px ${position.top}px` }}
        />
      )}
      {swatches}
    </RadioGroup>
  );

}
