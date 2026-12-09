export interface PollVoteOption<T extends string> {
  id: T;
  label: string;
  votes: number;
}
