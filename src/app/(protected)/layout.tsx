/**
 * Protected layout - wraps all authenticated pages.
 * Provides the app shell: sidebar navigation, header, and notification bell.
 */

import { requireSession } from '@/lib/auth';
import { NavLinks } from '@/components/layout/nav-links';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { NotificationBell } from '@/components/layout/notification-bell';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar navigation */}
      <aside className="w-64 border-r bg-white dark:bg-gray-900 p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-lg font-bold">ResearchReview</h1>
        </div>

        <div className="flex-1">
          <NavLinks userRoles={session.user.roles} />
        </div>

        {/* User info at bottom */}
        <div className="border-t pt-4 mt-4">
          <p className="text-sm font-medium">{session.user.name}</p>
          <p className="text-xs text-gray-500">{session.user.roles.join(', ')}</p>
        </div>
      </aside>

      {/* Main content area */}
      <main className="flex-1 overflow-auto">
        {/* Header with breadcrumbs and notifications */}
        <header className="border-b px-6 py-4 flex items-center justify-between">
          <Breadcrumbs />
          <div className="flex items-center gap-4">
            <NotificationBell />
          </div>
        </header>

        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
