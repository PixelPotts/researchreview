'use client';

/**
 * DocumentUpload - drag-and-drop file upload for submissions.
 * Handles file selection, label assignment, upload progress, and error display.
 */

import { useState, useRef, type DragEvent, type ChangeEvent } from 'react';
import type { DocumentInfo } from '@/types';
import { uploadConfig } from '@/conf/uploads';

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

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DocumentUpload({
  submissionId,
  existingDocuments,
  onUpload,
  onRemove,
  disabled,
}: DocumentUploadProps) {
  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [label, setLabel] = useState('protocol');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function validateFile(file: File): string | null {
    if (file.size > uploadConfig.maxFileSizeBytes) {
      return `File exceeds ${uploadConfig.maxFileSizeBytes / 1024 / 1024}MB limit`;
    }
    if (!uploadConfig.allowedMimeTypes.includes(file.type as any)) {
      return `File type "${file.type}" is not allowed`;
    }
    return null;
  }

  function handleFile(file: File) {
    setError(null);
    const err = validateFile(file);
    if (err) {
      setError(err);
      return;
    }
    setSelectedFile(file);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleFileInput(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  async function handleUpload() {
    if (!selectedFile) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('file', selectedFile);
      fd.append('submissionId', submissionId);
      fd.append('label', label);
      await onUpload(fd);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Upload zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          disabled
            ? 'opacity-50 cursor-not-allowed'
            : dragging
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <svg className="mx-auto h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <p className="mt-2 text-sm text-gray-600">
          Drag & drop a file here, or{' '}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="text-blue-600 hover:underline"
          >
            browse
          </button>
        </p>
        <p className="mt-1 text-xs text-gray-400">
          PDF, Word, Excel, PNG, JPEG, TXT &mdash; max {uploadConfig.maxFileSizeBytes / 1024 / 1024}MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInput}
          className="hidden"
          accept={uploadConfig.allowedMimeTypes.join(',')}
          disabled={disabled}
        />
      </div>

      {/* Selected file + label + upload button */}
      {selectedFile && (
        <div className="flex items-center gap-3 rounded-lg border p-3">
          <div className="flex-1 text-sm">
            <span className="font-medium">{selectedFile.name}</span>
            <span className="ml-2 text-gray-500">{formatFileSize(selectedFile.size)}</span>
          </div>
          <select
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="rounded-md border px-2 py-1 text-sm"
          >
            {documentLabels.map((dl) => (
              <option key={dl.value} value={dl.value}>{dl.label}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading || disabled}
            className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
          <button
            type="button"
            onClick={() => { setSelectedFile(null); setError(null); }}
            className="text-gray-400 hover:text-gray-600"
          >
            &times;
          </button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {/* Existing documents */}
      {existingDocuments.length > 0 && (
        <div>
          <h3 className="text-sm font-medium mb-2">Uploaded Documents</h3>
          <ul className="divide-y rounded-lg border">
            {existingDocuments.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between px-4 py-2">
                <div className="flex-1">
                  <span className="text-sm font-medium">{doc.filename}</span>
                  {doc.label && (
                    <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                      {doc.label}
                    </span>
                  )}
                  <span className="ml-2 text-xs text-gray-500">v{doc.version}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">{formatFileSize(doc.sizeBytes)}</span>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={() => onRemove(doc.id)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
