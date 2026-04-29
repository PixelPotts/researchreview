'use client';

/**
 * Error boundary for protected pages.
 * Catches rendering errors and shows a user-friendly message with retry.
 * Must be a client component (Next.js requirement for error boundaries).
 */

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProtectedError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to error tracking service in production
    console.error('[ProtectedError]', error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="max-w-md text-center space-y-4">
        <div className="text-4xl">⚠</div>
        <h2 className="text-xl font-semibold">Something went wrong</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          An unexpected error occurred. Please try again or contact support if the problem persists.
        </p>
        {error.digest && (
          <p className="text-xs text-gray-400">
            Error ID: {error.digest}
          </p>
        )}
        <button
          onClick={reset}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
