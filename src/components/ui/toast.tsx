'use client';

/**
 * Toast - ephemeral feedback messages.
 * Shows success/error/info messages that auto-dismiss.
 *
 * Features:
 * - Success (green), error (red), info (blue) variants
 * - Auto-dismiss after 5 seconds
 * - Manual dismiss button
 * - Stacking support for multiple toasts
 * - Animate in/out with framer-motion
 * - Accessible (role="alert" for errors, role="status" for success)
 */

import { createContext, useContext, useCallback, useState, type ReactNode } from 'react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  addToast: (type: ToastType, message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Hook to show toast messages from any component.
 * Usage: const { addToast } = useToast();
 *        addToast('success', 'Submission saved');
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

/**
 * ToastProvider - wraps the app to provide toast functionality.
 * TODO: Implement with:
 * - useState for toast stack
 * - Auto-dismiss via setTimeout (5 seconds)
 * - Render toasts in fixed bottom-right corner
 * - Animate enter/exit with framer-motion
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, message }]);

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext value={{ addToast }}>
      {children}

      {/* Toast container */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.type === 'error' ? 'alert' : 'status'}
            className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${
              toast.type === 'success'
                ? 'bg-green-600'
                : toast.type === 'error'
                  ? 'bg-red-600'
                  : 'bg-blue-600'
            }`}
          >
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="ml-2 text-white/80 hover:text-white"
              aria-label="Dismiss"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext>
  );
}
