/**
 * Next.js middleware for route protection.
 * Runs on every request to check authentication status.
 * Redirects unauthenticated users away from protected routes.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { authConfig } from '@/conf/auth';

export function middleware(request: NextRequest) {
  // Dev bypass: skip all auth checks
  // Check env directly as well, since authConfig may be evaluated at build time
  if (authConfig.devBypass || process.env.DEV_BYPASS_AUTH) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Allow public routes through without auth check
  const isPublicRoute = authConfig.publicRoutes.some(
    (route) => pathname.startsWith(route)
  );

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Check for session token (the actual session validation happens in auth())
  // This is a lightweight check - full validation happens server-side
  const sessionToken =
    request.cookies.get('next-auth.session-token')?.value ||
    request.cookies.get('__Secure-next-auth.session-token')?.value;

  if (!sessionToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Run middleware on all routes except static assets and API health
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/health).*)'],
};
