/**
 * NextAuth configuration and session helpers.
 * Centralizes authentication setup so pages/actions just call getSession().
 */

import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { db } from '@/lib/db';
import { authConfig } from '@/conf/auth';
import { Role, rolesConfig } from '@/conf/roles';
import type { RoleType, PermissionType } from '@/conf/roles';
import type { SessionUser, AppSession } from '@/types';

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
 * Verify a password against its hash.
 * TODO: Implement bcrypt/argon2 comparison.
 */
async function verifyPassword(_plain: string, _hash: string): Promise<boolean> {
  // TODO: implement with bcrypt.compare or argon2.verify
  throw new Error('verifyPassword not implemented');
}

/**
 * Hash a plaintext password for storage.
 * TODO: Implement bcrypt/argon2 hashing.
 */
export async function hashPassword(_plain: string): Promise<string> {
  // TODO: implement with bcrypt.hash or argon2.hash
  throw new Error('hashPassword not implemented');
}

/**
 * Look up a user's roles from the database.
 * Returns typed role strings.
 */
async function getUserRoles(userId: string): Promise<RoleType[]> {
  const userRoles = await db.userRole.findMany({ where: { userId } });
  return userRoles.map((ur: { role: string }) => ur.role as RoleType);
}

export const { handlers, signIn, signOut, auth } = NextAuth({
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
      async authorize(credentials) {
        // TODO: implement full credential verification with lockout logic
        // 1. Find user by email
        // 2. Check if account is locked (lockedUntil > now)
        // 3. Verify password
        // 4. Reset failedAttempts on success / increment on failure
        // 5. Return user object or null
        return null;
      },
    }),
  ],
  callbacks: {
    /** Enrich the JWT with role/permission data */
    async jwt({ token, user }) {
      if (user?.id) {
        const roles = await getUserRoles(user.id);
        token.roles = roles;
        token.permissions = resolvePermissions(roles);
      }
      return token;
    },

    /** Expose roles/permissions on the client-side session */
    async session({ session, token }) {
      if (token) {
        (session as unknown as AppSession).user = {
          id: token.sub!,
          email: token.email!,
          name: token.name!,
          roles: (token.roles as RoleType[]) || [],
          permissions: (token.permissions as PermissionType[]) || [],
        };
      }
      return session;
    },
  },
});

/**
 * Get the current authenticated session.
 * Returns null if not authenticated.
 * Use in server components and server actions.
 */
export async function getSession(): Promise<AppSession | null> {
  if (authConfig.devBypass) return getDevSession();
  const session = await auth();
  return session as AppSession | null;
}

/**
 * Require authentication - throws redirect if not logged in.
 * Use at the top of protected server components.
 */
export async function requireSession(): Promise<AppSession> {
  if (authConfig.devBypass) return getDevSession();
  const session = await getSession();
  if (!session) {
    // TODO: redirect to login
    throw new Error('Authentication required');
  }
  return session;
}

/**
 * Check if the current user has a specific permission.
 * Returns false if not authenticated.
 */
export async function hasPermission(permission: PermissionType): Promise<boolean> {
  const session = await getSession();
  if (!session) return false;
  return session.user.permissions.includes(permission);
}
