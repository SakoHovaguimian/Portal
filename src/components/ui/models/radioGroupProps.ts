import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type RadioGroupProps = ComponentPropsWithoutRef<'fieldset'> & {
  legend?: ReactNode;
};
