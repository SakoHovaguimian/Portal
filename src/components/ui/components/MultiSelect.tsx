'use client';

import { useState } from 'react';
import { useFilter, useObjectRef } from 'react-aria';
import {
  Button as AriaButton,
  ListBox,
  ListBoxItem,
  Popover,
  Select as AriaSelect,
  SelectValue,
} from 'react-aria-components';

import { cn } from '../lib/cn';
import type { MultiSelectProps } from '../models/multiSelectProps';
import { formMotionStrings } from '@/strings';

import { Button } from './Button';
import { Input } from './Input';
import { MultiSelectTokens } from './MultiSelectTokens';
import { UiIcon } from './UiIcon';

export function MultiSelect<Value extends string>({
  value,
  options,
  onValueChange,
  label,
  placeholder,
  selectionLabel,
  clearLabel,
  className,
  disabled,
  selectAllLabel,
  maxSelections,
  presentation = 'summary',
  id,
  ref,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
}: MultiSelectProps<Value>) {

  const [query, setQuery] = useState('');
  const { contains } = useFilter({ sensitivity: 'base' });
  const triggerRef = useObjectRef(ref);
  const hasTokens = presentation === 'tokens';
  const queryText = query.trim();
  const items = hasTokens && queryText
    ? options.filter((option) => contains(option.label, queryText))
    : options;
  const visibleValues = new Set(items.map((option) => option.value));
  const selectedOptions = value.map((key) => {

    const option = options.find((entry) => entry.value === key);
    return option ?? { value: key, label: key };

  });
  const selectedLabel = value.length > 1
    ? selectionLabel(value.length, selectedOptions.map((option) => option.label))
    : selectedOptions[0]?.label ?? placeholder;
  const searchLabel = formMotionStrings.multiSelect.search(label);
  const limit =
    maxSelections === undefined || !Number.isFinite(maxSelections)
      ? undefined
      : Math.max(0, Math.floor(maxSelections));

  function removeToken(key: Value) {

    triggerRef.current?.focus();
    onValueChange(value.filter((selected) => selected !== key));

  }

  function renderSearch() {

    return (
      <div className="p-1">
        <Input
          type="search"
          aria-label={searchLabel}
          placeholder={searchLabel}
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          onKeyDown={(event) => {

            if (event.key === 'Enter') { event.preventDefault(); }

          }}
          leadingIcon={<UiIcon name="search" className="size-4" />}
        />
      </div>
    );

  }

  return (
    <AriaSelect
      selectionMode="multiple"
      disabledKeys={
        limit !== undefined && value.length >= limit
          ? options
            .filter((option) => !value.includes(option.value))
            .map((option) => option.value)
          : []
      }
      value={value}
      onChange={(keys) => {

        const next = options
          .filter((option) => keys.includes(option.value) || (!visibleValues.has(option.value) && value.includes(option.value)))
          .map((option) => option.value);
        // Keep existing over-limit data removable while refusing new additions.
        if (
          limit !== undefined &&
          next.length > limit &&
          next.length >= value.length
        ) { return; }
        onValueChange(next);

      }}
      onOpenChange={(open) => {

        if (!open) { setQuery(''); }

      }}
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      isInvalid={invalid === true || invalid === 'true'}
      validationBehavior="aria"
      isDisabled={disabled}
      className={cn('ui-select min-w-0 w-full', hasTokens && 'grid gap-2', className)}
    >
      <AriaButton
        id={id}
        ref={triggerRef}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid}
        className="ui-select-trigger ui-input shadow-(--shadow-control) flex min-h-(--control-height-lg) w-full min-w-0 cursor-pointer items-center gap-3 rounded-control border-control border-control-border bg-primary px-4 py-2.5 text-left text-sm text-primary outline-none focus-visible:ring-4 focus-visible:ring-brand/12 disabled:cursor-not-allowed disabled:bg-disabled_subtle disabled:text-disabled"
      >
        <SelectValue className="min-w-0 flex-1 wrap-anywhere">
          {selectedLabel}
        </SelectValue>
        <UiIcon
          name="chevronDown"
          className="ui-select-chevron size-4 text-tertiary"
        />
      </AriaButton>
      {hasTokens && value.length > 0 && (
        <MultiSelectTokens options={selectedOptions} disabled={disabled} onRemove={removeToken} />
      )}
      <Popover
        offset={6}
        className="ui-popover ui-select-popover z-100 flex w-(--trigger-width) max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-overlay border-control border-brand bg-primary p-1 shadow-(--shadow-overlay)"
      >
        {hasTokens && renderSearch()}
        <ListBox
          items={items}
          className="ui-select-list min-h-0 max-h-[min(22rem,60dvh)] overflow-y-auto overscroll-contain outline-none"
          renderEmptyState={hasTokens ? () => (
            <p className="m-0 px-3 py-3 text-sm text-tertiary">
              {formMotionStrings.multiSelect.empty}
            </p>
          ) : undefined}
        >
          {(option) => (
            <ListBoxItem
              id={option.value}
              textValue={option.label}
              className="ui-select-option flex min-h-(--control-height-md) cursor-pointer items-center gap-3 rounded-control px-3 py-2 text-sm text-secondary outline-none data-focused:bg-secondary_subtle selected:bg-brand-primary selected:text-brand-secondary data-focus-visible:outline-2 data-focus-visible:-outline-offset-2 data-focus-visible:outline-brand data-disabled:cursor-not-allowed data-disabled:text-disabled"
            >
              {({ isSelected }) => (
                <>
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    {option.label}
                  </span>
                  <UiIcon
                    name="check"
                    className={cn(
                      'ui-option-check size-4',
                      !isSelected && 'opacity-0',
                    )}
                  />
                </>
              )}
            </ListBoxItem>
          )}
        </ListBox>
        <div className="mt-1 grid gap-1 border-t-control border-secondary p-1">
          {selectAllLabel && (
            <Button
              variant="ghost"
              className="w-full"
              disabled={
                !options.length ||
                value.length === options.length ||
                (limit !== undefined && options.length > limit)
              }
              onClick={() => {
                onValueChange(options.map((option) => option.value));
              }}
            >
              {selectAllLabel}
            </Button>
          )}
          <Button
            variant="ghost"
            className="w-full"
            disabled={!value.length}
            onClick={() => onValueChange([])}
          >
            {clearLabel}
          </Button>
        </div>
      </Popover>
    </AriaSelect>
  );

}
