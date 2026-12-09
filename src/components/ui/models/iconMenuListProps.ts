import type { IconMenuProps } from './iconMenuProps';

export type IconMenuListProps<T extends string> = Pick<
  IconMenuProps<T>,
  'label' | 'items' | 'onAction'
>;
