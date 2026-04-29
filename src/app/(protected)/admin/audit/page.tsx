/**
 * Admin - Audit log page.
 * Shows filterable, paginated system audit trail.
 * Required for compliance: tracks who did what, when.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Audit Log - ResearchReview',
};

export default async function AdminAuditPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[]>>;
}) {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_AUDIT_LOG);
  const params = await searchParams;

  // TODO: parse searchParams for filters (resource, action, dateFrom, dateTo, page)
  // TODO: call getAuditLog with filters

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Audit Log</h1>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap rounded-lg border p-4">
        <p className="text-sm text-gray-500">
          Filters stub - date range, resource type dropdown, action text search
        </p>
      </div>

      {/* Audit log table */}
      <div className="rounded-lg border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Timestamp</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actor</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Action</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Resource</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Resource ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="px-4 py-8 text-center text-sm text-gray-500">
                Audit log table stub - implement with data from getAuditLog
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {/* TODO: Pagination component */}
    </div>
  );
}
