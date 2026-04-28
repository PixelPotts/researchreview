/**
 * Root page - redirects to dashboard if authenticated, login if not.
 */

import { redirect } from 'next/navigation';

export default async function HomePage() {
  // Skip session check for now - redirect to login
  // TODO: once auth is wired up, check getSession() and redirect accordingly
  redirect('/login');
}
