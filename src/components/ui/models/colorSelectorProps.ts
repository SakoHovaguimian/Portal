import type { ColorSelectorOption } from './colorSelectorOption';

export interface ColorSelectorProps {
  label: string;
  value: string;
  options: readonly ColorSelectorOption[];
  onValueChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}
