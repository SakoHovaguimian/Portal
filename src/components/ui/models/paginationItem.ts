export type PaginationItem = number | {
  direction: 'back' | 'forward';
  first: number;
  last: number;
};
