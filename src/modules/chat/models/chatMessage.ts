import { z } from 'zod';

export const ChatMessageSchema = z.object({
  id: z.uuid(),
  userId: z.string(),
  author: z.string(),
  message: z.string(),
  createdAt: z.iso.datetime(),
});

export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export { ChatMessageInputSchema } from './chatMessageInput';
