'use client';

import { useId } from 'react';
import type { CSSProperties } from 'react';

import { cn } from '../lib/cn';
import type { PollVoteOption } from '../models/pollVoteOption';
import type { PollVoteProps } from '../models/pollVoteProps';
import { microInteractionStrings } from '@/strings';

import { AnimatedCounter } from './AnimatedCounter';
import { UiIcon } from './UiIcon';
import styles from './PollVote.module.css';

const copy = microInteractionStrings.poll;

export function PollVote<T extends string>({
  label,
  options,
  value,
  onValueChange,
  disabled,
  className,
}: PollVoteProps<T>) {

  const id = useId();
  const selection = options.find((option) => option.id === value);
  const hasResults = Boolean(selection);
  const total = options.reduce((sum, option) => sum + option.votes, hasResults ? 1 : 0);

  function getShare(option: PollVoteOption<T>) {
    return total > 0 ? (option.votes + Number(option === selection)) / total : 0;
  }

  function renderOption(option: PollVoteOption<T>, index: number) {

    const selected = option === selection;
    const share = getShare(option);
    const percentage = Math.round(share * 100);
    const style = {
      '--poll-fill': `${hasResults ? share * 100 : 0}%`,
      '--poll-stagger': selected ? 0 : Math.min(index + 1, 4),
    } as CSSProperties;

    return (
      <button
        key={option.id}
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        aria-label={hasResults ? copy.selectionSummary(option.label, copy.percentageLabel(percentage)) : option.label}
        onClick={() => {

          if (!selected) { onValueChange(option.id); }

        }}
        className={styles.option}
        style={style}
      >
        <span aria-hidden="true" className={styles.fill} data-slot="poll-vote-fill" />
        <span className={styles.optionContent} aria-hidden="true">
          <span className={styles.mark}><UiIcon name="check" /></span>
          <span className={styles.label}>{option.label}</span>
          <span className={styles.share}>
            <AnimatedCounter value={hasResults ? percentage : 0} suffix={copy.percentageSuffixData} />
          </span>
        </span>
      </button>
    );

  }

  const rows = options.map(renderOption);

  return (
    <div
      role="group"
      aria-labelledby={`${id}-question`}
      data-slot="poll-vote"
      data-results={hasResults || undefined}
      className={cn(styles.poll, className)}
    >
      <p id={`${id}-question`} className="m-0 text-sm font-semibold text-primary wrap-anywhere">{label}</p>
      {rows}
      <p className="m-0 text-xs text-tertiary">{copy.votesLabel(total)}</p>
      <span role="status" className="sr-only">
        {selection ? copy.selectionSummary(selection.label, copy.percentageLabel(Math.round(getShare(selection) * 100))) : ''}
      </span>
    </div>
  );

}
