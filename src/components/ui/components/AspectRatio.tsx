import type { CSSProperties } from 'react';

import { cn } from '../lib/cn';
import type { AspectRatioProps } from '../models/aspectRatioProps';

import styles from './AspectRatio.module.css';

export function AspectRatio({
  ratio = 1,
  animated = true,
  className,
  contentClassName,
  children,
  style,
  ...props
}: AspectRatioProps) {

  const validRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  const frameStyle = { ...style, '--ui-aspect-ratio': validRatio } as CSSProperties;
  return (
    <div
      {...props}
      className={cn(styles.frame, className)}
      style={frameStyle}
      data-animated={animated || undefined}
    >
      <div className={cn(styles.content, contentClassName)}>{children}</div>
    </div>
  );

}
