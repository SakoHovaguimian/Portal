'use client';

import { useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';

import { cn } from '../lib/cn';
import { animateMotion, motionDuration } from '../lib/motionPreferences';
import { playReactionParticles } from '../lib/playReactionParticles';
import type { ClapButtonProps } from '../models/clapButtonProps';
import { microInteractionStrings } from '@/strings';

import { AnimatedCounter } from './AnimatedCounter';
import { Button } from './Button';
import { UiIcon } from './UiIcon';
import styles from './ClapButton.module.css';

const copy = microInteractionStrings.clap;
const holdDelayMs = 375;
const repeatMs = 150;
const streakHoldMs = 1100;
const clapFrames = [
  { transform: 'translateY(2px) rotate(-16deg) scale(0.82)' },
  { transform: 'translateY(-2px) rotate(10deg) scale(1.24)', offset: 0.42 },
  { transform: 'none' },
];
const limitFrames = [
  { transform: 'none' },
  { transform: 'rotate(-10deg)', offset: 0.25 },
  { transform: 'rotate(10deg)', offset: 0.6 },
  { transform: 'none' },
];

export function ClapButton({
  count,
  claps,
  onClap,
  maxClaps = 50,
  label = copy.label,
  disabled = false,
  className,
}: ClapButtonProps) {

  const id = useId();
  const icon = useRef<HTMLSpanElement>(null);
  const particleLayer = useRef<HTMLSpanElement>(null);
  const feedback = useRef<(() => void) | undefined>(undefined);
  const streakTimer = useRef<number | undefined>(undefined);
  const press = useRef(false);
  const [holding, setHolding] = useState(false);
  const [streak, setStreak] = useState(0);
  const [showLimit, setShowLimit] = useState(false);
  const atLimit = claps >= maxClaps;

  function performClap() {

    if (disabled) { return; }
    feedback.current?.();
    if (atLimit) {
      setShowLimit(true);
    } else {

      onClap();
      setStreak((current) => current + 1);

    }
    window.clearTimeout(streakTimer.current);
    streakTimer.current = window.setTimeout(() => {

      setShowLimit(false);
      setStreak(0);

    }, streakHoldMs);
    const target = icon.current;
    const layer = particleLayer.current;
    if (!target || !layer) { return; }
    const duration = motionDuration('--motion-duration-base', target);
    if (!duration) { return; }
    const easing = getComputedStyle(target).getPropertyValue('--motion-ease-out').trim();
    const movement = animateMotion(target, atLimit ? limitFrames : clapFrames, { duration, easing });
    const clearParticles = atLimit ? undefined : playReactionParticles(layer, duration, easing);
    feedback.current = () => {

      movement?.cancel();
      clearParticles?.();

    };

  }

  const repeat = useEffectEvent(() => {

    if (!atLimit && !disabled) { performClap(); }

  });

  useEffect(() => {

    if (!holding || disabled || atLimit) { return; }
    const endHold = () => setHolding(false);
    window.addEventListener('blur', endHold);
    let interval: number | undefined;
    const timer = window.setTimeout(() => {

      press.current = true;
      repeat();
      interval = window.setInterval(repeat, repeatMs);

    }, holdDelayMs);

    const stop = () => {

      window.clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener('blur', endHold);

    };

    return stop;

  }, [atLimit, disabled, holding]);

  useEffect(() => {

    const cleanup = () => {

      window.clearTimeout(streakTimer.current);
      feedback.current?.();

    };

    return cleanup;

  }, []);

  function hold(event: PointerEvent<HTMLButtonElement>) {

    if (disabled || !event.isPrimary || event.button !== 0) { return; }
    press.current = false;
    if (atLimit) { return; }
    event.currentTarget.setPointerCapture(event.pointerId);
    setHolding(true);

  }

  function release() {
    setHolding(false);
  }

  return (
    <Button
      variant="secondary"
      className={cn(styles.button, className)}
      disabled={disabled}
      aria-labelledby={`${id}-label ${id}-count`}
      aria-describedby={atLimit ? `${id}-limit` : undefined}
      onPointerDown={hold}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onBlur={release}
      onContextMenu={(event) => {

        if (holding) { event.preventDefault(); }

      }}
      onClick={(event) => {

        if (event.detail > 0 && press.current) {

          press.current = false;
          return;

        }
        performClap();

      }}
    >
      <span ref={icon} className={styles.icon} aria-hidden="true"><UiIcon name="clap" /></span>
      <span ref={particleLayer} className={styles.particles} aria-hidden="true" />
      <span id={`${id}-label`}>{label}</span>
      <span id={`${id}-count`} className="sr-only">{copy.countLabel(count)}</span>
      {atLimit && <span id={`${id}-limit`} className="sr-only">{copy.limitStatus}</span>}
      <AnimatedCounter value={count} aria-hidden="true" className="text-xs text-secondary" />
      {(showLimit || streak > 0) && (
        <span key={showLimit ? 'limit' : streak} aria-hidden="true" className={styles.streak}>
          {showLimit ? copy.limitStatus : copy.streakLabel(streak)}
        </span>
      )}
    </Button>
  );

}
