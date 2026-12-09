import { formMotionStrings } from '@/strings';

import { Button } from './Button';
import { Chip } from './Chip';
import { UiIcon } from './UiIcon';

export function MultiSelectTokens<Value extends string>({
  options,
  disabled,
  onRemove,
}: {
  options: readonly { value: Value; label: string }[];
  disabled?: boolean;
  onRemove: (value: Value) => void;
}) {

  const tokens = options.map(({ value, label }) => (
    <Chip key={value} selected className="max-w-full py-0 ps-3 pe-0 [&>.ui-token-value]:min-w-0">
      <span className="flex min-w-0 items-center gap-1">
        <span className="min-w-0 wrap-anywhere">{label}</span>
        <Button
          variant="ghost"
          disabled={disabled}
          aria-label={formMotionStrings.multiSelect.remove(label)}
          className="size-8 min-h-0 shrink-0 rounded-chip p-0"
          onClick={() => onRemove(value)}
        >
          <UiIcon name="close" className="size-4" />
        </Button>
      </span>
    </Chip>
  ));

  return <div className="flex flex-wrap gap-1.5">{tokens}</div>;

}
