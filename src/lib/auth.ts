/**
 * NextAuth configuration and session helpers.
 * In dev mode (DEV_BYPASS_AUTH), uses hardcoded dummy users with real JWT tokens.
 * In production, uses PrismaAdapter with database-backed users.
 */

import { authConfig } from '@/conf/auth';
import { rolesConfig } from '@/conf/roles';
import type { RoleType, PermissionType } from '@/conf/roles';
import type { AppSession } from '@/types';
import { redirect } from 'next/navigation';
import { DUMMY_USERS } from '@/lib/dummy-data';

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
 * Lazy-initialize NextAuth.
 * Dev mode: no adapter, dummy credentials provider.
 * Production: PrismaAdapter + real credential verification.
 */
function getNextAuth() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const NextAuth = require('next-auth').default;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const Credentials = require('next-auth/providers/credentials').default;

  const config: Record<string, unknown> = {
    secret: authConfig.secret,
    session: { strategy: 'jwt', maxAge: authConfig.tokenExpirationSeconds },
    pages: { signIn: '/login' },
    trustHost: true,
    providers: [
      Credentials({
        name: 'credentials',
        credentials: {
          email: { label: 'Email', type: 'email' },
          password: { label: 'Password', type: 'password' },
        },
        async authorize(credentials: Record<string, unknown> | undefined) {
          if (!credentials?.email || !credentials?.password) return null;

          if (authConfig.devBypass) {
            // Dev mode: check against dummy users, any password works
            const user = DUMMY_USERS.find(
              (u) => u.email === credentials.email
            );
            if (!user) return null;
            return { id: user.id, email: user.email, name: user.name };
          }

          // Production: TODO - DB lookup + bcrypt comparison
          return null;
        },
      }),
    ],
    callbacks: {
      async jwt({ token, user }: { token: Record<string, unknown>; user?: { id?: string } }) {
        if (user?.id) {
          if (authConfig.devBypass) {
            const dummyUser = DUMMY_USERS.find((u) => u.id === user.id);
            const roles = (dummyUser?.roles ?? []) as RoleType[];
            token.roles = roles;
            token.permissions = resolvePermissions(roles);
          } else {
            // Production: DB lookup for roles
            // eslint-disable-next-line @typescript-eslint/no-require-imports
            const { db } = require('@/lib/db');
            const userRoles = await db.userRole.findMany({ where: { userId: user.id } });
            const roles = userRoles.map((ur: { role: string }) => ur.role as RoleType);
            token.roles = roles;
            token.permissions = resolvePermissions(roles);
          }
        }
        return token;
      },
      async session({ session, token }: { session: unknown; token: Record<string, unknown> }) {
        if (token) {
          (session as AppSession).user = {
            id: token.sub as string,
            email: token.email as string,
            name: token.name as string,
            roles: (token.roles as RoleType[]) ?? [],
            permissions: (token.permissions as PermissionType[]) ?? [],
          };
        }
        return session;
      },
    },
  };

  // Only use PrismaAdapter in production (needs DB)
  if (!authConfig.devBypass) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaAdapter } = require('@auth/prisma-adapter');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { db } = require('@/lib/db');
    config.adapter = PrismaAdapter(db);
  }

  return NextAuth(config);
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
 * Get the current authenticated session.
 * Returns null if not authenticated.
 */
export async function getSession(): Promise<AppSession | null> {
  const session = await lazyAuth().auth();
  return session as AppSession | null;
}

/**
 * Require authentication — redirects to login if not authenticated.
 */
export async function requireSession(): Promise<AppSession> {
  const session = await getSession();
  if (!session) {
    redirect('/login');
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
