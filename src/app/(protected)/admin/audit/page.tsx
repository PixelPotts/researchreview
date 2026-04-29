/**
 * Admin - Audit log page.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { DUMMY_AUDIT_LOG } from '@/lib/dummy-data';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Audit Log - ResearchReview',
};

export default async function AdminAuditPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_AUDIT_LOG);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Audit Log</h1>

      <div className="rounded-lg border bg-white dark:bg-gray-900 overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Time</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actor</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Action</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Resource</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {DUMMY_AUDIT_LOG.map((entry) => (
              <tr key={entry.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                  {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                </td>
                <td className="px-4 py-3 text-sm font-medium">{entry.actorName}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-mono dark:bg-gray-800">
                    {entry.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="text-gray-600">{entry.resource}</span>
                  {entry.resourceId && (
                    <Link href={`/submissions/${entry.resourceId}`} className="ml-1 text-xs text-blue-600 hover:underline">
                      {entry.resourceId}
                    </Link>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500 max-w-48 truncate">
                  {entry.metadata ? JSON.stringify(entry.metadata) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
