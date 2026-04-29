/**
 * Pagination component for list views.
 * Server-component friendly - uses URL search params for state.
 */

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

function pageUrl(baseUrl: string, page: number): string {
  const url = new URL(baseUrl, 'http://localhost');
  url.searchParams.set('page', String(page));
  return `${url.pathname}${url.search}`;
}

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];

  if (current > 3) pages.push('ellipsis');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) pages.push('ellipsis');

  pages.push(total);
  return pages;
}

/**
 * Renders page navigation with prev/next and numbered pages.
 * Uses <a> tags with href for server-side rendering.
 */
export function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  const linkClasses = 'inline-flex h-8 w-8 items-center justify-center rounded text-sm';
  const activeClasses = 'bg-blue-600 text-white font-medium';
  const inactiveClasses = 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800';
  const disabledClasses = 'pointer-events-none text-gray-300 dark:text-gray-600';

  return (
    <nav className="flex items-center justify-center gap-1 py-4" aria-label="Pagination">
      {/* Previous */}
      <a
        href={currentPage > 1 ? pageUrl(baseUrl, currentPage - 1) : undefined}
        className={`inline-flex h-8 items-center rounded px-2 text-sm ${
          currentPage <= 1 ? disabledClasses : inactiveClasses
        }`}
        aria-disabled={currentPage <= 1}
      >
        &larr; Prev
      </a>

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === 'ellipsis' ? (
          <span key={`ellipsis-${i}`} className="inline-flex h-8 w-8 items-center justify-center text-sm text-gray-400">
            &hellip;
          </span>
        ) : (
          <a
            key={page}
            href={pageUrl(baseUrl, page)}
            className={`${linkClasses} ${page === currentPage ? activeClasses : inactiveClasses}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </a>
        )
      )}

      {/* Next */}
      <a
        href={currentPage < totalPages ? pageUrl(baseUrl, currentPage + 1) : undefined}
        className={`inline-flex h-8 items-center rounded px-2 text-sm ${
          currentPage >= totalPages ? disabledClasses : inactiveClasses
        }`}
        aria-disabled={currentPage >= totalPages}
      >
        Next &rarr;
      </a>
    </nav>
  );
}
