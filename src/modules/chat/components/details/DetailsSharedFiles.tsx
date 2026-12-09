'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

import { Button, ImagePreview, UiIcon } from '@/components/ui';
import { portalChatStrings as copy } from '@/strings';

import type { ChatAttachment } from '../../models/chatAttachment';
import type { DetailsSharedFilesProps } from '../../models/detailsSharedFilesProps';
import { ChatAttachmentDownload } from '../ChatAttachmentDownload';

export function DetailsSharedFiles({ attachments }: DetailsSharedFilesProps) {

  const images = attachments.filter((file) => file.mimeType.startsWith('image/'));
  const documents = attachments.filter((file) => !file.mimeType.startsWith('image/'));
  const [activeId, setActiveId] = useState<string | null>(null);
  const imageHeading = useRef<HTMLHeadingElement>(null);
  const activeIndex = images.findIndex((file) => file.id === activeId);
  const active = images[activeIndex];

  function renderImage(file: ChatAttachment) {

    const url = `/api/backend/chat/attachments/${encodeURIComponent(file.id)}`;
    return (
      <div key={file.id} className="grid min-w-0 content-start gap-2">
        <Button
          variant="ghost"
          onClick={() => setActiveId(file.id)}
          aria-label={copy.imagePreview(file.name)}
          className="relative block aspect-square w-full overflow-hidden rounded-control bg-secondary_subtle p-0"
        >
          <Image unoptimized src={url} alt={copy.decorativeAlt} fill sizes="(max-width: 768px) 40vw, 200px" loading="lazy" className="object-cover" />
        </Button>
        <p className="m-0 truncate text-xs font-medium text-secondary" title={file.name}>{file.name}</p>
        <ChatAttachmentDownload file={file} variant="ghost" className="w-fit text-xs" />
      </div>
    );

  }

  function renderDocument(file: ChatAttachment) {

    const url = `/api/backend/chat/attachments/${encodeURIComponent(file.id)}`;
    return (
      <div key={file.id} className="grid min-w-0 gap-3 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-control bg-secondary_subtle text-secondary"><UiIcon name="file" className="size-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-sm font-medium text-primary wrap-anywhere">{file.name}</p>
            <p className="m-0 mt-1 text-xs text-tertiary">{copy.fileSize(new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(Math.max(0.1, file.size / 1024)))}</p>
          </div>
        </div>
        {file.mimeType.startsWith('audio/') && <audio controls preload="none" src={`${url}?download=1`} className="w-full min-w-0" aria-label={file.name} />}
        {file.mimeType.startsWith('video/') && <video controls preload="metadata" src={`${url}?download=1`} className="max-h-56 w-full rounded-control" aria-label={file.name} />}
        <ChatAttachmentDownload file={file} className="w-fit text-xs" />
      </div>
    );

  }

  function renderImageViewer() {

    return (
      <ImagePreview
        image={active ? {
          id: active.id,
          title: active.name,
          alt: active.name,
          src: `/api/backend/chat/attachments/${encodeURIComponent(active.id)}`,
          fallback: <UiIcon name="image" />,
        } : null}
        navigation={active ? {
          index: activeIndex,
          count: images.length,
          onStep: (direction) => setActiveId(images[activeIndex + direction]?.id ?? active.id),
        } : undefined}
        fallbackFocus={imageHeading}
        onClose={() => setActiveId(null)}
        actions={active ? <ChatAttachmentDownload key={active.id} file={active} /> : undefined}
      />
    );

  }

  const imageRows = images.map(renderImage);
  const documentRows = documents.map(renderDocument);
  if (!attachments.length) { return <p className="m-0 text-sm leading-relaxed text-tertiary">{copy.noFilesHint}</p>; }
  return (
    <div className="grid min-w-0 gap-5">
      {imageRows.length > 0 && (
        <div className="grid gap-3">
          <h4 ref={imageHeading} tabIndex={-1} className="m-0 text-xs font-medium text-tertiary">{copy.images}</h4>
          <div className="grid grid-cols-2 gap-3">{imageRows}</div>
          {renderImageViewer()}
        </div>
      )}
      {documentRows.length > 0 && (
        <div className="grid gap-1">
          <h4 className="m-0 text-xs font-medium text-tertiary">{copy.otherFiles}</h4>
          <div className="divide-y divide-secondary">{documentRows}</div>
        </div>
      )}
    </div>
  );

}
