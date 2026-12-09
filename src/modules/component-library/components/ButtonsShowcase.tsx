'use client';

import { Button, IconButton, UiIcon } from '@/components/ui';
import { usePresentationService } from '@/presentation/PresentationProvider';
import { strings } from '@/strings';

import { ShowcaseSection } from './ShowcaseSection';
import { buttonPreviewStates as states, type ButtonPreviewState } from '../models/buttonPreviewState';

const copy = strings.componentLibrary;
const variants = [
  'primary',
  'secondary',
  'ghost',
  'icon',
  'destructive',
] as const;

export function ButtonsShowcase() {

  const presentation = usePresentationService();

  async function preview(destructive = false) {

    if (
      destructive &&
      !(await presentation.showAlert({
        title: copy.deleteTitle,
        description: copy.deleteHint,
        tone: 'danger',
        confirmLabel: copy.confirmPreview,
        cancelLabel: copy.keepPreview,
      }))
    ) { return; }
    void presentation.showToast({
      title: copy.actionPreview,
      description: copy.actionPreviewHint,
      intent: 'success',
    });

  }

  function renderButton(variant: (typeof variants)[number], state: ButtonPreviewState) {

    const props = {
      disabled: state === 'disabled',
      loading: state === 'loading',
      'data-preview-state': state,
      onClick: () => preview(variant === 'destructive'),
    };
    if (variant === 'icon') {

      return (
        <div className="flex justify-center">
          <IconButton
            label={copy.buttonExample(
              copy.variants.icon,
              copy.states[state],
            )}
            {...props}
          >
            {state !== 'loading' && <UiIcon name="settings" />}
          </IconButton>
        </div>
      );

    }
    return (
      <Button
        variant={variant}
        aria-label={copy.buttonExample(
          copy.variants[variant],
          copy.states[state],
        )}
        className="max-w-full px-3"
        {...props}
      >
        {variant === 'primary' && state !== 'loading' && (
          <UiIcon name="plus" className="size-4" />
        )}
        {variant === 'secondary' && state !== 'loading' && (
          <UiIcon name="filter" className="size-4" />
        )}
        {variant === 'destructive' && state !== 'loading' && (
          <UiIcon name="trash" className="size-4" />
        )}
        {variant === 'primary'
          ? state === 'loading'
            ? copy.creating
            : copy.create
          : variant === 'secondary'
            ? copy.filter
            : variant === 'ghost'
              ? copy.cancel
              : copy.delete}
      </Button>
    );

  }

  function renderVariant(variant: (typeof variants)[number]) {

    function renderState(state: ButtonPreviewState) {

      return (
        <div key={state} className="flex min-h-(--control-height-lg) items-center justify-between gap-2 border-t-control border-secondary py-1.5">
          <dt className="text-xs text-secondary">{copy.states[state]}</dt>
          <dd className="m-0 flex min-w-0 justify-end">{renderButton(variant, state)}</dd>
        </div>
      );

    }

    const stateSamples = states.map(renderState);
    return (
      <div key={variant} className="grid content-start gap-3 rounded-card border-control border-secondary bg-primary p-3">
        <h5 className="m-0 text-sm font-semibold text-primary">{copy.variants[variant]}</h5>
        <dl className="m-0">{stateSamples}</dl>
      </div>
    );

  }

  const examples = variants.map(renderVariant);
  return (
    <ShowcaseSection
      id="buttons"
      title={copy.buttons}
      description={copy.buttonsHint}
      icon="bag"
      bare
    >
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13.5rem),1fr))] gap-3">
        {examples}
      </div>
    </ShowcaseSection>
  );

}
