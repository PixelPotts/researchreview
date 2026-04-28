'use server';

/**
 * Server actions for the review process.
 * Handles reviewer assignments, review submission, and committee decisions.
 */

import { db } from '@/lib/db';
import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { auditLog } from '@/lib/audit';
import { notify } from '@/lib/notifications';
import { createReviewSchema, assignReviewerSchema } from '@/types/validation';
import type { ActionResult, ReviewAssignmentInfo } from '@/types';

/**
 * Assign reviewers to a submission.
 * Only admin or chair can assign. Triggers notification to assigned reviewers.
 */
export async function assignReviewers(formData: FormData): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.COMMITTEE_ASSIGN_REVIEWERS);

  const parsed = assignReviewerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed', fieldErrors: parsed.error.flatten().fieldErrors as any };
  }

  // TODO: implement
  // 1. Verify submission exists and is in SUBMITTED or RESUBMITTED status
  // 2. Verify reviewer IDs are valid users with reviewer role
  // 3. Check for duplicate assignments
  // 4. Create ReviewAssignment records
  // 5. Transition submission to ASSIGNED status
  // 6. Send notification to each reviewer
  // 7. Audit log

  throw new Error('assignReviewers not implemented');
}

/**
 * Submit a review decision.
 * Only the assigned reviewer can submit. Records the review and may trigger state change.
 */
export async function submitReview(formData: FormData): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.REVIEW_CREATE);

  const parsed = createReviewSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed', fieldErrors: parsed.error.flatten().fieldErrors as any };
  }

  // TODO: implement
  // 1. Verify assignment exists and belongs to this reviewer
  // 2. Verify assignment not already completed
  // 3. Create Review record
  // 4. Mark assignment as completed
  // 5. Check if all assigned reviewers have completed
  //    - If yes and all approved: transition to APPROVED
  //    - If any rejected: transition to REJECTED
  //    - If any need revisions: transition to REVISIONS_REQUESTED
  //    - Otherwise: await remaining reviews
  // 6. Notify submitter and admin
  // 7. Audit log

  throw new Error('submitReview not implemented');
}

/**
 * Decline a review assignment.
 * Reviewer can decline with a reason. Admin is notified to reassign.
 */
export async function declineReview(assignmentId: string, reason?: string): Promise<ActionResult> {
  const session = await requireSession();

  // TODO: implement
  // 1. Verify assignment exists and belongs to this reviewer
  // 2. Mark assignment as declined
  // 3. Notify admin of decline
  // 4. Audit log

  throw new Error('declineReview not implemented');
}

/**
 * Get all review assignments for the current reviewer.
 * Returns pending and completed assignments.
 */
export async function getMyAssignments(): Promise<ActionResult<ReviewAssignmentInfo[]>> {
  const session = await requireSession();

  // TODO: implement
  // 1. Query ReviewAssignment where reviewerId = session.user.id
  // 2. Join with Submission for title
  // 3. Sort by dueDate (urgent first), then assignedAt
  // 4. Map to ReviewAssignmentInfo

  throw new Error('getMyAssignments not implemented');
}
