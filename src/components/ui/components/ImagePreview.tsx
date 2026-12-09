'use client';

import { useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

import type { ImagePreviewProps } from '../models/imagePreviewProps';
import { strings } from '@/strings';

import { IconButton } from './IconButton';
import { ImagePreviewSurface } from './ImagePreviewSurface';
import { UiIcon } from './UiIcon';

export function ImagePreview({
  image,
  open = Boolean(image),
  onClose,
  details,
  actions,
  fallbackFocus,
  navigation,
}: ImagePreviewProps) {

  const returnFocus = useRef<HTMLElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const copy = strings.mediaEditor;
  const canNavigate = navigation && navigation.count > 1;

  function step(direction: -1 | 1) {

    if (!navigation) { return; }
    const index = navigation.index + direction;
    if (index >= 0 && index < navigation.count) { navigation.onStep(direction); }

  }

  function renderNavigation() {

    if (!canNavigate) { return null; }
    return (
      <div className="flex shrink-0 items-center gap-1">
        <IconButton
          variant="ghost"
          label={copy.previousImage}
          aria-disabled={navigation.index === 0 || undefined}
          className="aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
          onClick={() => step(-1)}
        >
          <UiIcon name="chevronLeft" />
        </IconButton>
        <p aria-live="polite" aria-atomic="true" className="m-0 min-w-0 text-xs text-tertiary tabular-nums">
          {copy.imagePosition(navigation.index + 1, navigation.count)}
        </p>
        <IconButton
          variant="ghost"
          label={copy.nextImage}
          aria-disabled={navigation.index === navigation.count - 1 || undefined}
          className="aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
          onClick={() => step(1)}
        >
          <UiIcon name="chevronRight" />
        </IconButton>
      </div>
    );

  }

  return (
    <Dialog.Root
      open={open && Boolean(image)}
      onOpenChange={(open) => {

        if (!open) { onClose(); }

      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="ui-backdrop fixed inset-0 z-80 bg-(--dashboard-shell-overlay) backdrop-blur-sm" />
        <Dialog.Content
          data-side="right"
          onKeyDown={(event) => {

            if (!canNavigate || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) { return; }
            if (event.target instanceof Element && event.target.closest('[data-preview-details]')) { return; }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {

              event.preventDefault();
              step(event.key === 'ArrowLeft' ? -1 : 1);

            }

          }}
          onOpenAutoFocus={(event) => {

            const active = document.activeElement;
            returnFocus.current = active instanceof HTMLElement && active !== document.body ? active : null;
            if (closeButton.current) {

              event.preventDefault();
              closeButton.current.focus();

            }

          }}
          onCloseAutoFocus={(event) => {

            event.preventDefault();
            const target = returnFocus.current?.isConnected
              ? returnFocus.current
              : fallbackFocus?.current;
            target?.focus();

          }}
          className="ui-sheet fixed inset-y-0 right-0 z-90 flex w-full max-w-6xl flex-col overflow-y-auto border-l-control border-secondary bg-primary shadow-(--shadow-overlay) outline-none sm:w-[94vw] sm:rounded-l-overlay"
        >
          <div className="flex flex-wrap items-start gap-3 border-b-control border-secondary p-5 sm:gap-4 sm:p-6">
            <div className="min-w-0 flex-1 basis-36">
              <Dialog.Title className="m-0 text-xl font-semibold text-primary wrap-anywhere">
                {image?.title}
              </Dialog.Title>
              <Dialog.Description className="m-0 mt-1 text-sm text-secondary">
                {copy.imageDetailsDescription}
              </Dialog.Description>
            </div>
            <div className="ml-auto flex items-start gap-2">
              {renderNavigation()}
              <IconButton ref={closeButton} variant="ghost" label={copy.close} onClick={onClose}>
                <UiIcon name="close" />
              </IconButton>
            </div>
          </div>
          <div className="grid min-h-0 flex-1 content-start lg:grid-cols-[minmax(0,1fr)_22rem]">
            <ImagePreviewSurface key={`${image?.id}:${image?.src}`} image={image} onStep={canNavigate ? step : undefined} />
            <div data-preview-details className="grid min-w-0 content-start gap-6 p-5 lg:border-l-control lg:border-secondary lg:p-6">
              {image?.caption && (
                <p className="m-0 text-sm text-tertiary wrap-anywhere">
                  {image.caption}
                </p>
              )}
              {details}
              {actions && (
                <div className="border-t-control border-secondary pt-5">
                  {actions}
                </div>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );

}
