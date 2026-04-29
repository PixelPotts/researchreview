'use client';

/**
 * ConfirmDialog - modal confirmation for destructive actions.
 * Used before withdraw, reject, delete, deactivate, etc.
 *
 * Features:
 * - Modal overlay with message, cancel, and confirm buttons
 * - Destructive variant with red confirm button
 * - Optional text input for required notes (e.g., rejection reason)
 * - Keyboard support (Escape to close, Enter to confirm)
 * - Focus trap within modal
 */

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** If true, shows a textarea for required note input */
  requireNote?: boolean;
  onConfirm: (note?: string) => void;
  onCancel: () => void;
}

/**
 * Renders a confirmation modal dialog.
 * TODO: Implement with:
 * - Portal-rendered overlay (fixed position, backdrop blur)
 * - Centered dialog card with title, message, buttons
 * - Optional note textarea
 * - Click-outside to cancel
 * - Escape key to cancel
 * - Focus management (trap focus, auto-focus cancel button)
 * - Animate in/out with framer-motion
 */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  requireNote = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  // TODO: implement modal UI
  // - useState for note text if requireNote
  // - useEffect for escape key listener
  // - useRef for focus management

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{message}</p>

        {requireNote && (
          <textarea
            className="mt-4 w-full rounded-md border p-2 text-sm"
            placeholder="Add a note (required)..."
            rows={3}
          />
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border px-4 py-2 text-sm"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => onConfirm()}
            className={`rounded-md px-4 py-2 text-sm text-white ${
              destructive ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
