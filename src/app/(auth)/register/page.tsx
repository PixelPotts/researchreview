/**
 * Registration page.
 * Creates a new researcher account.
 * May require email verification before access is granted.
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Register - ResearchReview',
};

export default function RegisterPage() {
  // TODO: implement registration form
  // - Name, email, password, department, title fields
  // - Password strength indicator
  // - Terms acceptance checkbox
  // - Creates user with 'researcher' role by default
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 rounded-xl border p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-muted-foreground mt-2">Register for research compliance system</p>
        </div>
        {/* TODO: RegisterForm component */}
        <p className="text-sm text-gray-500 text-center">Registration form stub</p>
      </div>
    </div>
  );
}
