import { useContext } from 'react';
import { ColorPickerStateContext, parseColor } from 'react-aria-components';

import type { ColorPickerPresetsProps } from '../models/colorPickerPresetsProps';
import { strings } from '@/strings';

import { ColorSelector } from './ColorSelector';

export function ColorPickerPresets({ options }: ColorPickerPresetsProps) {

  const picker = useContext(ColorPickerStateContext);
  const current = picker?.color.toString('hexa');
  const value = options.find((option) => parseColor(option.color).toString('hexa') === current)?.value ?? '';

  return (
    <ColorSelector
      label={strings.ui.colorInput.presetColors}
      value={value}
      options={options}
      onValueChange={(next) => {

        const selected = options.find((option) => option.value === next);
        if (selected) { picker?.setColor(parseColor(selected.color)); }

      }}
    />
  );

}
