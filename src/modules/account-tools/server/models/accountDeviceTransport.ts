import { z } from 'zod';

import { AccountDeviceTypeSchema } from '../../models/accountDeviceType';

export const AccountDeviceTransportSchema = z.object({
  id: z.uuid(),
  user_id: z.uuid(),
  device_token: z.string(),
  device_type: AccountDeviceTypeSchema,
  created_at: z.iso.datetime().nullable(),
  updated_at: z.iso.datetime().nullable(),
});

export type AccountDeviceTransport = z.infer<
  typeof AccountDeviceTransportSchema
>;
