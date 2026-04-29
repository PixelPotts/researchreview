'use client';

/**
 * Breadcrumbs - navigation breadcrumb trail.
 * Parses the current pathname into clickable segments.
 *
 * Examples:
 * - /dashboard → Home > Dashboard
 * - /submissions/abc123 → Home > Submissions > SUB-abc123
 * - /admin/users → Home > Admin > Users
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Human-readable labels for path segments */
const segmentLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  submissions: 'Submissions',
  reviews: 'Reviews',
  admin: 'Admin',
  users: 'Users',
  templates: 'Templates',
  reports: 'Reports',
  audit: 'Audit Log',
  notifications: 'Notifications',
  new: 'New',
};

/**
 * Renders breadcrumb navigation based on current URL.
 * TODO: Implement with:
 * - Parse pathname into segments
 * - Map segments to human-readable labels
 * - For dynamic segments (IDs), show abbreviated form
 * - Render as clickable links with separator
 * - Last segment is not a link (current page)
 */
export function Breadcrumbs() {
  const pathname = usePathname();

  // TODO: implement breadcrumb rendering
  // - Split pathname into segments
  // - Build cumulative paths for each segment
  // - Map to labels using segmentLabels (or abbreviate IDs)
  // - Render with separator chevrons

  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500" aria-label="Breadcrumb">
      <Link href="/dashboard" className="hover:text-gray-700 dark:hover:text-gray-300">
        Home
      </Link>
      {segments.map((segment, i) => {
        const href = '/' + segments.slice(0, i + 1).join('/');
        const label = segmentLabels[segment] ?? segment;
        const isLast = i === segments.length - 1;

        return (
          <span key={href} className="flex items-center gap-1">
            <span className="text-gray-400">/</span>
            {isLast ? (
              <span className="font-medium text-gray-900 dark:text-gray-100">{label}</span>
            ) : (
              <Link href={href} className="hover:text-gray-700 dark:hover:text-gray-300">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
