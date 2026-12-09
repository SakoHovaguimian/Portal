export interface ClapButtonProps {
  count: number;
  claps: number;
  onClap: () => void;
  maxClaps?: number;
  label?: string;
  disabled?: boolean;
  className?: string;
}
