/**
 * Reviews page - reviewer's assigned and completed reviews.
 */

import { requireSession } from '@/lib/auth';
import { StatusBadge } from '@/components/ui/status-badge';
import { DUMMY_ASSIGNMENTS } from '@/lib/dummy-data';
import Link from 'next/link';
import { formatDistanceToNow, format } from 'date-fns';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Reviews - ResearchReview',
};

export default async function ReviewsPage() {
  const session = await requireSession();

  const pending = DUMMY_ASSIGNMENTS.filter((a) => !a.completed);
  const completed = DUMMY_ASSIGNMENTS.filter((a) => a.completed);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">My Reviews</h1>

      {/* Pending reviews */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          Pending <span className="text-sm font-normal text-gray-500">({pending.length})</span>
        </h2>
        {pending.length === 0 ? (
          <div className="rounded-lg border p-8 text-center text-sm text-gray-500">
            No pending review assignments. Check back later.
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map((assignment) => {
              const isOverdue = assignment.dueDate && assignment.dueDate < new Date();
              return (
                <div
                  key={assignment.id}
                  className={`rounded-lg border p-4 bg-white dark:bg-gray-900 ${
                    isOverdue ? 'border-red-300 bg-red-50 dark:bg-red-900/10' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <Link
                        href={`/reviews/${assignment.id}`}
                        className="text-sm font-medium text-blue-600 hover:underline"
                      >
                        {assignment.submissionTitle}
                      </Link>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span>Assigned {formatDistanceToNow(new Date(assignment.assignedAt), { addSuffix: true })}</span>
                        {assignment.dueDate && (
                          <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                            {isOverdue ? 'Overdue — was due ' : 'Due '}
                            {formatDistanceToNow(new Date(assignment.dueDate), { addSuffix: true })}
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href={`/reviews/${assignment.id}`}
                      className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                    >
                      Start Review
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed reviews */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">
          Completed <span className="text-sm font-normal text-gray-500">({completed.length})</span>
        </h2>
        {completed.length === 0 ? (
          <div className="rounded-lg border p-8 text-center text-sm text-gray-500">
            No completed reviews yet.
          </div>
        ) : (
          <div className="space-y-3">
            {completed.map((assignment) => (
              <div key={assignment.id} className="rounded-lg border p-4 bg-white dark:bg-gray-900 opacity-75">
                <div className="flex items-center justify-between">
                  <div>
                    <Link
                      href={`/submissions/${assignment.submissionId}`}
                      className="text-sm font-medium text-gray-700 hover:underline"
                    >
                      {assignment.submissionTitle}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      Completed {formatDistanceToNow(new Date(assignment.assignedAt), { addSuffix: true })}
                    </p>
                  </div>
                  <span className="rounded-full bg-green-100 text-green-700 px-2.5 py-0.5 text-xs font-medium">
                    Completed
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
