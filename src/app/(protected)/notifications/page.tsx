/**
 * Notifications page - full list of all user notifications.
 */

import { requireSession } from '@/lib/auth';
import { DUMMY_NOTIFICATIONS } from '@/lib/dummy-data';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Notifications - ResearchReview',
};

export default async function NotificationsPage() {
  const session = await requireSession();

  const unreadCount = DUMMY_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-500 mt-1">{unreadCount} unread</p>
          )}
        </div>
        <button className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50">
          Mark All as Read
        </button>
      </div>

      <div className="rounded-lg border bg-white dark:bg-gray-900 divide-y">
        {DUMMY_NOTIFICATIONS.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No notifications yet.
          </div>
        ) : (
          DUMMY_NOTIFICATIONS.map((notif) => (
            <div
              key={notif.id}
              className={`px-6 py-4 ${!notif.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {!notif.read && <span className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />}
                    <h3 className={`text-sm ${!notif.read ? 'font-semibold' : 'font-medium'}`}>
                      {notif.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{notif.body}</p>
                  {notif.link && (
                    <Link href={notif.link} className="text-xs text-blue-600 hover:underline mt-1 inline-block">
                      View &rarr;
                    </Link>
                  )}
                </div>
                <time className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
                  {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                </time>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
