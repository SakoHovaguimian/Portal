import { z } from 'zod';

export const UserSchema = z.object({
  id: z.uuid(),
  externalId: z.string(),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email(),
  phoneNumber: z.string().nullable().default(null),
  dateOfBirth: z.iso.datetime().nullable().default(null),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  deleted: z.boolean().default(false),
});

export const UserMutationInputSchema = UserSchema.pick({
  firstName: true,
  lastName: true,
  phoneNumber: true,
  dateOfBirth: true,
}).extend({
  email: z.email(),
});

export type User = z.infer<typeof UserSchema>;

export type UserMutationInput = z.infer<typeof UserMutationInputSchema>;
