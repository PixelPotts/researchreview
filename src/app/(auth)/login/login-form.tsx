'use client';

/**
 * Login form with email/password fields and quick-login role cards.
 * Uses NextAuth signIn for real JWT authentication.
 */

import { signIn } from 'next-auth/react';
import { useState } from 'react';

interface LoginFormProps {
  callbackUrl: string;
}

const quickLoginUsers = [
  { email: 'alice@example.com', name: 'Alice Chen', roles: ['Researcher'], department: 'Biology', color: 'bg-blue-50 border-blue-200 hover:bg-blue-100' },
  { email: 'bob@example.com', name: 'Bob Martinez', roles: ['Reviewer'], department: 'Ethics Board', color: 'bg-green-50 border-green-200 hover:bg-green-100' },
  { email: 'carol@example.com', name: 'Carol Thompson', roles: ['Chair'], department: 'IRB Committee', color: 'bg-purple-50 border-purple-200 hover:bg-purple-100' },
  { email: 'dave@example.com', name: 'Dave Wilson', roles: ['Admin'], department: 'Research Office', color: 'bg-orange-50 border-orange-200 hover:bg-orange-100' },
  { email: 'eve@example.com', name: 'Eve Johnson', roles: ['Researcher', 'Reviewer'], department: 'Chemistry', color: 'bg-teal-50 border-teal-200 hover:bg-teal-100' },
];

export function LoginForm({ callbackUrl }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState<string | null>(null);

  async function handleLogin(loginEmail: string) {
    setLoading(loginEmail);
    await signIn('credentials', {
      email: loginEmail,
      password: 'password',
      callbackUrl,
    });
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(email);
    await signIn('credentials', {
      email,
      password,
      callbackUrl,
    });
  }

  return (
    <div className="space-y-6">
      {/* Quick login cards */}
      <div className="rounded-xl border p-6 bg-white shadow-sm space-y-4">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Quick Login (Dev Mode)</h2>
        <div className="grid grid-cols-1 gap-2">
          {quickLoginUsers.map((user) => (
            <button
              key={user.email}
              onClick={() => handleLogin(user.email)}
              disabled={loading !== null}
              className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${user.color} disabled:opacity-50`}
            >
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-500">{user.department}</p>
              </div>
              <div className="flex gap-1">
                {user.roles.map((role) => (
                  <span key={role} className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold uppercase">
                    {role}
                  </span>
                ))}
              </div>
              {loading === user.email && (
                <span className="text-xs text-gray-500 animate-pulse">Signing in...</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Manual login form */}
      <div className="rounded-xl border p-6 bg-white shadow-sm space-y-4">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Or Sign In Manually</h2>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border px-3 py-2 text-sm"
              placeholder="alice@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border px-3 py-2 text-sm"
              placeholder="password"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading !== null}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading !== null ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
