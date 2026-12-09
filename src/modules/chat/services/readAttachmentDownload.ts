import { microInteractionStrings } from '@/strings';

import { CHAT_ATTACHMENT_LIMIT, type ChatAttachment } from '../models/chatAttachment';

// **************************************
// MARK: - READ CHAT ATTACHMENT DOWNLOAD
// **************************************

export async function readAttachmentDownload(response: Response, file: ChatAttachment, report: (progress: number) => void, signal: AbortSignal) {

  const reader = response.body?.getReader();
  if (!reader) { throw new Error(microInteractionStrings.download.errorMessage); }
  const parts: ArrayBuffer[] = [];
  let received = 0;
  try {

    while (true) {

      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) { break; }
      received += value.byteLength;
      if (received > CHAT_ATTACHMENT_LIMIT) {

        await reader.cancel();
        throw new Error(microInteractionStrings.download.errorMessage);

      }
      const part = new ArrayBuffer(value.byteLength);
      new Uint8Array(part).set(value);
      parts.push(part);
      if (file.size > 0) { report(Math.min(0.99, received / file.size)); }

    }

  } finally {
    reader.releaseLock();
  }
  return new Blob(parts, { type: file.mimeType });

}
