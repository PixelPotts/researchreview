/**
 * Admin - User management page.
 * List all users, manage roles, activate/deactivate accounts.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'User Management - ResearchReview',
};

export default async function AdminUsersPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_USERS);

  // TODO: call listUsers with pagination

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Management</h1>
        {/* TODO: Invite user button / form */}
      </div>

      {/* Search/filter bar */}
      <div className="rounded-lg border p-4">
        <p className="text-sm text-gray-500">Search by name/email, filter by role/status stub</p>
      </div>

      {/* Users table */}
      {/* TODO: UserTable component with inline role editing */}
      <div className="rounded-lg border">
        <table className="w-full">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Roles</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="px-4 py-8 text-center text-sm text-gray-500">
                User table stub
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
