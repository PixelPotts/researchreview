/**
 * Review detail page — submission content alongside review form.
 */

import { requireSession } from '@/lib/auth';
import { StatusBadge } from '@/components/ui/status-badge';
import { ReviewForm } from '@/components/reviews/review-form';
import { DUMMY_ASSIGNMENTS, getDummySubmissionDetail } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { SubmissionStatusType } from '@/types';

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

  const assignment = DUMMY_ASSIGNMENTS.find((a) => a.id === id);
  if (!assignment) notFound();

  const submission = getDummySubmissionDetail(assignment.submissionId);
  if (!submission) notFound();

  async function handleSubmitReview(data: FormData) {
    'use server';
    const { redirect } = await import('next/navigation');
    redirect('/reviews');
  }

  async function handleDecline() {
    'use server';
    const { redirect } = await import('next/navigation');
    redirect('/reviews');
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left: submission content */}
      <div className="space-y-4 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:sticky lg:top-0 lg:pr-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <StatusBadge status={submission.status as SubmissionStatusType} />
          </div>
          <h2 className="text-lg font-semibold">{submission.title}</h2>
          <p className="text-xs text-gray-500">by {submission.authorName} &middot; {submission.protocolType.replace(/_/g, ' ')}</p>
        </div>

        {submission.abstract && (
          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Abstract</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.abstract}</p>
          </section>
        )}

        {submission.methodology && (
          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Methodology</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.methodology}</p>
          </section>
        )}

        {submission.riskAssessment && (
          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Risk Assessment</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.riskAssessment}</p>
          </section>
        )}

        {submission.documents.length > 0 && (
          <section className="rounded-lg border p-4">
            <h3 className="text-sm font-semibold mb-2">Documents</h3>
            <ul className="space-y-1">
              {submission.documents.map((doc) => (
                <li key={doc.id} className="flex items-center justify-between text-sm">
                  <span>{doc.filename}</span>
                  <span className="text-xs text-gray-400">{(doc.sizeBytes / 1024).toFixed(0)} KB</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Right: review form */}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Submit Review</h1>
        <ReviewForm
          submissionId={assignment.submissionId}
          assignmentId={assignment.id}
          onSubmit={handleSubmitReview}
          onDecline={handleDecline}
        />
      </div>
    </div>
  );
}
