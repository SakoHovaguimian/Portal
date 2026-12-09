'use client';

import { useId, useState } from 'react';

import { Checkbox, Radio, RadioGroup, SegmentedTabs, Switch } from '@/components/ui';
import { formMotionStrings, portalUiStrings, strings } from '@/strings';

import { ShowcaseSection } from './ShowcaseSection';

const copy = strings.componentLibrary;
const radioValues = { selected: 'selected', unselected: 'unselected' };

export function SelectionShowcase() {

  const radioName = useId();
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);
  const [checked, setChecked] = useState(true);
  const [unchecked, setUnchecked] = useState(false);
  const [radio, setRadio] = useState('selected');
  const [status, setStatus] = useState('all');

  function renderSelectionControls() {

    return (
      <div className="grid gap-5 sm:grid-cols-3">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-xs font-semibold text-primary">
            {copy.switches}
          </legend>
          <Switch
            label={copy.on}
            checked={on}
            onChange={(event) => setOn(event.target.checked)}
          />
          <Switch
            label={copy.off}
            checked={off}
            onChange={(event) => setOff(event.target.checked)}
          />
          <Switch label={copy.disabled} disabled />
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-xs font-semibold text-primary">
            {copy.checkboxes}
          </legend>
          <Checkbox
            label={portalUiStrings.library.selectAll}
            description={checked !== unchecked ? formMotionStrings.checkbox.mixed : undefined}
            checked={checked && unchecked}
            indeterminate={checked !== unchecked}
            onChange={(event) => {

              setChecked(event.target.checked);
              setUnchecked(event.target.checked);

            }}
          />
          <Checkbox
            label={copy.sampleSteps[0]}
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
          />
          <Checkbox
            label={copy.sampleSteps[1]}
            checked={unchecked}
            onChange={(event) => setUnchecked(event.target.checked)}
          />
          <Checkbox label={copy.disabled} disabled />
          <Checkbox label={copy.disabledChecked} defaultChecked disabled />
        </fieldset>
        <div className="min-w-0">
          <RadioGroup
            aria-labelledby={`${radioName}-title`}
            legend={
              <span id={`${radioName}-title`} className="mb-2 block text-xs font-semibold text-primary">
                {copy.radios}
              </span>
            }
          >
            <Radio
              name={radioName}
              label={copy.selected}
              value={radioValues.selected}
              checked={radio === 'selected'}
              onChange={() => setRadio('selected')}
            />
            <Radio
              name={radioName}
              label={copy.unselected}
              value={radioValues.unselected}
              checked={radio === 'unselected'}
              onChange={() => setRadio('unselected')}
            />
            <Radio name={radioName} label={copy.disabled} disabled />
          </RadioGroup>
          <Radio
            name={`${radioName}-disabled-selected`}
            label={copy.disabledSelected}
            defaultChecked
            disabled
          />
        </div>
      </div>
    );

  }

  function renderSegmentedControls() {

    const statusTabs = (['all', 'active', 'inactive', 'draft'] as const).map(
      (value) => ({ value, label: copy[value] }),
    );

    return (
      <div className="grid gap-3">
        <h5 className="m-0 text-sm font-medium text-primary">
          {copy.segmented}
        </h5>
        <SegmentedTabs
          label={copy.segmentedLabel}
          value={status}
          onValueChange={setStatus}
          tabs={statusTabs}
        />
      </div>
    );

  }

  return (
    <ShowcaseSection
      id="selection"
      title={copy.selection}
      description={copy.selectionHint}
      icon="settings"
    >
      {renderSelectionControls()}
      {renderSegmentedControls()}
    </ShowcaseSection>
  );

}
