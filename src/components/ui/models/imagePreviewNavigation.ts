export interface ImagePreviewNavigation {
  index: number;
  count: number;
  onStep: (direction: -1 | 1) => void;
}
