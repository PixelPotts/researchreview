'use server';

/**
 * Server actions for document upload and management.
 * Handles file uploads, versioning, and download URL generation.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission, canAccessSubmission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { uploadFile, getDownloadUrl, deleteFile } from '@/lib/uploads';
import { db } from '@/lib/db';
import { auditLog } from '@/lib/audit';
import type { ActionResult, DocumentInfo } from '@/types';

/**
 * Upload a document to a submission.
 * Only submission author can upload, and only in editable states.
 */
export async function uploadDocument(formData: FormData): Promise<ActionResult<DocumentInfo>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.DOCUMENT_UPLOAD);

  const file = formData.get('file') as File | null;
  const submissionId = formData.get('submissionId') as string;
  const label = formData.get('label') as string | null;

  if (!file || !submissionId) {
    return { success: false, error: 'File and submission ID are required' };
  }

  // TODO: implement
  // 1. Verify submission exists and user is author
  // 2. Verify submission is in editable state (draft, revisions_requested)
  // 3. Upload file via uploadFile service
  // 4. Determine version (check existing docs with same label, increment)
  // 5. Create Document record in DB
  // 6. Audit log
  // 7. Return DocumentInfo

  throw new Error('uploadDocument not implemented');
}

/**
 * Get a presigned download URL for a document.
 * Permission-checked: must be able to access the parent submission.
 */
export async function getDocumentDownloadUrl(documentId: string): Promise<ActionResult<{ url: string }>> {
  const session = await requireSession();

  // TODO: implement
  // 1. Fetch document with submission relation
  // 2. Check canAccessSubmission
  // 3. Generate download URL via getDownloadUrl
  // 4. Audit log (for compliance tracking of who accessed what)

  throw new Error('getDocumentDownloadUrl not implemented');
}

/**
 * Delete a document from a submission.
 * Only author can delete, only in editable states.
 */
export async function removeDocument(documentId: string): Promise<ActionResult> {
  const session = await requireSession();

  // TODO: implement
  // 1. Fetch document with submission relation
  // 2. Verify user is author and submission is editable
  // 3. Delete from storage via deleteFile
  // 4. Delete Document record
  // 5. Audit log

  throw new Error('removeDocument not implemented');
}

/**
 * Get all documents for a submission.
 */
export async function getSubmissionDocuments(submissionId: string): Promise<ActionResult<DocumentInfo[]>> {
  const session = await requireSession();

  // TODO: implement
  // 1. Verify canAccessSubmission
  // 2. Fetch documents ordered by label, then version desc
  // 3. Map to DocumentInfo

  throw new Error('getSubmissionDocuments not implemented');
}
