import type { ComponentPropsWithoutRef } from 'react';

import type { ColorSelectorOption } from './colorSelectorOption';

export type ColorInputProps = Pick<
  ComponentPropsWithoutRef<'button'>,
  'id' | 'disabled' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'
> & {
  label: string;
  value: string;
  onChange: (value: string) => void;
  allowOpacity?: boolean;
  presets?: readonly ColorSelectorOption[];
};
