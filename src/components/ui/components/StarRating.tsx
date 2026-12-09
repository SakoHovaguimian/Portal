'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';

import { animateStarRating } from '../lib/animateStarRating';
import type { StarRatingProps } from '../models/starRatingProps';

import styles from './StarRating.module.css';
import { UiIcon } from './UiIcon';

export function StarRating({
  value,
  onValueChange,
  onSelectedClick,
  label,
  valueLabel,
  getOptionLabel,
  describedBy,
  disabled = false,
  busy = false,
}: StarRatingProps) {

  const name = useId();
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const preview = disabled ? value : (hovered ?? focused ?? value);
  const choices = useRef<HTMLDivElement>(null);
  const previousValue = useRef(value);

  useLayoutEffect(() => {

    const previous = previousValue.current;
    previousValue.current = value;
    if (disabled || previous === value || !choices.current) { return; }
    return animateStarRating(choices.current, previous ?? 0, value ?? 0);

  }, [disabled, value]);

  function renderRatingOption(option: number) {

    return (
      <label
        key={option}
        className={styles.choice}
        data-filled={option <= (preview ?? 0) || undefined}
        onPointerEnter={(event) => {

          if (!disabled && event.pointerType !== 'touch') { setHovered(option); }

        }}
      >
        <input
          type="radio"
          className={styles.input}
          name={name}
          value={option}
          checked={value === option}
          aria-label={getOptionLabel(option)}
          aria-describedby={describedBy}
          aria-disabled={busy || undefined}
          onClick={(event) => {

            if (busy) { event.preventDefault(); } else if (!disabled && value === option) { onSelectedClick?.(); }

          }}
          onKeyDown={(event) => {

            if (
              busy &&
                    [
                      'ArrowUp',
                      'ArrowDown',
                      'ArrowLeft',
                      'ArrowRight',
                      ' ',
                    ].includes(event.key)
            ) { event.preventDefault(); }

          }}
          onFocus={() => setFocused(option)}
          onChange={() => {

            if (!disabled && !busy) { onValueChange(option); }

          }}
        />
        <span className={styles.surface} aria-hidden="true">
          <UiIcon name="star" className={styles.star} data-rating-star="" />
          <span className={styles.sparks} data-rating-sparks="" />
        </span>
      </label>
    );

  }

  const ratingOptions = [1, 2, 3, 4, 5].map(renderRatingOption);

  return (
    <fieldset
      disabled={disabled}
      aria-busy={busy}
      aria-describedby={describedBy}
      className={styles.rating}
    >
      <legend className="mb-2 text-sm font-semibold text-primary">
        {label}
      </legend>
      <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
        <div
          ref={choices}
          className={styles.choices}
          onPointerLeave={() => setHovered(null)}
          onBlurCapture={(event) => {

            if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(null); }

          }}
        >
          {ratingOptions}
        </div>
        <span
          className="min-w-24 text-sm font-semibold text-rating-active"
          aria-hidden="true"
        >
          {valueLabel}
        </span>
      </div>
    </fieldset>
  );

}
