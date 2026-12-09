import type { ButtonVariant } from '@/components/ui/models/buttonVariant';

import type { ChatAttachment } from './chatAttachment';

export interface ChatAttachmentDownloadProps {
  file: ChatAttachment;
  variant?: ButtonVariant;
  className?: string;
}
