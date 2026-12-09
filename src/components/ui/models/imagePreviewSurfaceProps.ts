import type { ImageMosaicItem } from './imageMosaicItem';

export interface ImagePreviewSurfaceProps {
  image: ImageMosaicItem | null;
  onStep?: (direction: -1 | 1) => void;
}
