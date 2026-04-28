/**
 * Review form page.
 * Reviewer reads the submission and submits their review decision.
 * Shows submission details alongside the review form.
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Submit Review - ResearchReview',
};

export default async function ReviewFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireSession();
  const { id } = await params;

  // TODO: fetch assignment + submission details
  // TODO: verify this reviewer is assigned

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left: submission content (scrollable) */}
      <div className="space-y-4 max-h-screen overflow-y-auto sticky top-0">
        <h2 className="text-lg font-semibold">Submission Content</h2>
        {/* TODO: read-only submission detail view */}
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Submission content stub (read-only view for reviewer)</p>
        </div>
      </div>

      {/* Right: review form */}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Submit Review</h1>

        {/* TODO: ReviewForm component with:
            - Decision radio buttons (approve, reject, revisions needed, defer)
            - Summary textarea (required)
            - Risk level selector
            - Conditions textarea (shown when decision is approve)
            - Private notes textarea (visible only to other reviewers/admin)
        */}
        <form className="space-y-6">
          <section className="rounded-lg border p-6 space-y-4">
            <h2 className="text-lg font-semibold">Decision</h2>
            <p className="text-sm text-gray-500">Decision radio buttons stub</p>
          </section>

          <section className="rounded-lg border p-6 space-y-4">
            <h2 className="text-lg font-semibold">Review Summary</h2>
            <p className="text-sm text-gray-500">Summary textarea stub (min 20 chars)</p>
          </section>

          <section className="rounded-lg border p-6 space-y-4">
            <h2 className="text-lg font-semibold">Private Notes</h2>
            <p className="text-sm text-gray-500">Internal notes stub (reviewer/admin eyes only)</p>
          </section>

          <div className="flex justify-between">
            <button type="button" className="rounded-md border px-4 py-2 text-sm">
              Decline Assignment
            </button>
            <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm">
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
