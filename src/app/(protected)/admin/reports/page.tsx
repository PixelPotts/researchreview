/**
 * Admin - Reports and analytics page.
 * Shows compliance metrics, trends, and exportable data.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reports - ResearchReview',
};

export default async function AdminReportsPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_VIEW_REPORTS);

  // TODO: call getComplianceReport with date range

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Compliance Reports</h1>
        {/* TODO: Date range picker, export button */}
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Total Submissions</p>
          <p className="text-2xl font-bold">--</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Approval Rate</p>
          <p className="text-2xl font-bold">--%</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Avg Review Time</p>
          <p className="text-2xl font-bold">-- days</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Active Protocols</p>
          <p className="text-2xl font-bold">--</p>
        </div>
      </div>

      {/* Charts */}
      {/* TODO: Submissions by status pie chart */}
      {/* TODO: Monthly submission trend line chart */}
      {/* TODO: Submissions by protocol type bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border p-6 h-64 flex items-center justify-center">
          <p className="text-sm text-gray-500">Status breakdown chart stub</p>
        </div>
        <div className="rounded-lg border p-6 h-64 flex items-center justify-center">
          <p className="text-sm text-gray-500">Monthly trend chart stub</p>
        </div>
      </div>

      {/* Data table with export */}
      <section className="rounded-lg border p-6">
        <h2 className="text-lg font-semibold mb-4">Detailed Data</h2>
        <p className="text-sm text-gray-500">Exportable data table stub (CSV/PDF export)</p>
      </section>
    </div>
  );
}
