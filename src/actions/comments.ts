'use server';

/**
 * Server actions for threaded comments on submissions.
 * Supports both public (visible to researcher) and internal (reviewer/admin only) comments.
 */

import { db } from '@/lib/db';
import { requireSession } from '@/lib/auth';
import { canAccessSubmission } from '@/lib/permissions';
import { auditLog } from '@/lib/audit';
import { createCommentSchema } from '@/types/validation';
import type { ActionResult, CommentInfo } from '@/types';

/**
 * Add a comment to a submission.
 * Permission depends on isInternal flag and user role.
 */
export async function addComment(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const session = await requireSession();

  const parsed = createCommentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed' };
  }

  // TODO: implement
  // 1. Verify user can access the submission
  // 2. If isInternal=true, verify user is reviewer/admin/chair
  // 3. If parentId provided, verify parent comment exists on same submission
  // 4. Create Comment record
  // 5. Notify relevant parties (submitter for public, reviewers for internal)
  // 6. Audit log

  throw new Error('addComment not implemented');
}

/**
 * Get all comments for a submission.
 * Filters internal comments based on user role.
 * Returns threaded structure (comments with nested replies).
 */
export async function getSubmissionComments(submissionId: string): Promise<ActionResult<CommentInfo[]>> {
  const session = await requireSession();

  // TODO: implement
  // 1. Verify user can access submission
  // 2. Fetch all comments for submission
  // 3. If user is researcher, filter out isInternal=true comments
  // 4. Build threaded tree structure (parentId -> replies)
  // 5. Map to CommentInfo

  throw new Error('getSubmissionComments not implemented');
}
