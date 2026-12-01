import React from 'react';

export interface PaginationBarProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly totalItems: number;
  readonly pageSize: number;
  readonly onPageChange: (page: number) => void;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(totalItems, currentPage * pageSize);

  return (
    <div className="px-5 py-3.5 border-t border-hairline-zinc dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <span className="font-body-sm text-body-sm text-secondary dark:text-zinc-400">
        Showing {start}–{end} of {totalItems} projects
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="px-3 py-1.5 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 disabled:opacity-40 hover:bg-soft-zinc dark:hover:bg-zinc-800 transition-colors"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pg) => (
          <button
            key={pg}
            type="button"
            onClick={() => onPageChange(pg)}
            className={`w-8 h-8 rounded-lg font-label-sm text-label-sm transition-colors ${
              pg === currentPage
                ? 'bg-mineral-teal text-pure-paper font-medium'
                : 'bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 text-graphite-surface dark:text-zinc-200 hover:bg-soft-zinc dark:hover:bg-zinc-800'
            }`}
          >
            {pg}
          </button>
        ))}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1.5 rounded-lg bg-pure-paper dark:bg-zinc-900 border border-hairline-zinc dark:border-zinc-700 font-body-sm text-body-sm text-graphite-surface dark:text-zinc-200 disabled:opacity-40 hover:bg-soft-zinc dark:hover:bg-zinc-800 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationBar;
