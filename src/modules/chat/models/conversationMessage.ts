import { z } from 'zod';

import { ChatAttachmentSchema } from './chatAttachment';
import { ChatReactionSchema } from './chatReaction';

export const ConversationMessageSchema = z.object({
  id: z.uuid(),
  conversationId: z.uuid(),
  clientId: z.uuid().nullable().default(null),
  authorId: z.string(),
  author: z.string(),
  body: z.string(),
  createdAt: z.iso.datetime(),
  editedAt: z.iso.datetime().nullable(),
  deletedAt: z.iso.datetime().nullable(),
  replyToId: z.uuid().nullable(),
  attachments: z.array(ChatAttachmentSchema),
  pinned: z.boolean(),
  reactions: z.array(ChatReactionSchema),
});

export type ConversationMessage = z.infer<typeof ConversationMessageSchema>;

export { ConversationMessageInputSchema, type ConversationMessageInput } from './conversationMessageInput';

export { ConversationMessageUpdateSchema } from './conversationMessageUpdate';
