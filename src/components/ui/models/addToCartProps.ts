export interface AddToCartProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  maxQuantity?: number;
  label?: string;
  disabled?: boolean;
  className?: string;
}
