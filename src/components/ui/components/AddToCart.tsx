'use client';

import { useLayoutEffect, useRef } from 'react';

import { cn } from '../lib/cn';
import { animateMotion, motionDuration } from '../lib/motionPreferences';
import type { AddToCartProps } from '../models/addToCartProps';
import { microInteractionStrings } from '@/strings';

import { AnimatedCounter } from './AnimatedCounter';
import { Button } from './Button';
import { UiIcon } from './UiIcon';
import styles from './AddToCart.module.css';

const copy = microInteractionStrings.addToCart;

export function AddToCart({
  quantity,
  onQuantityChange,
  maxQuantity = Infinity,
  label = copy.label,
  disabled = false,
  className,
}: AddToCartProps) {

  const rootRef = useRef<HTMLDivElement>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const decreaseRef = useRef<HTMLButtonElement>(null);
  const increaseRef = useRef<HTMLButtonElement>(null);
  const focusAfterChange = useRef(false);
  const isEmpty = quantity <= 0;
  const atLimit = quantity >= maxQuantity;
  const previous = useRef({ isEmpty, width: 0 });

  useLayoutEffect(() => {

    const root = rootRef.current;
    if (!root) { return; }
    const from = previous.current;
    const width = root.offsetWidth;
    previous.current = { isEmpty, width };
    if (from.isEmpty === isEmpty) { return; }

    if (focusAfterChange.current && !disabled) {

      const activeElement = root.ownerDocument.activeElement;
      if (activeElement === root.ownerDocument.body || root.contains(activeElement)) {

        const target = isEmpty ? addRef.current : atLimit ? decreaseRef.current : increaseRef.current;
        target?.focus({ preventScroll: true });

      }

    }
    focusAfterChange.current = false;

    const duration = motionDuration('--motion-duration-enter', root);
    if (!duration || !from.width) { return; }
    const easing = getComputedStyle(root).getPropertyValue('--motion-ease-out').trim();
    const animation = animateMotion(root, [{ width: `${from.width}px` }, { width: `${width}px` }], { duration, easing });
    const cleanup = () => animation?.cancel();
    return cleanup;

  }, [atLimit, disabled, isEmpty]);

  function changeQuantity(next: number, button: HTMLButtonElement) {

    focusAfterChange.current = (next <= 0) !== isEmpty && button.ownerDocument.activeElement === button;
    onQuantityChange(next);

  }

  function renderStepper() {

    return (
      <div className={styles.stepper}>
        <Button
          ref={decreaseRef}
          variant="ghost"
          className={styles.step}
          disabled={disabled}
          aria-label={copy.decreaseLabel}
          onClick={(event) => changeQuantity(Math.max(0, quantity - 1), event.currentTarget)}
        >
          <UiIcon name="minus" />
        </Button>
        <span aria-hidden="true" className={styles.quantity}>
          <AnimatedCounter value={quantity} />
        </span>
        <Button
          ref={increaseRef}
          variant="ghost"
          className={styles.step}
          disabled={disabled}
          aria-disabled={atLimit || undefined}
          aria-label={copy.increaseLabel}
          onClick={(event) => {

            if (!atLimit) { changeQuantity(Math.min(maxQuantity, quantity + 1), event.currentTarget); }

          }}
        >
          <UiIcon name="plus" />
        </Button>
      </div>
    );

  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={copy.quantityLabel}
      data-slot="add-to-cart"
      className={cn(styles.root, className)}
    >
      {isEmpty ? (
        <Button
          ref={addRef}
          className={styles.add}
          disabled={disabled || atLimit}
          onClick={(event) => changeQuantity(Math.min(maxQuantity, 1), event.currentTarget)}
        >
          <UiIcon name="bag" />
          {label}
        </Button>
      ) : renderStepper()}
      <span role="status" className="sr-only">{quantity}</span>
    </div>
  );

}
