/**
 * Login page with role-based quick login for development.
 * In dev mode, shows user cards for one-click login as different roles.
 */

import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { LoginForm } from './login-form';

export const metadata: Metadata = {
  title: 'Sign In - ResearchReview',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[]>>;
}) {
  // If already logged in, go to dashboard
  const session = await getSession();
  if (session) {
    redirect('/dashboard');
  }

  const params = await searchParams;
  const callbackUrl = (params.callbackUrl as string) || '/dashboard';
  const error = params.error as string | undefined;

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">ResearchReview</h1>
          <p className="text-gray-500 mt-2">Institutional Research Compliance System</p>
        </div>

        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            Invalid credentials. Please try again.
          </div>
        )}

        <LoginForm callbackUrl={callbackUrl} />
      </div>
    </div>
  );
}
