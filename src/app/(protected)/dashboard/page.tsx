/**
 * Dashboard page - the landing page after login.
 * Content is role-dependent:
 * - Researcher: their submissions, deadlines, action items
 * - Reviewer: assigned reviews, pending reviews, completed count
 * - Chair/Admin: system overview, bottlenecks, metrics
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard - ResearchReview',
};

export default async function DashboardPage() {
  const session = await requireSession();
  const { roles } = session.user;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats cards row */}
      {/* TODO: StatsCards component - shows 4 key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Submissions</p>
          <p className="text-2xl font-bold">--</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Pending Reviews</p>
          <p className="text-2xl font-bold">--</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Approved This Month</p>
          <p className="text-2xl font-bold">--</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Avg Review Time</p>
          <p className="text-2xl font-bold">-- days</p>
        </div>
      </div>

      {/* Action items / urgent queue */}
      {/* TODO: ActionItems component */}
      <section className="rounded-lg border p-6">
        <h2 className="text-lg font-semibold mb-4">Action Required</h2>
        <p className="text-sm text-gray-500">Items requiring your attention will appear here</p>
      </section>

      {/* Recent activity feed */}
      {/* TODO: ActivityFeed component */}
      <section className="rounded-lg border p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <p className="text-sm text-gray-500">Activity feed stub</p>
      </section>
    </div>
  );
}
