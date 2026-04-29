/**
 * Notifications page - full list of all user notifications.
 * Shows all notifications with pagination and read/unread filtering.
 */

import { requireSession } from '@/lib/auth';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Notifications - ResearchReview',
};

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[]>>;
}) {
  const session = await requireSession();
  const params = await searchParams;

  // TODO: call getUserNotifications with pagination + unreadOnly filter

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notifications</h1>
        <div className="flex gap-2">
          {/* TODO: "Mark all as read" button */}
          <button className="rounded-md border px-4 py-2 text-sm">
            Mark All as Read
          </button>
          {/* TODO: Unread only toggle */}
        </div>
      </div>

      {/* Notification list */}
      <div className="divide-y rounded-lg border">
        {/* TODO: Map over notifications */}
        <div className="p-4 text-center text-sm text-gray-500">
          Notification list stub - implement with getUserNotifications data
        </div>
      </div>

      {/* Pagination */}
      {/* TODO: Pagination component */}
    </div>
  );
}
