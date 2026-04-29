/**
 * Submissions list page.
 * Shows filterable, paginated table of submissions.
 */

import { requireSession } from '@/lib/auth';
import { StatusBadge } from '@/components/ui/status-badge';
import { Pagination } from '@/components/ui/pagination';
import { DUMMY_SUBMISSIONS } from '@/lib/dummy-data';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import type { Metadata } from 'next';
import type { SubmissionStatusType } from '@/types';

export const metadata: Metadata = {
  title: 'Submissions - ResearchReview',
};

export default async function SubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[]>>;
}) {
  const session = await requireSession();
  const params = await searchParams;

  const statusFilter = params.status as string | undefined;
  const searchQuery = (params.search as string)?.toLowerCase();
  const page = Number(params.page) || 1;
  const pageSize = 10;

  // Filter submissions
  let filtered = [...DUMMY_SUBMISSIONS];
  if (statusFilter) {
    filtered = filtered.filter((s) => s.status === statusFilter);
  }
  if (searchQuery) {
    filtered = filtered.filter(
      (s) =>
        s.title.toLowerCase().includes(searchQuery) ||
        s.authorName.toLowerCase().includes(searchQuery)
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const items = filtered.slice((page - 1) * pageSize, page * pageSize);

  const isResearcher = session.user.roles.includes('researcher');

  // Status counts for filter chips
  const statusCounts: Record<string, number> = {};
  DUMMY_SUBMISSIONS.forEach((s) => {
    statusCounts[s.status] = (statusCounts[s.status] || 0) + 1;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Submissions</h1>
        {isResearcher && (
          <Link
            href="/submissions/new"
            className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-700"
          >
            New Submission
          </Link>
        )}
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 flex-wrap">
        <Link
          href="/submissions"
          className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
            !statusFilter ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
          }`}
        >
          All ({DUMMY_SUBMISSIONS.length})
        </Link>
        {Object.entries(statusCounts).map(([status, count]) => (
          <Link
            key={status}
            href={`/submissions?status=${status}`}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
              statusFilter === status ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            {status.replace(/_/g, ' ')} ({count})
          </Link>
        ))}
      </div>

      {/* Search */}
      <form className="flex gap-2" action="/submissions" method="get">
        {statusFilter && <input type="hidden" name="status" value={statusFilter} />}
        <input
          type="text"
          name="search"
          defaultValue={searchQuery}
          className="flex-1 rounded-md border px-3 py-2 text-sm"
          placeholder="Search by title or author..."
        />
        <button type="submit" className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50">
          Search
        </button>
      </form>

      {/* Table */}
      <div className="rounded-lg border bg-white dark:bg-gray-900 overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Author</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-sm text-gray-500">
                  No submissions found.{' '}
                  {isResearcher && (
                    <Link href="/submissions/new" className="text-blue-600 hover:underline">
                      Create your first submission
                    </Link>
                  )}
                </td>
              </tr>
            ) : (
              items.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/submissions/${sub.id}`} className="text-sm font-medium text-blue-600 hover:underline">
                      {sub.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {sub.protocolType.replace(/_/g, ' ')}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={sub.status as SubmissionStatusType} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{sub.authorName}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {formatDistanceToNow(new Date(sub.createdAt), { addSuffix: true })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={totalPages} baseUrl="/submissions" />
    </div>
  );
}
