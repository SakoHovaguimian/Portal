import type { PaginationItem } from '../models/paginationItem';

export function paginationItems(page: number, total: number, siblings: number, boundaries: number): PaginationItem[] {

  const windowSize = siblings * 2 + boundaries * 2 + 3;
  if (total <= windowSize) {

    const pages = Array.from({ length: total }, (_, index) => index + 1);
    return pages;

  }
  const start = Math.max(boundaries + 2, Math.min(page - siblings, total - boundaries - siblings * 2 - 1));
  const end = Math.min(total - boundaries - 1, Math.max(page + siblings, boundaries + siblings * 2 + 2));
  const pages = new Set<number>([page]);

  for (let index = 1; index <= boundaries; index += 1) {

    pages.add(index);
    pages.add(total - index + 1);

  }
  for (let index = start; index <= end; index += 1) {
    pages.add(index);
  }

  const numbers = [...pages].sort((first, second) => first - second);
  const items: PaginationItem[] = [];
  for (const number of numbers) {

    const previous = items.at(-1);
    if (typeof previous === 'number' && number - previous === 2) {
      items.push(previous + 1);
    } else if (typeof previous === 'number' && number - previous > 2) {

      items.push({
        direction: number <= page ? 'back' : 'forward',
        first: previous + 1,
        last: number - 1,
      });

    }
    items.push(number);

  }
  return items;

}
