import type { WheelPickerOption } from './wheelPickerOption';

export interface WheelPickerProps<Value extends string | number = string> {
  label: string;
  options: readonly WheelPickerOption<Value>[];
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  describedBy?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
}
