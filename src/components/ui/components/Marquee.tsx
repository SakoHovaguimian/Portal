'use client';

import { useId, useState } from 'react';
import type { CSSProperties } from 'react';

import { cn } from '../lib/cn';
import type { MarqueeProps } from '../models/marqueeProps';
import { collectionMotionStrings } from '@/strings';

import { IconButton } from './IconButton';
import styles from './Marquee.module.css';
import { UiIcon } from './UiIcon';

const copy = collectionMotionStrings.marquee;

export function Marquee({
  children,
  label,
  direction = 'left',
  speed = 30,
  pauseOnHover = true,
  gap = 'calc(var(--spacing) * 4)',
  fade = true,
  className,
}: MarqueeProps) {

  const [paused, setPaused] = useState(false);
  const id = useId();
  const duration = Number.isFinite(speed) && speed > 0 ? speed : 30;
  const style = { '--ui-marquee-duration': `${duration}s`, '--ui-marquee-gap': gap } as CSSProperties;
  return (
    <div className={cn(styles.root, className)} style={style} data-direction={direction}>
      <div
        id={id}
        role="group"
        aria-label={label}
        className={styles.viewport}
        data-fade={fade || undefined}
        data-paused={paused || undefined}
        data-hover-pause={pauseOnHover || undefined}
      >
        <div className={styles.track}>{children}</div>
        <div className={styles.track} aria-hidden="true" inert>{children}</div>
      </div>
      <IconButton
        label={paused ? copy.resumeAction : copy.pauseAction}
        aria-controls={id}
        variant="ghost"
        className={styles.toggle}
        onClick={() => setPaused(!paused)}
      >
        <UiIcon name={paused ? 'play' : 'pause'} className="size-4" />
      </IconButton>
    </div>
  );

}
