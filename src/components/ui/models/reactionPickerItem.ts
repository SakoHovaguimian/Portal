import type { IconName } from './iconName';

export interface ReactionPickerItem<T extends string> {
  id: T;
  label: string;
  icon: IconName;
  symbol?: string;
  disabled?: boolean;
}
