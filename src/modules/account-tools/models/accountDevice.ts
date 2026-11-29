import { z } from 'zod';

import { AccountDeviceTypeSchema } from './accountDeviceType';

export { AccountDeviceTypeSchema } from './accountDeviceType';

export type { AccountDeviceType } from './accountDeviceType';

export const AccountDeviceSchema = z.object({
  id: z.uuid(),
  deviceType: AccountDeviceTypeSchema,
  createdAt: z.iso.datetime().nullable(),
  updatedAt: z.iso.datetime().nullable(),
});

export type AccountDevice = z.infer<typeof AccountDeviceSchema>;
