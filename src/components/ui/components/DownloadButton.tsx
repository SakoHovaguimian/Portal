'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

import { cn } from '../lib/cn';
import type { DownloadButtonPhase } from '../models/downloadButtonPhase';
import type { DownloadButtonProps } from '../models/downloadButtonProps';
import { microInteractionStrings } from '@/strings';

import { Button } from './Button';
import { UiIcon } from './UiIcon';
import styles from './DownloadButton.module.css';

const copy = microInteractionStrings.download;
const completeHoldMs = 1300;

export function DownloadButton({
  onDownload,
  onError,
  label = copy.label,
  variant = 'secondary',
  disabled,
  className,
}: DownloadButtonProps) {

  const request = useRef<AbortController | null>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const [phase, setPhase] = useState<DownloadButtonPhase>('idle');
  const [progress, setProgress] = useState<number | null>(null);
  const pending = phase === 'pending';
  const complete = phase === 'complete';
  const status = pending ? copy.pendingLabel : complete ? copy.completeLabel : '';
  const indicator = progress === null ? undefined : { '--download-progress': `${progress * 100}%` } as CSSProperties;

  useEffect(() => {

    const cancel = () => {

      request.current?.abort();
      window.clearTimeout(resetTimer.current);

    };

    return cancel;

  }, []);

  async function download() {

    if (disabled || request.current || complete) { return; }
    const controller = new AbortController();
    request.current = controller;
    setPhase('pending');
    setProgress(null);

    try {

      await onDownload((fraction) => {

        if (request.current !== controller || controller.signal.aborted || !Number.isFinite(fraction)) { return; }
        setProgress((current) => Math.min(1, Math.max(current ?? 0, fraction)));

      }, controller.signal);

      if (controller.signal.aborted) { return; }
      setProgress(1);
      setPhase('complete');
      resetTimer.current = window.setTimeout(() => setPhase('idle'), completeHoldMs);

    } catch (error) {

      if (controller.signal.aborted) { return; }
      setPhase('error');
      onError?.(error);

    } finally {
      request.current = null;
    }

  }

  function renderLabel() {

    return (
      <>
        <UiIcon name="arrowDown" />
        <span>{pending ? copy.pendingLabel : label}</span>
      </>
    );

  }

  return (
    <span className={cn(styles.root, className)} data-slot="download-button">
      <Button
        className={styles.button}
        variant={variant}
        onClick={() => { void download(); }}
        disabled={disabled}
        aria-disabled={pending || complete || undefined}
        aria-busy={pending || undefined}
        aria-label={label}
        data-phase={phase}
        data-indeterminate={pending && progress === null || undefined}
        style={indicator}
      >
        <span className={styles.sizer} aria-hidden="true">
          <UiIcon name="arrowDown" />
          <span className={styles.textSizer}><span>{label}</span><span>{copy.pendingLabel}</span></span>
        </span>
        <span className={styles.label} aria-hidden="true">{renderLabel()}</span>
        <span className={styles.fill} aria-hidden="true">{renderLabel()}</span>
        <span className={styles.complete} aria-hidden="true">
          <UiIcon name="check" />
        </span>
      </Button>
      <span role="status" className="sr-only">{status}</span>
      {pending && (
        <span
          role="progressbar"
          aria-label={copy.progressLabel}
          aria-valuenow={progress === null ? undefined : Math.round(progress * 100)}
          className="sr-only"
        />
      )}
      {phase === 'error' && <span role="alert" className="text-xs text-error-primary">{copy.errorMessage}</span>}
    </span>
  );

}
