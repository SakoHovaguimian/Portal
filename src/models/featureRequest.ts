import { z } from 'zod';

import { UserSchema } from './user';

export const FeatureRequestSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  message: z.string().trim().min(1).max(1000),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  deleted: z.boolean().default(false),
  user: UserSchema.nullable().optional(),
});

export const FeatureRequestMutationInputSchema = z.object({
  message: z.string().trim().min(1).max(1000),
});

export type FeatureRequest = z.infer<typeof FeatureRequestSchema>;

export type FeatureRequestMutationInput = z.infer<
  typeof FeatureRequestMutationInputSchema
>;
