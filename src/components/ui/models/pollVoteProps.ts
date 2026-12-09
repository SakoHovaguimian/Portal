import type { PollVoteOption } from './pollVoteOption';

export interface PollVoteProps<T extends string> {
  label: string;
  options: readonly PollVoteOption<T>[];
  value: T | null;
  onValueChange: (value: T) => void;
  disabled?: boolean;
  className?: string;
}
