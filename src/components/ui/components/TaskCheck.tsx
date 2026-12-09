'use client';

import { cn } from '../lib/cn';
import type { TaskCheckProps } from '../models/taskCheckProps';

import { Checkbox } from './Checkbox';
import styles from './TaskCheck.module.css';

export function TaskCheck({ label, className, ...props }: TaskCheckProps) {

  return (
    <Checkbox
      {...props}
      className={cn(styles.task, className)}
      label={<span className={styles.label}>{label}</span>}
    />
  );

}
