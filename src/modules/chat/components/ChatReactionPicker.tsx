'use client';

import { ReactionPicker } from '@/components/ui';
import type { ReactionPickerItem } from '@/components/ui/models/reactionPickerItem';
import { portalChatStrings as copy } from '@/strings';

import type { ChatReactionEmoji } from '../models/chatReaction';
import type { ChatReactionPickerProps } from '../models/chatReactionPickerProps';

export function ChatReactionPicker({ disabled, onReact }: ChatReactionPickerProps) {

  const items: ReactionPickerItem<ChatReactionEmoji>[] = [
    {
      id: copy.emoji.like,
      label: copy.like,
      icon: 'check',
      symbol: copy.emoji.like,
    },
    {
      id: copy.emoji.celebrate,
      label: copy.celebrate,
      icon: 'sparkles',
      symbol: copy.emoji.celebrate,
    },
    {
      id: copy.emoji.heart,
      label: copy.heart,
      icon: 'heart',
      symbol: copy.emoji.heart,
    },
  ];
  return <ReactionPicker label={copy.reactionPicker} items={items} disabled={disabled} onAction={onReact} />;

}
