'use client';

import {
  Button as AriaButton,
  ColorArea,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorThumb,
  Dialog,
  DialogTrigger,
  Popover,
  SliderTrack,
  type ColorPickerRenderProps,
} from 'react-aria-components';

import { cn } from '../lib/cn';
import type { ColorInputProps } from '../models/colorInputProps';
import { strings } from '@/strings';

import styles from './ColorInput.module.css';
import { ColorPickerPresets } from './ColorPickerPresets';
import { ColorPickerValueField } from './ColorPickerValueField';
import { UiIcon } from './UiIcon';

export function ColorInput({
  label,
  value,
  onChange,
  disabled,
  allowOpacity = false,
  presets,
  ...props
}: ColorInputProps) {

  const copy = strings.ui.colorInput;

  function formatColor(color: ColorPickerRenderProps['color']) {
    return color.toString(allowOpacity && color.getChannelValue('alpha') < 1 ? 'hexa' : 'hex');
  }

  function renderSlider(channel: 'hue' | 'alpha', label: string) {

    return (
      <ColorSlider
        aria-label={label}
        colorSpace="hsb"
        channel={channel}
        className="flex min-h-(--control-height-md) items-center"
      >
        <SliderTrack className="h-4 w-full rounded-full border-control border-secondary">
          <ColorThumb className="top-1/2 size-5 rounded-full border-2 border-primary shadow-xs data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-brand" />
        </SliderTrack>
      </ColorSlider>
    );

  }

  return (
    <DialogTrigger>
      <AriaButton
        aria-label={label}
        {...props}
        isDisabled={disabled}
        className="ui-input shadow-(--shadow-control) flex min-h-(--control-height-lg) w-full min-w-0 cursor-pointer items-center gap-3 rounded-control border-control border-control-border bg-primary px-4 py-2.5 text-left text-sm text-primary outline-none hover:border-primary focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/12 aria-invalid:border-error aria-invalid:focus-visible:ring-error/12 disabled:cursor-not-allowed disabled:border-secondary disabled:bg-disabled_subtle disabled:text-disabled"
      >
        {value ? (
          <ColorSwatch
            color={value}
            className="size-5 shrink-0 rounded border-control border-secondary"
          />
        ) : (
          <span className="size-5 shrink-0 rounded border-control border-secondary bg-secondary_subtle" />
        )}
        <span className="min-w-0 flex-1 font-mono wrap-anywhere">
          {value || copy.choose}
        </span>
        <UiIcon name="chevronDown" className="size-4 text-tertiary" />
      </AriaButton>
      <Popover
        offset={6}
        className="ui-popover z-100 max-h-[min(30rem,var(--available-height))] w-72 max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-overlay border-control border-secondary bg-primary p-4 shadow-(--shadow-overlay)"
      >
        <Dialog aria-label={label} className="outline-none">
          {({ close }) => (
            <ColorPicker
              defaultValue={value || undefined}
              onChange={(color) => onChange(formatColor(color))}
            >
              {({ color }) => (
                <div className="grid gap-4">
                  <ColorArea
                    aria-label={copy.saturationBrightness}
                    colorSpace="hsb"
                    xChannel="saturation"
                    yChannel="brightness"
                    className={cn(styles.colorArea, 'h-44 w-full rounded-control border-control border-secondary')}
                  >
                    <ColorThumb className="size-5 rounded-full border-2 border-primary shadow-xs data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-brand" />
                  </ColorArea>
                  {renderSlider('hue', copy.hue)}
                  {allowOpacity && renderSlider('alpha', copy.opacity)}
                  {presets?.length ? <ColorPickerPresets options={presets} /> : null}
                  <ColorPickerValueField
                    allowOpacity={allowOpacity}
                    value={formatColor(color)}
                    onDone={() => {

                      onChange(formatColor(color));
                      close();

                    }}
                  />
                </div>
              )}
            </ColorPicker>
          )}
        </Dialog>
      </Popover>
    </DialogTrigger>
  );

}
