'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { useObjectRef } from 'react-aria';

import { cn } from '../lib/cn';
import { animateMotion, motionDuration } from '../lib/motionPreferences';
import type { InputProps } from '../models/inputProps';
import { strings } from '@/strings';

import { Button } from './Button';
import { Input } from './Input';
import styles from './PasswordInput.module.css';

export function PasswordInput({
  id,
  ref,
  className,
  disabled,
  ...props
}: Omit<InputProps, 'type'>) {

  const generatedId = useId();
  const inputId = id ?? generatedId;
  const input = useObjectRef(ref);
  const eyeRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const focusedOnPress = useRef(false);
  const selection = useRef<{
    start: number;
    end: number;
    direction: 'forward' | 'backward' | 'none' | null;
    restoreFocus: boolean;
  } | null>(null);
  const action = visible ? strings.auth.hidePassword : strings.auth.showPassword;

  useLayoutEffect(() => {

    const control = input.current;
    const caret = selection.current;
    if (!control || !caret) { return; }
    selection.current = null;
    control.setSelectionRange(caret.start, caret.end, caret.direction ?? undefined);
    if (caret.restoreFocus) { control.focus({ preventScroll: true }); }

    const duration = motionDuration('--motion-duration-enter', control);
    if (!duration) { return; }
    const appearance = getComputedStyle(control);
    const easing = appearance.getPropertyValue('--motion-ease-out').trim();
    const blink = eyeRef.current && animateMotion(eyeRef.current, [
      { transform: 'scaleY(1)' },
      { transform: 'scaleY(0.18)', offset: 0.32 },
      { transform: 'scaleY(1.12)', offset: 0.72 },
      { transform: 'scaleY(1)' },
    ], { duration, easing });
    // Animate the native glyphs so the caret, selection and autofill stay in the same field.
    const ink = appearance.webkitTextFillColor || appearance.color;
    const reveal = visible && control.value ? animateMotion(control, [
      { color: 'transparent', webkitTextFillColor: 'transparent' },
      { color: appearance.color, webkitTextFillColor: ink },
    ], { duration, easing }) : null;
    const cancel = () => {

      blink?.cancel();
      reveal?.cancel();

    };

    return cancel;

  }, [input, props.value, visible]);

  function toggleVisibility(restoreFocus: boolean) {

    const control = input.current;
    if (control?.selectionStart != null && control.selectionEnd != null) {
      selection.current = { start: control.selectionStart, end: control.selectionEnd, direction: control.selectionDirection, restoreFocus };
    }
    setVisible((value) => !value);

  }

  return (
    <div className="relative">
      <Input
        {...props}
        id={inputId}
        ref={input}
        disabled={disabled}
        type={visible ? 'text' : 'password'}
        className={cn('pe-14', className)}
      />
      <Button
        variant="ghost"
        type="button"
        disabled={disabled}
        aria-controls={inputId}
        aria-label={action}
        title={action}
        className="absolute inset-e-1 top-1/2 min-h-0 h-10 w-10 -translate-y-1/2 p-0"
        onPointerDown={() => {
          focusedOnPress.current = input.current?.ownerDocument.activeElement === input.current;
        }}
        onClick={(event) => {

          toggleVisibility(event.detail > 0 && focusedOnPress.current);
          focusedOnPress.current = false;

        }}
      >
        <svg
          ref={eyeRef}
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          data-visible={visible || undefined}
        >
          <g className={styles.open}>
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
            <circle cx="12" cy="12" r="2.5" />
          </g>
          <path className={styles.closed} d="M3 10q9 8 18 0M7 13l-2 3m7-2v4m5-5 2 3" />
        </svg>
      </Button>
    </div>
  );

}
