/**
 * Admin - Compliance reports and analytics.
 * Uses CSS-only visualizations (no chart library).
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { DUMMY_COMPLIANCE_REPORT } from '@/lib/dummy-data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reports - ResearchReview',
};

export default async function AdminReportsPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_VIEW_REPORTS);

  const report = DUMMY_COMPLIANCE_REPORT;
  const approvalRate = report.totalSubmissions > 0
    ? Math.round((report.approvedCount / report.totalSubmissions) * 100)
    : 0;

  // For bar charts
  const maxByType = Math.max(...Object.values(report.byProtocolType), 1);
  const maxByStatus = Math.max(...Object.values(report.byStatus), 1);
  const maxMonthly = Math.max(...report.monthlyTrend.map((m) => m.count), 1);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Compliance Reports</h1>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-4">
          <p className="text-sm text-gray-500">Total Submissions</p>
          <p className="text-2xl font-bold">{report.totalSubmissions}</p>
        </div>
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-4">
          <p className="text-sm text-gray-500">Approval Rate</p>
          <p className="text-2xl font-bold">{approvalRate}%</p>
        </div>
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-4">
          <p className="text-sm text-gray-500">Avg Review Time</p>
          <p className="text-2xl font-bold">{report.avgReviewDays} days</p>
        </div>
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-4">
          <p className="text-sm text-gray-500">Rejected</p>
          <p className="text-2xl font-bold">{report.rejectedCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By protocol type */}
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-6 space-y-4">
          <h2 className="text-sm font-semibold">By Protocol Type</h2>
          <div className="space-y-3">
            {Object.entries(report.byProtocolType).map(([type, count]) => (
              <div key={type} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{type.replace(/_/g, ' ')}</span>
                  <span className="font-medium">{count}</span>
                </div>
                <div className="h-3 w-full rounded-full bg-gray-100">
                  <div
                    className="h-3 rounded-full bg-blue-500 transition-all"
                    style={{ width: `${(count / maxByType) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By status */}
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-6 space-y-4">
          <h2 className="text-sm font-semibold">By Status</h2>
          <div className="space-y-3">
            {Object.entries(report.byStatus).map(([status, count]) => {
              const colors: Record<string, string> = {
                draft: 'bg-gray-400', submitted: 'bg-blue-500', assigned: 'bg-indigo-500',
                under_review: 'bg-yellow-500', revisions_requested: 'bg-orange-500',
                resubmitted: 'bg-blue-400', committee_review: 'bg-purple-500',
                approved: 'bg-green-500', rejected: 'bg-red-500',
              };
              return (
                <div key={status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">{status.replace(/_/g, ' ')}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-gray-100">
                    <div
                      className={`h-3 rounded-full ${colors[status] || 'bg-gray-400'} transition-all`}
                      style={{ width: `${(count / maxByStatus) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly trend */}
        <div className="rounded-lg border bg-white dark:bg-gray-900 p-6 space-y-4 lg:col-span-2">
          <h2 className="text-sm font-semibold">Monthly Submission Trend</h2>
          <div className="flex items-end gap-2 h-40">
            {report.monthlyTrend.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-medium">{m.count}</span>
                <div
                  className="w-full rounded-t bg-blue-500 transition-all"
                  style={{ height: `${(m.count / maxMonthly) * 100}%`, minHeight: '4px' }}
                />
                <span className="text-[10px] text-gray-500 text-center">{m.month.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
