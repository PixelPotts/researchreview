'use client';

/**
 * Role-aware navigation links for the sidebar.
 * Shows different links based on user's roles.
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { RoleType } from '@/conf/roles';

interface NavItem {
  label: string;
  href: string;
  roles: RoleType[]; // which roles can see this link
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', roles: ['researcher', 'reviewer', 'chair', 'admin'] },
  { label: 'My Submissions', href: '/submissions', roles: ['researcher'] },
  { label: 'New Submission', href: '/submissions/new', roles: ['researcher'] },
  { label: 'My Reviews', href: '/reviews', roles: ['reviewer', 'chair'] },
  { label: 'All Submissions', href: '/submissions', roles: ['admin', 'chair'] },
  { label: 'Users', href: '/admin/users', roles: ['admin'] },
  { label: 'Templates', href: '/admin/templates', roles: ['admin'] },
  { label: 'Reports', href: '/admin/reports', roles: ['admin', 'chair'] },
  { label: 'Audit Log', href: '/admin/audit', roles: ['admin'] },
];

interface NavLinksProps {
  userRoles: RoleType[];
}

/**
 * Renders navigation links filtered by the user's roles.
 * Highlights the active link based on current pathname.
 */
export function NavLinks({ userRoles }: NavLinksProps) {
  const pathname = usePathname();

  const visibleItems = navItems.filter((item) =>
    item.roles.some((role) => userRoles.includes(role))
  );

  return (
    <nav className="space-y-1">
      {visibleItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
