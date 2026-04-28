/**
 * Reviews page - shows reviewer's assigned and completed reviews.
 * For chairs, shows the committee review queue.
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reviews - ResearchReview',
};

export default async function ReviewsPage() {
  const session = await requireSession();

  // TODO: call getMyAssignments() for reviewers
  // TODO: for chairs, show committee queue (submissions in COMMITTEE_REVIEW status)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Reviews</h1>

      {/* Pending reviews - urgent/overdue first */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Pending</h2>
        <div className="rounded-lg border">
          {/* TODO: ReviewAssignmentCard components */}
          <p className="p-4 text-sm text-gray-500">Pending review assignments stub</p>
        </div>
      </section>

      {/* Completed reviews */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Completed</h2>
        <div className="rounded-lg border">
          {/* TODO: completed assignment cards with decision badges */}
          <p className="p-4 text-sm text-gray-500">Completed reviews stub</p>
        </div>
      </section>
    </div>
  );
}
