/**
 * Next.js middleware for route protection.
 * Redirects unauthenticated users to login.
 * Auth is enforced even in dev mode (dummy users provide real JWT tokens).
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authConfig } from '@/conf/auth';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes through
  const isPublicRoute = authConfig.publicRoutes.some(
    (route) => pathname.startsWith(route)
  );
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Allow static assets and root page
  if (pathname === '/') {
    return NextResponse.next();
  }

  // Check for session token (JWT cookie set by NextAuth)
  const sessionToken =
    request.cookies.get('authjs.session-token')?.value ||
    request.cookies.get('next-auth.session-token')?.value ||
    request.cookies.get('__Secure-next-auth.session-token')?.value ||
    request.cookies.get('__Secure-authjs.session-token')?.value;

  if (!sessionToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/health).*)'],
};
