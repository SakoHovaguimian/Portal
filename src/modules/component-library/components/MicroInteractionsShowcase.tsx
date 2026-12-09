'use client';

import { useState } from 'react';

import { AddToCart, Button, ClapButton, DownloadButton, PollVote, ReactionPicker, TaskCheck, UiIcon } from '@/components/ui';
import { playConfetti } from '@/components/ui/lib/playConfetti';
import type { PollVoteOption } from '@/components/ui/models/pollVoteOption';
import type { ReactionPickerItem } from '@/components/ui/models/reactionPickerItem';
import { microInteractionStrings, portalChatStrings } from '@/strings';

import { ShowcaseSection } from './ShowcaseSection';

const specimens = microInteractionStrings.specimens;
const copy = microInteractionStrings.showcase;

const pollOptions = [
  { id: 'design', label: copy.pollOptions.first, votes: 12 },
  { id: 'releases', label: copy.pollOptions.second, votes: 7 },
  { id: 'guides', label: copy.pollOptions.third, votes: 5 },
] as const satisfies readonly PollVoteOption<string>[];

const reactions = [
  { id: 'like', label: portalChatStrings.like, icon: 'check', symbol: portalChatStrings.emoji.like },
  { id: 'celebrate', label: portalChatStrings.celebrate, icon: 'sparkles', symbol: portalChatStrings.emoji.celebrate },
  { id: 'heart', label: portalChatStrings.heart, icon: 'heart', symbol: portalChatStrings.emoji.heart },
] as const satisfies readonly ReactionPickerItem<string>[];

type PreviewPollOption = typeof pollOptions[number]['id'];
type PreviewReaction = typeof reactions[number]['id'];

export function AddToCartPreview() {

  const [quantity, setQuantity] = useState(0);
  return (
    <ShowcaseSection id="add-to-cart" title={specimens.addToCart.title} description={specimens.addToCart.description} icon="bag">
      <AddToCart quantity={quantity} onQuantityChange={setQuantity} maxQuantity={9} />
    </ShowcaseSection>
  );

}

export function ClapButtonPreview() {

  const [claps, setClaps] = useState(0);

  return (
    <ShowcaseSection id="clap-button" title={specimens.clap.title} description={specimens.clap.description} icon="clap">
      <div className="pt-6">
        <ClapButton
          count={24 + claps}
          claps={claps}
          maxClaps={12}
          onClap={() => { setClaps((current) => Math.min(12, current + 1)); }}
        />
      </div>
    </ShowcaseSection>
  );

}

export function ConfettiPreview() {

  const [celebrations, setCelebrations] = useState(0);

  return (
    <ShowcaseSection id="confetti" title={specimens.confetti.title} description={specimens.confetti.description} icon="sparkles">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          onClick={(event) => {

            playConfetti(event.currentTarget);
            setCelebrations((count) => count + 1);

          }}
        >
          <UiIcon name="sparkles" />
          {copy.celebrateLabel}
        </Button>
        <span role="status" className="text-sm text-success-primary">
          {celebrations > 0 && <span key={celebrations}>{copy.celebrationStatus}</span>}
        </span>
      </div>
    </ShowcaseSection>
  );

}

export function DownloadButtonPreview() {

  async function downloadSample(report: (progress: number) => void, signal: AbortSignal) {

    const steps = 8;
    for (let step = 1; step <= steps; step += 1) {

      const pause = new Promise<void>((resolve) => window.setTimeout(resolve, 110));
      await pause;
      if (signal.aborted) { return; }
      report(step / steps);

    }
    const url = URL.createObjectURL(new Blob([copy.downloadFileData], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = copy.downloadFileNameData;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  }

  return (
    <ShowcaseSection id="download-button" title={specimens.download.title} description={specimens.download.description} icon="arrowDown">
      <DownloadButton onDownload={downloadSample} />
    </ShowcaseSection>
  );

}

export function PollVotePreview() {

  const [vote, setVote] = useState<PreviewPollOption | null>(null);
  return (
    <ShowcaseSection id="poll-vote" title={specimens.poll.title} description={specimens.poll.description} icon="chart">
      <PollVote label={copy.pollQuestion} options={pollOptions} value={vote} onValueChange={setVote} />
    </ShowcaseSection>
  );

}

export function ReactionPickerPreview() {

  const [reaction, setReaction] = useState<PreviewReaction | null>(null);
  return (
    <ShowcaseSection id="reaction-picker" title={specimens.reaction.title} description={specimens.reaction.description} icon="smile">
      <div>
        <ReactionPicker items={reactions} value={reaction} onAction={(next) => setReaction(next === reaction ? null : next)} />
      </div>
    </ShowcaseSection>
  );

}

export function TaskCheckPreview() {

  return (
    <ShowcaseSection id="task-check" title={specimens.task.title} description={specimens.task.description} icon="checklist">
      <TaskCheck label={copy.taskLabel} description={copy.taskDescription} />
    </ShowcaseSection>
  );

}
