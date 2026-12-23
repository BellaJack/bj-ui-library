/** A page number, or `null` for the pages left out. */
export interface PaginationItem {
  readonly key: string;
  readonly page: number | null;
}

/**
 * Pages to show around the current one. The first and the last page are always there, and the number
 * of items does not change from page to page, so the buttons stay in place while browsing.
 */
export function paginationItems(
  page: number,
  pageCount: number,
  siblingCount: number,
): PaginationItem[] {
  const range = (from: number, to: number) =>
    Array.from({ length: Math.max(to - from + 1, 0) }, (_, index) => from + index);
  const toItem = (value: number): PaginationItem => ({ key: `${value}`, page: value });

  // First page, last page, current page, its siblings on both sides and the two gaps.
  if (pageCount <= siblingCount * 2 + 5) {
    return range(1, pageCount).map(toItem);
  }

  const start = Math.min(Math.max(page - siblingCount, 3), pageCount - siblingCount * 2 - 2);
  const end = start + siblingCount * 2;

  return [
    toItem(1),
    start === 3 ? toItem(2) : { key: 'gap-start', page: null },
    ...range(start, end).map(toItem),
    end === pageCount - 2 ? toItem(pageCount - 1) : { key: 'gap-end', page: null },
    toItem(pageCount),
  ];
}
