/**
 * Login page.
 * Supports credential-based login and OAuth providers.
 * Displays error messages from failed auth attempts.
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - ResearchReview',
};

export default function LoginPage() {
  // TODO: implement login form
  // - Email/password fields with validation
  // - OAuth buttons (Google, institutional SAML) based on authConfig.providers
  // - Error display for failed attempts
  // - "Forgot password" link
  // - Redirect to callbackUrl on success
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 rounded-xl border p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold">ResearchReview</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account</p>
        </div>
        {/* TODO: LoginForm component */}
        <p className="text-sm text-gray-500 text-center">Login form stub - implement with react-hook-form + zod</p>
      </div>
    </div>
  );
}
