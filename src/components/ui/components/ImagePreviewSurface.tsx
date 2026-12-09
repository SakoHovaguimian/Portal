import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';

import { cn } from '../lib/cn';
import type { ImagePreviewSurfaceProps } from '../models/imagePreviewSurfaceProps';
import { strings } from '@/strings';

import { IconButton } from './IconButton';
import styles from './ImagePreview.module.css';
import { UiIcon } from './UiIcon';

const copy = strings.mediaEditor;

export function ImagePreviewSurface({ image, onStep }: ImagePreviewSurfaceProps) {

  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);

  useLayoutEffect(() => {

    const node = viewport.current;
    if (node && zoomed) {

      node.scrollLeft = (node.scrollWidth - node.clientWidth) / 2;
      node.scrollTop = (node.scrollHeight - node.clientHeight) / 2;

    }

  }, [zoomed]);

  function toggleZoom() {
    setZoomed((value) => !value);
  }

  return (
    <div className="relative m-3 grid min-h-64 place-items-center overflow-hidden rounded-card bg-secondary_subtle sm:m-6 sm:min-h-96 lg:min-h-[65dvh]">
      {image?.src && !failed ? (
        <>
          <div
            ref={viewport}
            role="region"
            aria-label={image.title}
            tabIndex={zoomed ? 0 : undefined}
            className={cn(
              'absolute inset-0 overflow-hidden overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand',
              zoomed ? 'touch-none cursor-grab active:cursor-grabbing' : 'touch-pan-y',
            )}
            onDoubleClick={toggleZoom}
            onKeyDown={(event) => {

              if (!zoomed || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) { return; }
              const target = event.currentTarget;
              const x = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
              const y = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
              if (!x && !y) { return; }
              event.preventDefault();
              target.scrollLeft += x * 48;
              target.scrollTop += y * 48;

            }}
            onPointerDown={(event) => {

              if (!event.isPrimary || event.button !== 0 || (!zoomed && !onStep)) { return; }
              const node = event.currentTarget;
              pointer.current = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                left: node.scrollLeft,
                top: node.scrollTop,
              };
              node.setPointerCapture(event.pointerId);

            }}
            onPointerMove={(event) => {

              const start = pointer.current;
              if (!zoomed || start?.id !== event.pointerId) { return; }
              const node = event.currentTarget;
              node.scrollLeft = start.left + start.x - event.clientX;
              node.scrollTop = start.top + start.y - event.clientY;

            }}
            onPointerUp={(event) => {

              const start = pointer.current;
              if (start?.id !== event.pointerId) { return; }
              pointer.current = null;
              if (zoomed) { return; }
              const horizontal = event.clientX - start.x;
              const vertical = event.clientY - start.y;
              if (Math.abs(horizontal) > 48 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
                onStep?.(horizontal < 0 ? 1 : -1);
              }

            }}
            onLostPointerCapture={() => { pointer.current = null; }}
          >
            <div className={cn(styles.picture, 'relative', zoomed ? 'h-[200%] w-[200%]' : 'size-full')}>
              <Image
                unoptimized
                fill
                src={image.src}
                alt={image.alt}
                sizes="(max-width: 1024px) 90vw, 65vw"
                draggable={false}
                onError={() => setFailed(true)}
                className="object-contain p-4"
              />
            </div>
          </div>
          <IconButton
            label={zoomed ? copy.zoomOut : copy.zoomIn}
            className="absolute right-3 bottom-3"
            onClick={toggleZoom}
          >
            <UiIcon name={zoomed ? 'minus' : 'plus'} />
          </IconButton>
        </>
      ) : (
        <div className="grid place-content-center gap-3 p-6 text-center text-tertiary">
          {image?.src ? (
            <p role="alert" className="m-0 text-sm">{copy.previewFailedHint}</p>
          ) : image?.fallback}
        </div>
      )}
    </div>
  );

}
