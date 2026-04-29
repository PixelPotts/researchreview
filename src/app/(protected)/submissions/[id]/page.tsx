/**
 * Submission detail page.
 * Full submission view with metadata, content, documents, reviews, comments, status timeline.
 */

import { requireSession } from '@/lib/auth';
import { StatusBadge } from '@/components/ui/status-badge';
import { getDummySubmissionDetail } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import { formatDistanceToNow, format } from 'date-fns';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { SubmissionStatusType } from '@/types';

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

  const submission = getDummySubmissionDetail(id);
  if (!submission) notFound();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <StatusBadge status={submission.status as SubmissionStatusType} />
            <span className="text-xs text-gray-500">v{submission.version}</span>
          </div>
          <h1 className="text-2xl font-bold">{submission.title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {submission.protocolType.replace(/_/g, ' ')} &middot; {submission.category.replace(/_/g, ' ')} &middot; by {submission.authorName}
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          {submission.availableActions.map((action) => (
            <button
              key={action.action}
              type="button"
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                action.isDestructive
                  ? 'border border-red-300 text-red-700 hover:bg-red-50'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {submission.abstract && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-6">
              <h2 className="text-lg font-semibold mb-3">Abstract</h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.abstract}</p>
            </section>
          )}

          {submission.methodology && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-6">
              <h2 className="text-lg font-semibold mb-3">Methodology</h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.methodology}</p>
            </section>
          )}

          {submission.riskAssessment && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-6">
              <h2 className="text-lg font-semibold mb-3">Risk Assessment</h2>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{submission.riskAssessment}</p>
            </section>
          )}

          {/* Reviews */}
          {submission.reviews.length > 0 && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-6 space-y-4">
              <h2 className="text-lg font-semibold">Reviews ({submission.reviews.length})</h2>
              {submission.reviews.map((review) => (
                <div key={review.id} className="rounded-md border p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{review.reviewerName}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      review.decision === 'approve' ? 'bg-green-100 text-green-700'
                        : review.decision === 'reject' ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {review.decision.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{review.summary}</p>
                  {review.riskLevel && (
                    <p className="text-xs text-gray-500">Risk Level: <span className="font-medium">{review.riskLevel}</span></p>
                  )}
                  {review.conditions && (
                    <div className="rounded bg-amber-50 border border-amber-200 p-2">
                      <p className="text-xs font-medium text-amber-800">Conditions:</p>
                      <p className="text-xs text-amber-700">{review.conditions}</p>
                    </div>
                  )}
                  <time className="text-xs text-gray-400">{formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}</time>
                </div>
              ))}
            </section>
          )}

          {/* Comments */}
          {submission.comments.length > 0 && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-6 space-y-4">
              <h2 className="text-lg font-semibold">Comments ({submission.comments.length})</h2>
              {submission.comments.map((comment) => (
                <div key={comment.id} className={`rounded-md p-3 ${
                  comment.isInternal
                    ? 'border border-amber-200 bg-amber-50'
                    : 'border'
                }`}>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="font-medium text-gray-900">{comment.authorName}</span>
                    <span>&middot;</span>
                    <time>{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</time>
                    {comment.isInternal && <span className="rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">INTERNAL</span>}
                  </div>
                  <p className="mt-1 text-sm">{comment.body}</p>
                  {comment.replies.length > 0 && (
                    <div className="mt-2 ml-4 space-y-2 border-l-2 border-gray-200 pl-3">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="text-sm">
                          <span className="font-medium text-xs">{reply.authorName}</span>
                          <span className="text-xs text-gray-500 ml-1">{formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}</span>
                          <p className="text-sm mt-0.5">{reply.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Metadata */}
          <section className="rounded-lg border bg-white dark:bg-gray-900 p-4 space-y-3">
            <h3 className="text-sm font-semibold">Submission Info</h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Author</dt>
                <dd className="font-medium">{submission.authorName}</dd>
              </div>
              {submission.piName && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">PI</dt>
                  <dd className="font-medium">{submission.piName}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-gray-500">Protocol Type</dt>
                <dd>{submission.protocolType.replace(/_/g, ' ')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Category</dt>
                <dd>{submission.category.replace(/_/g, ' ')}</dd>
              </div>
              {submission.fundingSource && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Funding</dt>
                  <dd className="text-right">{submission.fundingSource}</dd>
                </div>
              )}
              {submission.startDate && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">Start</dt>
                  <dd>{format(new Date(submission.startDate), 'MMM d, yyyy')}</dd>
                </div>
              )}
              {submission.endDate && (
                <div className="flex justify-between">
                  <dt className="text-gray-500">End</dt>
                  <dd>{format(new Date(submission.endDate), 'MMM d, yyyy')}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-gray-500">Created</dt>
                <dd>{formatDistanceToNow(new Date(submission.createdAt), { addSuffix: true })}</dd>
              </div>
            </dl>
          </section>

          {/* Documents */}
          <section className="rounded-lg border bg-white dark:bg-gray-900 p-4 space-y-3">
            <h3 className="text-sm font-semibold">Documents ({submission.documents.length})</h3>
            {submission.documents.length === 0 ? (
              <p className="text-xs text-gray-500">No documents uploaded</p>
            ) : (
              <ul className="space-y-2">
                {submission.documents.map((doc) => (
                  <li key={doc.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-xs">{doc.filename}</p>
                      {doc.label && <span className="text-[10px] text-gray-500">{doc.label} v{doc.version}</span>}
                    </div>
                    <span className="text-xs text-gray-400">{(doc.sizeBytes / 1024).toFixed(0)} KB</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Status timeline */}
          {submission.statusHistory.length > 0 && (
            <section className="rounded-lg border bg-white dark:bg-gray-900 p-4 space-y-3">
              <h3 className="text-sm font-semibold">Status History</h3>
              <div className="space-y-3">
                {submission.statusHistory.map((t, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5" />
                      {i < submission.statusHistory.length - 1 && <div className="w-px flex-1 bg-gray-200" />}
                    </div>
                    <div className="pb-3">
                      <div className="flex items-center gap-2">
                        <StatusBadge status={t.toStatus as SubmissionStatusType} />
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {t.actorName && <span>{t.actorName} &middot; </span>}
                        {formatDistanceToNow(new Date(t.createdAt), { addSuffix: true })}
                      </p>
                      {t.note && <p className="text-xs text-gray-600 mt-1">{t.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
