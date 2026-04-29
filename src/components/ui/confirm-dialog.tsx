'use client';

/**
 * ConfirmDialog - modal confirmation for destructive actions.
 * Used before withdraw, reject, delete, deactivate, etc.
 */

import { useState, useEffect, useRef, useCallback } from 'react';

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
  const [note, setNote] = useState('');
  const cancelRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    },
    [onCancel]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleEscape);
      cancelRef.current?.focus();
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [open, handleEscape]);

  // Reset note on close
  useEffect(() => {
    if (!open) setNote('');
  }, [open]);

  if (!open) return null;

  const canConfirm = !requireNote || note.trim().length > 0;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={(e) => { if (e.target === backdropRef.current) onCancel(); }}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-900"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
      >
        <h2 id="confirm-title" className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{message}</p>

        {requireNote && (
          <div className="mt-4">
            <label htmlFor="confirm-note" className="block text-sm font-medium mb-1">
              Note <span className="text-red-500">*</span>
            </label>
            <textarea
              id="confirm-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-md border p-2 text-sm"
              placeholder="Provide a reason..."
              rows={3}
            />
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={() => onConfirm(requireNote ? note : undefined)}
            disabled={!canConfirm}
            className={`rounded-md px-4 py-2 text-sm text-white disabled:opacity-50 ${
              destructive
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
