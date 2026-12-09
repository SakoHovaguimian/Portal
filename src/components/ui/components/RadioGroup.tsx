'use client';

import { useLayoutEffect, useRef } from 'react';

import { cn } from '../lib/cn';
import { animateMotion, motionDuration } from '../lib/motionPreferences';
import type { RadioGroupProps } from '../models/radioGroupProps';

import styles from './RadioGroup.module.css';

export function RadioGroup({ children, legend, className, onChange, ...props }: RadioGroupProps) {

  const fieldset = useRef<HTMLFieldSetElement>(null);
  const previous = useRef<SVGElement | null>(null);
  const glide = useRef<Animation | null>(null);
  const frame = useRef(0);

  function moveIndicator() {

    const next = fieldset.current?.querySelector<SVGElement>('.ui-radio:checked + .ui-radio-dot') ?? null;
    const from = previous.current;
    if (from === next) { return; }
    previous.current = next;
    const previousPosition = from?.isConnected ? from.getBoundingClientRect() : null;
    glide.current?.cancel();
    if (!next || !previousPosition) { return; }
    const duration = motionDuration('--motion-duration-enter', fieldset.current ?? undefined);
    if (!duration) { return; }

    const destination = next.getBoundingClientRect();
    const x = previousPosition.x + (previousPosition.width - destination.width) / 2 - destination.x;
    const y = previousPosition.y + (previousPosition.height - destination.height) / 2 - destination.y;
    glide.current = animateMotion(next, [
      { transform: `translate(${x}px, ${y}px)` },
      { transform: 'translate(0, 0)' },
    ], {
      duration,
      easing: getComputedStyle(next).getPropertyValue('--motion-ease-spring').trim(),
    });

  }

  useLayoutEffect(moveIndicator);
  useLayoutEffect(() => {

    function cleanup() {

      cancelAnimationFrame(frame.current);
      glide.current?.cancel();

    }

    return cleanup;

  }, []);

  return (
    <fieldset
      {...props}
      ref={fieldset}
      role="radiogroup"
      className={cn(styles.group, className)}
      onChange={(event) => {

        onChange?.(event);
        // Native radio groups can change without a parent React render.
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(moveIndicator);

      }}
    >
      {legend && <legend>{legend}</legend>}
      {children}
    </fieldset>
  );

}
