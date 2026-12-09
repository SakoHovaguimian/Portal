'use client';

import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { Button as AriaButton, Dialog, DialogTrigger, Popover, Toolbar } from 'react-aria-components';

import { buttonClassName } from '../lib/buttonStyles';
import { cn } from '../lib/cn';
import { playReactionFlight } from '../lib/playReactionFlight';
import type { ReactionPickerItem } from '../models/reactionPickerItem';
import type { ReactionPickerProps } from '../models/reactionPickerProps';
import { microInteractionStrings } from '@/strings';

import { UiIcon } from './UiIcon';
import styles from './ReactionPicker.module.css';

const copy = microInteractionStrings.reaction;

export function ReactionPicker<T extends string>({
  items,
  onAction,
  value,
  label = copy.label,
  disabled = false,
  className,
}: ReactionPickerProps<T>) {

  const trigger = useRef<HTMLButtonElement>(null);
  const selected = items.find((item) => item.id === value);
  const activeIndex = items.findIndex((item) => !item.disabled && item.id === value);
  const firstEnabled = activeIndex >= 0 ? activeIndex : items.findIndex((item) => !item.disabled);
  const trayStyle = { '--reaction-columns': Math.max(1, Math.min(5, items.length)) } as CSSProperties;

  function renderGlyph(item?: ReactionPickerItem<T>) {

    return (
      <span className={styles.glyph} data-reaction-glyph aria-hidden="true">
        {item?.symbol ?? <UiIcon name={item?.icon ?? 'smile'} />}
      </span>
    );

  }

  function renderChoice(item: ReactionPickerItem<T>, index: number, close: () => void) {

    return (
      <AriaButton
        key={item.id}
        autoFocus={index === firstEnabled}
        isDisabled={item.disabled}
        aria-label={item.label}
        aria-pressed={value !== undefined ? item === selected : undefined}
        onPress={(event) => {

          close();
          onAction(item.id);
          if (trigger.current) { playReactionFlight(event.target, trigger.current, styles.flight); }

        }}
        className={styles.choice}
      >
        <span className={styles.choiceContent} aria-hidden="true">
          {renderGlyph(item)}
          <span className={styles.choiceLabel} title={item.label}>{item.label}</span>
        </span>
      </AriaButton>
    );

  }

  function renderTray(close: () => void) {

    const choices = items.map((item, index) => renderChoice(item, index, close));
    return <Toolbar aria-label={label} className={styles.tray}>{choices}</Toolbar>;

  }

  return (
    <DialogTrigger>
      <AriaButton
        ref={trigger}
        aria-label={selected ? copy.selectedLabel(selected.label) : label}
        isDisabled={disabled || firstEnabled < 0}
        data-slot="reaction-picker"
        className={buttonClassName('ghost', cn('p-0', styles.trigger, className))}
      >
        {renderGlyph(selected)}
      </AriaButton>
      <Popover
        placement="top"
        offset={8}
        containerPadding={12}
        style={trayStyle}
        className={cn('ui-popover z-100 rounded-control border-control border-secondary bg-primary shadow-(--shadow-overlay)', styles.popover)}
      >
        <Dialog aria-label={label} className="outline-none">
          {({ close }) => renderTray(close)}
        </Dialog>
      </Popover>
    </DialogTrigger>
  );

}
