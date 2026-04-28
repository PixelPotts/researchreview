/**
 * Pagination component for list views.
 * Server-component friendly - uses URL search params for state.
 */

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

/**
 * Renders page navigation with prev/next and numbered pages.
 * Updates URL search params on navigation (no client state needed).
 */
export function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
  if (totalPages <= 1) return null;

  // TODO: implement
  // - Previous button (disabled on page 1)
  // - Numbered page links with ellipsis for large ranges
  // - Next button (disabled on last page)
  // - Uses <a> tags with href for server-side rendering

  return (
    <nav className="flex items-center justify-center gap-2 py-4" aria-label="Pagination">
      <span className="text-sm text-gray-500">
        Page {currentPage} of {totalPages} - implement numbered pagination
      </span>
    </nav>
  );
}
