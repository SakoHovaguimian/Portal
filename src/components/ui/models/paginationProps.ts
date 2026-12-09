export interface PaginationProps {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblings?: number;
  boundaries?: number;
  jump?: number;
  getHref?: (page: number) => string;
  label?: string;
  disabled?: boolean;
  className?: string;
}
