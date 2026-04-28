'use server';

/**
 * Server actions for submission CRUD and workflow transitions.
 * These are called directly from React components via form actions or onClick.
 * All actions validate input, check permissions, and return ActionResult.
 */

import { db } from '@/lib/db';
import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { executeTransition, getAvailableActions } from '@/lib/workflow';
import { auditLog } from '@/lib/audit';
import { notify } from '@/lib/notifications';
import {
  createSubmissionSchema,
  updateSubmissionSchema,
  transitionSchema,
} from '@/types/validation';
import type { ActionResult, SubmissionDetail } from '@/types';

/**
 * Create a new submission in DRAFT status.
 * Only researchers can create submissions.
 */
export async function createSubmission(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.SUBMISSION_CREATE);

  const parsed = createSubmissionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed', fieldErrors: parsed.error.flatten().fieldErrors as any };
  }

  // TODO: implement
  // 1. Create submission record with status='draft', authorId=session.user.id
  // 2. If piId provided, validate the PI exists and is active
  // 3. If templateId provided, load template defaults
  // 4. Audit log the creation
  // 5. Return the new submission ID

  throw new Error('createSubmission not implemented');
}

/**
 * Update a draft submission.
 * Only the author can edit, and only while in DRAFT or REVISIONS_REQUESTED status.
 */
export async function updateSubmission(formData: FormData): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.SUBMISSION_EDIT_OWN);

  const parsed = updateSubmissionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed', fieldErrors: parsed.error.flatten().fieldErrors as any };
  }

  // TODO: implement
  // 1. Fetch submission, verify author matches session.user.id
  // 2. Verify status is 'draft' or 'revisions_requested'
  // 3. Update fields
  // 4. If resubmitting after revisions, increment version
  // 5. Audit log

  throw new Error('updateSubmission not implemented');
}

/**
 * Delete a draft submission.
 * Only the author can delete, and only while in DRAFT status.
 */
export async function deleteSubmission(submissionId: string): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.SUBMISSION_DELETE_OWN);

  // TODO: implement
  // 1. Fetch submission, verify author and DRAFT status
  // 2. Delete associated documents from storage
  // 3. Delete submission record (cascade handles related records)
  // 4. Audit log

  throw new Error('deleteSubmission not implemented');
}

/**
 * Execute a workflow transition on a submission.
 * Validates the transition is legal, performs it, and triggers notifications.
 */
export async function transitionSubmission(formData: FormData): Promise<ActionResult> {
  const session = await requireSession();

  const parsed = transitionSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed' };
  }

  const { submissionId, action, note } = parsed.data;

  // Fetch current submission
  const submission = await db.submission.findUnique({
    where: { id: submissionId },
    select: { status: true, authorId: true },
  });

  if (!submission) {
    return { success: false, error: 'Submission not found' };
  }

  try {
    const result = await executeTransition({
      submissionId,
      currentStatus: submission.status as any,
      action,
      actorId: session.user.id,
      actorRoles: session.user.roles,
      note,
    });

    // TODO: dispatch notification based on the new status
    // await notify({ event: mapStatusToEvent(result.newStatus), submissionId });

    return { success: true, data: undefined };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

/**
 * Get full submission detail including computed available actions.
 * Permission-checked: only returns data the user is allowed to see.
 */
export async function getSubmissionDetail(submissionId: string): Promise<ActionResult<SubmissionDetail>> {
  const session = await requireSession();

  // TODO: implement
  // 1. Fetch submission with all relations
  // 2. Check canAccessSubmission permission
  // 3. Compute availableActions via getAvailableActions
  // 4. Filter internal comments if user is researcher
  // 5. Map to SubmissionDetail type

  throw new Error('getSubmissionDetail not implemented');
}
