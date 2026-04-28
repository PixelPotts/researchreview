/**
 * Protected layout - wraps all authenticated pages.
 * Provides the app shell: sidebar navigation, header, and notification bell.
 */

import { requireSession } from '@/lib/auth';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r bg-white dark:bg-gray-900 p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-lg font-bold">ResearchReview</h1>
        </div>

        {/* TODO: NavLinks component - role-aware navigation */}
        {/* Researcher: Dashboard, My Submissions, New Submission */}
        {/* Reviewer: Dashboard, My Reviews, Assigned Reviews */}
        {/* Chair: Dashboard, All Submissions, Committee Queue */}
        {/* Admin: Dashboard, Users, Templates, Reports, Audit Log */}
        <nav className="flex-1 space-y-1">
          <p className="text-xs text-gray-400">Navigation stub - implement role-based nav</p>
        </nav>

        {/* User info at bottom */}
        <div className="border-t pt-4 mt-4">
          <p className="text-sm font-medium">{session.user.name}</p>
          <p className="text-xs text-gray-500">{session.user.roles.join(', ')}</p>
        </div>
      </aside>

      {/* Main content area */}
      <main className="flex-1 overflow-auto">
        {/* Header with notifications */}
        <header className="border-b px-6 py-4 flex items-center justify-between">
          {/* TODO: Breadcrumbs component */}
          <div />
          {/* TODO: NotificationBell component */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Notifications stub</span>
          </div>
        </header>

        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
