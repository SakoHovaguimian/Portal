import type { ReactionPickerItem } from './reactionPickerItem';

export interface ReactionPickerProps<T extends string> {
  items: readonly ReactionPickerItem<T>[];
  onAction: (id: T) => void;
  value?: T | null;
  label?: string;
  disabled?: boolean;
  className?: string;
}
