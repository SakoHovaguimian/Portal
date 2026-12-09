'use client';

import { Field, PasswordInput, WheelPicker } from '@/components/ui';
import { formMotionStrings, interactiveComponentStrings, strings } from '@/strings';

import { ShowcaseSection } from './ShowcaseSection';

const durationChoices = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60].map((minutes) => ({
  value: minutes,
  label: interactiveComponentStrings.time.minutesValue(minutes),
}));

export function WheelPickerShowcase() {

  const copy = formMotionStrings.wheel;

  return (
    <ShowcaseSection id="wheel-picker" title={copy.title} description={copy.description} icon="clock">
      <WheelPicker
        className="w-full max-w-56"
        label={copy.label}
        options={durationChoices}
        defaultValue={25}
      />
    </ShowcaseSection>
  );

}

export function PasswordRevealShowcase() {

  const copy = formMotionStrings.password;

  return (
    <ShowcaseSection id="password-reveal" title={copy.title} description={copy.description} icon="lock">
      <Field labelText={strings.ui.loginScreen.password} className="w-full max-w-sm">
        <PasswordInput autoComplete="off" defaultValue={copy.sample} />
      </Field>
    </ShowcaseSection>
  );

}
