/**
 * NextAuth configuration and session helpers.
 * Centralizes authentication setup so pages/actions just call getSession().
 */

import { authConfig } from '@/conf/auth';
import { Role, rolesConfig } from '@/conf/roles';
import type { RoleType, PermissionType } from '@/conf/roles';
import type { AppSession } from '@/types';

/**
 * Resolve all permissions for a set of roles.
 * Flattens role permissions into a deduplicated array.
 */
function resolvePermissions(roles: RoleType[]): PermissionType[] {
  const perms = new Set<PermissionType>();
  for (const role of roles) {
    const rolePerms = rolesConfig[role];
    if (Array.isArray(rolePerms)) {
      for (const p of rolePerms) perms.add(p);
    }
  }
  return Array.from(perms);
}

/**
 * Returns a mock admin session for dev bypass mode.
 * Has all 4 roles and every permission in the system.
 */
function getDevSession(): AppSession {
  const allRoles: RoleType[] = [Role.RESEARCHER, Role.REVIEWER, Role.CHAIR, Role.ADMIN];
  return {
    user: {
      id: 'dev-user-001',
      email: 'dev@localhost',
      name: 'Dev Admin',
      roles: allRoles,
      permissions: resolvePermissions(allRoles),
    },
    expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
  };
}

/**
 * Lazy-initialize NextAuth to avoid Prisma blowing up at import time
 * when DEV_BYPASS_AUTH is set and no database is available.
 */
function getNextAuth() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const NextAuth = require('next-auth').default;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Credentials = require('next-auth/providers/credentials').default;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaAdapter } = require('@auth/prisma-adapter');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { db } = require('@/lib/db');

  return NextAuth({
    adapter: PrismaAdapter(db),
    session: { strategy: authConfig.sessionStrategy },
    pages: {
      signIn: '/login',
      error: '/login',
    },
    providers: [
      Credentials({
        name: 'credentials',
        credentials: {
          email: { label: 'Email', type: 'email' },
          password: { label: 'Password', type: 'password' },
        },
        async authorize() {
          // TODO: implement full credential verification with lockout logic
          return null;
        },
      }),
    ],
    callbacks: {
      async jwt({ token, user }: { token: Record<string, unknown>; user?: { id?: string } }) {
        if (user?.id) {
          const userRoles = await db.userRole.findMany({ where: { userId: user.id } });
          const roles = userRoles.map((ur: { role: string }) => ur.role as RoleType);
          token.roles = roles;
          token.permissions = resolvePermissions(roles);
        }
        return token;
      },
      async session({ session, token }: { session: unknown; token: Record<string, unknown> }) {
        if (token) {
          (session as AppSession).user = {
            id: token.sub as string,
            email: token.email as string,
            name: token.name as string,
            roles: (token.roles as RoleType[]) || [],
            permissions: (token.permissions as PermissionType[]) || [],
          };
        }
        return session;
      },
    },
  });
}

let _nextAuth: ReturnType<typeof getNextAuth> | null = null;

function lazyAuth() {
  if (!_nextAuth) _nextAuth = getNextAuth();
  return _nextAuth;
}

/** Exported for NextAuth API route handlers */
export function getHandlers() { return lazyAuth().handlers; }
export function getSignIn() { return lazyAuth().signIn; }
export function getSignOut() { return lazyAuth().signOut; }

/**
 * Verify a password against its hash.
 * TODO: Implement bcrypt/argon2 comparison.
 */
export async function verifyPassword(_plain: string, _hash: string): Promise<boolean> {
  throw new Error('verifyPassword not implemented');
}

/**
 * Hash a plaintext password for storage.
 * TODO: Implement bcrypt/argon2 hashing.
 */
export async function hashPassword(_plain: string): Promise<string> {
  throw new Error('hashPassword not implemented');
}

/**
 * Get the current authenticated session.
 * Returns null if not authenticated.
 */
export async function getSession(): Promise<AppSession | null> {
  if (authConfig.devBypass) return getDevSession();
  const session = await lazyAuth().auth();
  return session as AppSession | null;
}

/**
 * Require authentication - throws redirect if not logged in.
 */
export async function requireSession(): Promise<AppSession> {
  if (authConfig.devBypass) return getDevSession();
  const session = await getSession();
  if (!session) {
    throw new Error('Authentication required');
  }
  return session;
}

/**
 * Check if the current user has a specific permission.
 */
export async function hasPermission(permission: PermissionType): Promise<boolean> {
  const session = await getSession();
  if (!session) return false;
  return session.user.permissions.includes(permission);
}
