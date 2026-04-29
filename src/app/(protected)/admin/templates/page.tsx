/**
 * Admin - Submission templates management.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { DUMMY_TEMPLATES } from '@/lib/dummy-data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Templates - ResearchReview',
};

export default async function AdminTemplatesPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_TEMPLATES);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Submission Templates</h1>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-700">
          Create Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DUMMY_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className={`rounded-lg border p-5 bg-white dark:bg-gray-900 space-y-3 ${
              !tpl.isActive ? 'opacity-60' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-sm font-semibold">{tpl.name}</h3>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                tpl.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              }`}>
                {tpl.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2">{tpl.description}</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="rounded bg-gray-100 px-1.5 py-0.5">{tpl.protocolType.replace(/_/g, ' ')}</span>
              <span className="rounded bg-gray-100 px-1.5 py-0.5">{tpl.category.replace(/_/g, ' ')}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <span className="text-xs text-gray-500">{tpl.submissionCount} submissions</span>
              <div className="flex gap-2">
                <button className="text-xs text-blue-600 hover:underline">Edit</button>
                <button className="text-xs text-gray-500 hover:underline">
                  {tpl.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
