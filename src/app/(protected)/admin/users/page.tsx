/**
 * Admin - User management page.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { DUMMY_USERS } from '@/lib/dummy-data';
import { formatDistanceToNow } from 'date-fns';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'User Management - ResearchReview',
};

export default async function AdminUsersPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_USERS);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-700">
          Invite User
        </button>
      </div>

      <div className="rounded-lg border bg-white dark:bg-gray-900 overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Roles</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Joined</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {DUMMY_USERS.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.title}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{user.department}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {user.roles.map((role) => (
                      <span
                        key={role}
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                          role === 'admin' ? 'bg-orange-100 text-orange-700'
                            : role === 'chair' ? 'bg-purple-100 text-purple-700'
                            : role === 'reviewer' ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    user.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">
                  {formatDistanceToNow(new Date(user.createdAt), { addSuffix: true })}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs text-blue-600 hover:underline">Edit Roles</button>
                    {user.isActive && user.id !== session.user.id && (
                      <button className="text-xs text-red-600 hover:underline">Deactivate</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
