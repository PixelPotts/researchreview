/**
 * Submissions list page.
 * Shows filterable, paginated list of submissions.
 * Content scoped by role: researchers see own, reviewers see assigned, admin sees all.
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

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

  // TODO: parse searchParams into SubmissionFilters via submissionFilterSchema
  // TODO: call searchSubmissions with appropriate role-based scoping
  // TODO: render SubmissionTable with filters panel

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Submissions</h1>
        {/* TODO: Only show for researchers */}
        <a href="/submissions/new" className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm">
          New Submission
        </a>
      </div>

      {/* Filter bar */}
      {/* TODO: SubmissionFilters component - status, type, category, date range, search */}
      <div className="flex gap-2 flex-wrap rounded-lg border p-4">
        <p className="text-sm text-gray-500">Filter controls stub - status, type, search, date range</p>
      </div>

      {/* Submissions table */}
      {/* TODO: SubmissionTable component - sortable columns, status badges, action menu */}
      <div className="rounded-lg border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Title</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Submitted</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
                Submissions table stub - implement with data from searchSubmissions
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {/* TODO: Pagination component */}
    </div>
  );
}
