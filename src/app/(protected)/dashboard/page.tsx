/**
 * Dashboard page - role-dependent landing page after login.
 */

import { requireSession } from '@/lib/auth';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { StatusBadge } from '@/components/ui/status-badge';
import { DUMMY_STATS, DUMMY_SUBMISSIONS, DUMMY_ASSIGNMENTS, DUMMY_AUDIT_LOG } from '@/lib/dummy-data';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard - ResearchReview',
};

export default async function DashboardPage() {
  const session = await requireSession();
  const { roles, name } = session.user;

  const isResearcher = roles.includes('researcher');
  const isReviewer = roles.includes('reviewer');
  const isAdmin = roles.includes('admin') || roles.includes('chair');

  // Action items based on role
  const actionItems: { label: string; description: string; href: string; urgent?: boolean }[] = [];

  if (isResearcher) {
    const drafts = DUMMY_SUBMISSIONS.filter((s) => s.status === 'draft');
    const revisions = DUMMY_SUBMISSIONS.filter((s) => s.status === 'revisions_requested');
    drafts.forEach((s) => actionItems.push({ label: s.title, description: 'Draft — not yet submitted', href: `/submissions/${s.id}` }));
    revisions.forEach((s) => actionItems.push({ label: s.title, description: 'Revisions requested — action needed', href: `/submissions/${s.id}`, urgent: true }));
  }
  if (isReviewer) {
    const pending = DUMMY_ASSIGNMENTS.filter((a) => !a.completed);
    const overdue = pending.filter((a) => a.dueDate && a.dueDate < new Date());
    overdue.forEach((a) => actionItems.push({ label: a.submissionTitle, description: 'Review overdue!', href: `/reviews/${a.id}`, urgent: true }));
    pending.filter((a) => !overdue.includes(a)).forEach((a) => actionItems.push({ label: a.submissionTitle, description: `Review due ${a.dueDate ? formatDistanceToNow(a.dueDate, { addSuffix: true }) : 'soon'}`, href: `/reviews/${a.id}` }));
  }
  if (isAdmin) {
    const unassigned = DUMMY_SUBMISSIONS.filter((s) => s.status === 'submitted');
    unassigned.forEach((s) => actionItems.push({ label: s.title, description: 'Submitted — needs reviewer assignment', href: `/submissions/${s.id}`, urgent: true }));
  }

  // Recent activity
  const recentActivity = DUMMY_AUDIT_LOG.slice(0, 8);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back, {name}</p>
      </div>

      <StatsCards stats={DUMMY_STATS} />

      {/* Action items */}
      <section className="rounded-lg border bg-white dark:bg-gray-900">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Action Required</h2>
        </div>
        {actionItems.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-gray-500">No items requiring your attention right now.</p>
        ) : (
          <ul className="divide-y">
            {actionItems.map((item, i) => (
              <li key={i}>
                <Link href={item.href} className="flex items-center justify-between px-6 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className={`text-xs ${item.urgent ? 'text-red-600 font-medium' : 'text-gray-500'}`}>{item.description}</p>
                  </div>
                  <span className="text-gray-400">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Recent activity */}
      <section className="rounded-lg border bg-white dark:bg-gray-900">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
        </div>
        <ul className="divide-y">
          {recentActivity.map((entry) => (
            <li key={entry.id} className="flex items-center gap-4 px-6 py-3">
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">{entry.actorName}</span>
                  {' '}{entry.action.replace('.', ' → ')}
                </p>
                {entry.resourceId && (
                  <Link href={`/submissions/${entry.resourceId}`} className="text-xs text-blue-600 hover:underline">
                    {entry.resourceId}
                  </Link>
                )}
              </div>
              <time className="text-xs text-gray-500 whitespace-nowrap">
                {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
              </time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
