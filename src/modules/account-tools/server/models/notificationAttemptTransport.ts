import { z } from 'zod';

import { DeliveryStatusSchema } from '../../models/deliveryStatus';

export const NotificationAttemptTransportSchema = z.object({
  id: z.uuid(),
  attempt_number: z.number().int().positive(),
  started_at: z.iso.datetime({ offset: true }),
  finished_at: z.iso.datetime({ offset: true }).nullable(),
  outcome: DeliveryStatusSchema,
  retryable: z.boolean().nullable(),
  error: z.string().nullable(),
});

export type NotificationAttemptTransport = z.infer<
  typeof NotificationAttemptTransportSchema
>;
