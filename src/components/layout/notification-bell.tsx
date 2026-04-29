'use client';

/**
 * NotificationBell - header notification icon with unread count badge.
 * Shows a dropdown of recent notifications on click.
 *
 * Features:
 * - Bell icon with unread count badge
 * - Click opens dropdown with recent notifications
 * - Each notification: title, body preview, timestamp, link
 * - "Mark as read" on click
 * - "View all" links to /notifications page
 * - Polls for new notifications (or uses server action on mount)
 */

interface NotificationBellProps {
  initialUnreadCount?: number;
}

/**
 * Renders the notification bell icon in the header.
 * TODO: Implement with:
 * - Fetch unread count on mount via server action
 * - Bell SVG icon with count badge overlay
 * - Click toggles dropdown panel
 * - Dropdown lists recent notifications with title + timestamp
 * - Click notification → mark as read + navigate to link
 * - "View all" footer link to /notifications
 */
export function NotificationBell({ initialUnreadCount = 0 }: NotificationBellProps) {
  // TODO: implement notification bell UI
  // - useState for isOpen, notifications list, unread count
  // - useEffect to fetch unread count on mount
  // - Click handler to toggle dropdown
  // - Click-outside handler to close dropdown

  return (
    <div className="relative">
      {/* Bell icon */}
      <button
        type="button"
        className="relative rounded-md p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        aria-label="Notifications"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
          />
        </svg>

        {/* Unread count badge */}
        {initialUnreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {initialUnreadCount > 9 ? '9+' : initialUnreadCount}
          </span>
        )}
      </button>

      {/* Dropdown stub - implement with notification list */}
    </div>
  );
}
