/**
 * Submission detail page.
 * Shows full submission with reviews, comments, documents, and status history.
 * Available actions shown based on workflow state + user role.
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Submission Detail - ResearchReview',
};

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireSession();
  const { id } = await params;

  // TODO: call getSubmissionDetail(id)
  // TODO: handle not found / unauthorized

  return (
    <div className="space-y-6">
      {/* Header with title, status badge, and action buttons */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Submission Title Placeholder</h1>
          <p className="text-sm text-gray-500 mt-1">Protocol Type - Category - Version 1</p>
        </div>
        <div className="flex gap-2">
          {/* TODO: WorkflowActions component - renders available actions as buttons */}
          <p className="text-sm text-gray-500">Action buttons stub</p>
        </div>
      </div>

      {/* Status badge and timeline */}
      {/* TODO: StatusBadge + StatusTimeline components */}
      <div className="rounded-lg border p-4">
        <p className="text-sm text-gray-500">Status timeline stub - visual workflow progress</p>
      </div>

      {/* Tab navigation: Details | Reviews | Comments | Documents | History */}
      {/* TODO: Implement as tabs or sections */}
      <div className="border-b">
        <nav className="flex gap-4">
          <span className="border-b-2 border-blue-600 pb-2 text-sm font-medium">Details</span>
          <span className="pb-2 text-sm text-gray-500">Reviews</span>
          <span className="pb-2 text-sm text-gray-500">Comments</span>
          <span className="pb-2 text-sm text-gray-500">Documents</span>
          <span className="pb-2 text-sm text-gray-500">History</span>
        </nav>
      </div>

      {/* Content area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <section className="rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-2">Abstract</h2>
            <p className="text-sm text-gray-500">Submission abstract placeholder</p>
          </section>

          <section className="rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-2">Methodology</h2>
            <p className="text-sm text-gray-500">Methodology placeholder</p>
          </section>

          <section className="rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-2">Risk Assessment</h2>
            <p className="text-sm text-gray-500">Risk assessment placeholder</p>
          </section>
        </div>

        {/* Sidebar (1/3) */}
        <div className="space-y-6">
          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Submission Info</h3>
            {/* TODO: key/value pairs for metadata */}
            <p className="text-sm text-gray-500">Author, PI, dates, funding stub</p>
          </section>

          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Documents</h3>
            {/* TODO: DocumentList component */}
            <p className="text-sm text-gray-500">Document list stub</p>
          </section>

          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Reviewers</h3>
            {/* TODO: ReviewerList component */}
            <p className="text-sm text-gray-500">Assigned reviewers stub</p>
          </section>
        </div>
      </div>
    </div>
  );
}
