/**
 * Permission checking utilities.
 * Provides both imperative checks and a guard pattern for server actions.
 */

import { rolesConfig } from '@/conf/roles';
import type { RoleType, PermissionType } from '@/conf/roles';
import type { SessionUser } from '@/types';

/**
 * Check if a user (by their roles) has a specific permission.
 */
export function userHasPermission(user: SessionUser, permission: PermissionType): boolean {
  return user.permissions.includes(permission);
}

/**
 * Check if a user has ANY of the given permissions.
 */
export function userHasAnyPermission(user: SessionUser, permissions: PermissionType[]): boolean {
  return permissions.some((p) => user.permissions.includes(p));
}

/**
 * Check if a user has ALL of the given permissions.
 */
export function userHasAllPermissions(user: SessionUser, permissions: PermissionType[]): boolean {
  return permissions.every((p) => user.permissions.includes(p));
}

/**
 * Check if a user has a specific role.
 */
export function userHasRole(user: SessionUser, role: RoleType): boolean {
  return user.roles.includes(role);
}

/**
 * Guard function for server actions.
 * Throws an error if the user lacks the required permission.
 * Use at the top of server actions:
 *   const session = await requireSession();
 *   requirePermission(session.user, Permission.SUBMISSION_CREATE);
 */
export function requirePermission(user: SessionUser, permission: PermissionType): void {
  if (!userHasPermission(user, permission)) {
    throw new Error(`Forbidden: missing permission "${permission}"`);
  }
}

/**
 * Check if a user can access a specific submission.
 * Researchers can only see their own; reviewers only assigned ones; admin/chair see all.
 */
export function canAccessSubmission(
  user: SessionUser,
  submission: { authorId: string; piId?: string | null },
  assignedReviewerIds: string[] = []
): boolean {
  // Admin and chair can see everything
  if (userHasRole(user, 'admin') || userHasRole(user, 'chair')) return true;

  // Author or PI can see their own
  if (submission.authorId === user.id || submission.piId === user.id) return true;

  // Assigned reviewers can see
  if (userHasRole(user, 'reviewer') && assignedReviewerIds.includes(user.id)) return true;

  return false;
}
