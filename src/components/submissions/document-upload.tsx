'use client';

/**
 * DocumentUpload - drag-and-drop file upload for submissions.
 * Handles file selection, label assignment, upload progress, and error display.
 *
 * Features:
 * - Drag-and-drop zone with file input fallback
 * - Label selector (protocol, consent_form, budget, data_plan, other)
 * - Upload progress indicator
 * - File type and size validation (client-side, before sending)
 * - Calls uploadDocument server action via FormData
 */

import type { DocumentInfo } from '@/types';

interface DocumentUploadProps {
  submissionId: string;
  existingDocuments: DocumentInfo[];
  onUpload: (data: FormData) => Promise<void>;
  onRemove: (documentId: string) => Promise<void>;
  disabled?: boolean;
}

const documentLabels = [
  { value: 'protocol', label: 'Protocol Document' },
  { value: 'consent_form', label: 'Consent Form' },
  { value: 'budget', label: 'Budget' },
  { value: 'data_plan', label: 'Data Management Plan' },
  { value: 'other', label: 'Other' },
] as const;

/**
 * Renders file upload area and existing document list.
 * TODO: Implement with:
 * - Drag-and-drop zone (onDragOver, onDrop handlers)
 * - Hidden file input with click-to-browse
 * - Label dropdown selector
 * - Upload progress bar
 * - Existing documents list with download/remove buttons
 * - File validation (size, type) before upload
 */
export function DocumentUpload({
  submissionId,
  existingDocuments,
  onUpload,
  onRemove,
  disabled,
}: DocumentUploadProps) {
  // TODO: implement file upload UI
  // - useState for drag state, selected file, uploading state
  // - Handle drag events for visual feedback
  // - On file select/drop: validate type + size, show preview
  // - On submit: build FormData with file + submissionId + label, call onUpload

  return (
    <div className="space-y-4">
      {/* Upload zone */}
      <div className="rounded-lg border-2 border-dashed p-8 text-center">
        <p className="text-sm text-gray-500">
          Document upload stub - implement drag-and-drop with label selector
        </p>
      </div>

      {/* Existing documents */}
      {existingDocuments.length > 0 ? (
        <ul className="divide-y rounded-lg border">
          {existingDocuments.map((doc) => (
            <li key={doc.id} className="flex items-center justify-between px-4 py-2">
              <span className="text-sm">{doc.filename}</span>
              <span className="text-xs text-gray-500">
                {(doc.sizeBytes / 1024).toFixed(1)} KB
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">No documents uploaded</p>
      )}
    </div>
  );
}
