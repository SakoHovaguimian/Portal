import { strings } from '@/strings';

import { ianaTimezones } from '../data/ianaTimezones';

const labels = strings.address;
const featuredTimezones = [
  { code: 'America/Detroit', label: labels.timezones.eastern },
  { code: 'America/Chicago', label: labels.timezones.central },
  { code: 'America/Denver', label: labels.timezones.mountain },
  { code: 'America/Phoenix', label: labels.timezones.arizona },
  { code: 'America/Los_Angeles', label: labels.timezones.pacific },
  { code: 'America/Anchorage', label: labels.timezones.alaska },
  { code: 'Pacific/Honolulu', label: labels.timezones.hawaii },
  { code: 'America/Halifax', label: labels.timezones.atlantic },
  { code: 'America/St_Johns', label: labels.timezones.newfoundland },
];

// Every supported IANA timezone is available; keep the familiar named aliases.
const supported = new Set([
  'UTC',
  ...Intl.supportedValuesOf('timeZone'),
  ...ianaTimezones,
  ...featuredTimezones.map((item) => item.code),
]);

export const timezoneChoices = Array.from(supported)
  .sort()
  .map((code) => {

    const timezoneChoice = ({
      code,
      label: strings.address.timezoneOption(
        featuredTimezones.find((item) => item.code === code)?.label,
        code,
      ),
    });

    return timezoneChoice;

  });
