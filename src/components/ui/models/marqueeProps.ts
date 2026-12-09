import type { ReactNode } from 'react';

export interface MarqueeProps {
  children: ReactNode;
  label: string;
  direction?: 'right' | 'left' | 'up' | 'down';
  speed?: number;
  pauseOnHover?: boolean;
  gap?: string;
  fade?: boolean;
  className?: string;
}
