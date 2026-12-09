import type { ButtonVariant } from './buttonVariant';

export interface DownloadButtonProps {
  onDownload: (report: (progress: number) => void, signal: AbortSignal) => void | Promise<void>;
  onError?: (error: unknown) => void;
  label?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
}
