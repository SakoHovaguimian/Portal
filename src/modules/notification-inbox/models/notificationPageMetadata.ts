import { z } from 'zod';

export const NotificationPageMetadataSchema = z.object({
  limit: z.number().int().min(1).max(100),
  offset: z.int().nonnegative(),
  hasMore: z.boolean(),
  nextOffset: z.int().nonnegative().nullable(),
});

export type NotificationPageMetadata = z.infer<
  typeof NotificationPageMetadataSchema
>;
