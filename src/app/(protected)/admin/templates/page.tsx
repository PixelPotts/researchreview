/**
 * Admin - Submission templates management.
 * Create, edit, and manage templates for different protocol types.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Templates - ResearchReview',
};

export default async function AdminTemplatesPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_TEMPLATES);

  // TODO: call listTemplates

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Submission Templates</h1>
        <button className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm">
          Create Template
        </button>
      </div>

      {/* Template cards grid */}
      {/* TODO: TemplateCard components with edit/deactivate actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-gray-500">Template cards stub</p>
        </div>
      </div>
    </div>
  );
}
