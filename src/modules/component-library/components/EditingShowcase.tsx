'use client';

import { useState } from 'react';

import {
  AddressSelect,
  ColorInput,
  ColorSelector,
  Field,
  IconMenu,
  MarkdownEditor,
  MoneyInput,
  TimezoneSelect,
  type ColorSelectorOption,
} from '@/components/ui';
import { useThemePreference } from '@/providers/ThemePreferenceProvider';
import { collectionMotionStrings, portalUiStrings, strings } from '@/strings';
import { getTheme } from '@/themes/catalog';

import { ShowcaseSection } from './ShowcaseSection';

const copy = strings.designSystem;
const menu = portalUiStrings.library;
const selector = collectionMotionStrings.colorSelector;
const labels = strings.componentLibrary.colorLabels;
const swatches = [
  { key: 'accent', label: labels.primary },
  { key: 'success', label: labels.success },
  { key: 'warning', label: labels.warning },
  { key: 'danger', label: labels.error },
] as const;

export function EditingShowcase() {

  const [notes, setNotes] = useState<string>(copy.notesSample);
  const [amount, setAmount] = useState('29.00');
  const [country, setCountry] = useState('US');
  const [timezone, setTimezone] = useState('America/Los_Angeles');
  const [color, setColor] = useState('');
  const [swatch, setSwatch] = useState('accent');
  const { themeId, mode } = useThemePreference();
  const palette = getTheme(themeId).palette[mode];
  const options: ColorSelectorOption[] = swatches.map(({ key, label }) => ({ value: key, color: palette[key], label }));

  function renderFields() {

    return (
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <Field labelText={copy.amount}>
          <MoneyInput value={amount} onValueChange={setAmount} currencyCode="USD" />
        </Field>
        <Field labelText={copy.country}>
          <AddressSelect kind="country" value={country} onValueChange={setCountry} />
        </Field>
        <Field labelText={copy.timeZone}>
          <TimezoneSelect value={timezone} onValueChange={setTimezone} />
        </Field>
        <Field labelText={copy.color}>
          <ColorInput label={copy.color} value={color} onChange={setColor} allowOpacity presets={options} />
        </Field>
      </div>
    );

  }

  function renderExampleMenu() {

    return (
      <div className="flex flex-wrap items-center gap-2">
        <IconMenu
          label={menu.menu}
          triggerLabel={menu.menu}
          icon="settings"
          items={[
            {
              id: 'browse',
              icon: 'layers',
              label: menu.menuOpen,
              children: [
                { id: 'index', icon: 'grid', label: strings.componentLibrary.onThisPage, href: '/dev-settings#component-library' },
                { id: 'media', icon: 'image', label: copy.media, href: '/dev-settings#media' },
              ],
            },
            { id: 'restore', icon: 'undo', label: strings.ui.reorderableList.undo, disabled: notes === copy.notesSample },
          ]}
          onAction={(id) => {

            if (id === 'restore') { setNotes(copy.notesSample); }

          }}
        />
      </div>
    );

  }

  return (
    <>
      <ShowcaseSection id="editing" title={copy.advanced} description={copy.advancedHint} icon="file">
        {renderFields()}
        <Field labelText={copy.notes}>
          <MarkdownEditor value={notes} onValueChange={setNotes} />
        </Field>
        {renderExampleMenu()}
      </ShowcaseSection>
      <ShowcaseSection id="color-selector" title={selector.title} description={selector.description} icon="drop">
        <ColorSelector label={selector.title} options={options} value={swatch} onValueChange={setSwatch} />
      </ShowcaseSection>
    </>
  );

}
