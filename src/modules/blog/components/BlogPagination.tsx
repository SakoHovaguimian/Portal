'use client';

import { DirectoryPagination, Pagination } from '@/components/ui';
import { portalPublishingStrings } from '@/strings';

import type { BlogPaginationProps } from '../models/blogPaginationProps';

const copy = portalPublishingStrings.article;

export function BlogPagination({
  page,
  busy = false,
  onNavigateAction,
}: BlogPaginationProps) {

  const hasMore = page.offset + page.data.length < page.total;
  if (page.data.length > 0 && page.total > page.limit) {

    const current = Math.floor(page.offset / page.limit) + 1;
    const totalPages = Math.ceil(page.total / page.limit);
    return (
      <div className="grid min-w-0 gap-2">
        <Pagination
          totalPages={totalPages}
          page={current}
          disabled={busy}
          label={copy.paginationLabel}
          onPageChange={(target) => onNavigateAction((target - 1) * page.limit)}
        />
        <p className="m-0 text-sm text-tertiary tabular-nums" role="status">
          {copy.articleRangeHint(page.offset + 1, page.offset + page.data.length, page.total)}
        </p>
      </div>
    );

  }
  return (
    <DirectoryPagination
      count={page.data.length}
      busy={busy}
      label={copy.paginationLabel}
      page={{
        limit: page.limit,
        offset: page.offset,
        hasMore,
        nextOffset: hasMore ? page.offset + page.limit : null,
      }}
      range={(from, to) => copy.articleRangeHint(from, to, page.total)}
      onNavigate={onNavigateAction}
    />
  );

}
