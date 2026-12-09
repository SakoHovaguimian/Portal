'use client';

import { DownloadButton } from '@/components/ui';
import { useServiceContainer } from '@/providers/AppProviders';
import { portalChatStrings as copy } from '@/strings';

import type { ChatAttachmentDownloadProps } from '../models/chatAttachmentDownloadProps';

export function ChatAttachmentDownload({ file, variant, className }: ChatAttachmentDownloadProps) {

  const { chatService } = useServiceContainer();

  async function download(report: (progress: number) => void, signal: AbortSignal) {

    const blob = await chatService.downloadAttachment(file, report, signal);
    signal.throwIfAborted();
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = file.name;
    document.body.append(link);
    try {
      link.click();
    } finally {

      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(href), 1000);

    }

  }

  return <DownloadButton label={copy.download} variant={variant} className={className} onDownload={download} />;

}
