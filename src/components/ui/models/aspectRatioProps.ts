import type { HTMLAttributes, ReactNode } from 'react';

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  ratio?: number;
  animated?: boolean;
  contentClassName?: string;
  children?: ReactNode;
}
