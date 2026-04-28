/**
 * File upload/download service.
 * Abstracts over local filesystem (dev) and S3 (production).
 * All file operations go through this service.
 */

import { uploadConfig } from '@/conf/uploads';
import { randomUUID } from 'crypto';
import path from 'path';

interface UploadResult {
  storageKey: string;
  sizeBytes: number;
  mimeType: string;
}

/**
 * Upload a file to the configured storage backend.
 * Validates file type and size before storing.
 * Returns storage key for database reference.
 */
export async function uploadFile(
  file: File,
  submissionId: string,
  label?: string
): Promise<UploadResult> {
  // Validate file size
  if (file.size > uploadConfig.maxFileSizeBytes) {
    throw new Error(`File exceeds maximum size of ${uploadConfig.maxFileSizeBytes / 1024 / 1024}MB`);
  }

  // Validate MIME type
  if (!uploadConfig.allowedMimeTypes.includes(file.type as any)) {
    throw new Error(`File type "${file.type}" is not allowed`);
  }

  // Generate unique storage key
  const ext = path.extname(file.name);
  const storageKey = `${submissionId}/${randomUUID()}${ext}`;

  if (uploadConfig.backend === 'local') {
    await uploadToLocal(storageKey, file);
  } else {
    await uploadToS3(storageKey, file);
  }

  return {
    storageKey,
    sizeBytes: file.size,
    mimeType: file.type,
  };
}

/**
 * Generate a download URL for a stored file.
 * For local: returns a direct path.
 * For S3: returns a presigned URL with expiration.
 */
export async function getDownloadUrl(storageKey: string): Promise<string> {
  if (uploadConfig.backend === 'local') {
    return `/api/uploads/${storageKey}`;
  }

  // TODO: generate presigned S3 URL
  // Use uploadConfig.presignedUrlExpirationSeconds for expiry
  throw new Error('S3 presigned URL generation not implemented');
}

/**
 * Delete a file from storage.
 * Used when a submission is deleted or a document is replaced.
 */
export async function deleteFile(storageKey: string): Promise<void> {
  if (uploadConfig.backend === 'local') {
    // TODO: fs.unlink the file
    throw new Error('Local file deletion not implemented');
  }

  // TODO: S3 DeleteObject
  throw new Error('S3 file deletion not implemented');
}

// ── Storage backends ─────────────────────────────────────────

/** Write file to local filesystem (development only) */
async function uploadToLocal(_storageKey: string, _file: File): Promise<void> {
  // TODO: implement
  // 1. Ensure uploadConfig.localPath directory exists
  // 2. Write file buffer to disk at localPath/storageKey
  throw new Error('Local upload not implemented');
}

/** Write file to S3-compatible storage */
async function uploadToS3(_storageKey: string, _file: File): Promise<void> {
  // TODO: implement with AWS SDK v3
  // 1. Create S3Client with uploadConfig.s3 settings
  // 2. PutObject with storageKey as key
  throw new Error('S3 upload not implemented');
}
