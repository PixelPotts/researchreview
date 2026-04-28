/**
 * Workflow state machine engine.
 * Validates and executes status transitions on submissions.
 * This is the gatekeeper - no status change happens without going through here.
 */

import { workflowConfig, SubmissionStatus } from '@/conf/workflow';
import type { SubmissionStatusType } from '@/conf/workflow';
import type { RoleType } from '@/conf/roles';
import type { WorkflowAction } from '@/types';
import { db } from '@/lib/db';
import { auditLog } from '@/lib/audit';

interface TransitionContext {
  submissionId: string;
  currentStatus: SubmissionStatusType;
  action: string;
  actorId: string;
  actorRoles: RoleType[];
  note?: string;
}

/**
 * Get all valid transitions from a given status for a user with given roles.
 * Used to show available actions in the UI.
 */
export function getAvailableActions(
  currentStatus: SubmissionStatusType,
  userRoles: RoleType[]
): WorkflowAction[] {
  const transitions = workflowConfig.transitions[currentStatus] || [];
  return transitions
    .filter((t) => userRoles.includes(t.requiredRole as RoleType) || t.requiredRole === 'system')
    .map((t) => ({
      action: t.action,
      label: formatActionLabel(t.action),
      toStatus: t.to as SubmissionStatusType,
      requiresComment: requiresComment(t.action),
      isDestructive: isDestructiveAction(t.action),
    }));
}

/**
 * Validate whether a transition is allowed.
 * Checks: valid transition exists, user has required role.
 * Returns error string if invalid, null if valid.
 */
export function validateTransition(ctx: TransitionContext): string | null {
  const transitions = workflowConfig.transitions[ctx.currentStatus];
  if (!transitions) {
    return `No transitions defined from status "${ctx.currentStatus}"`;
  }

  const match = transitions.find((t) => t.action === ctx.action);
  if (!match) {
    return `Action "${ctx.action}" is not valid from status "${ctx.currentStatus}"`;
  }

  if (match.requiredRole !== 'system' && !ctx.actorRoles.includes(match.requiredRole as RoleType)) {
    return `Role "${match.requiredRole}" required for action "${ctx.action}"`;
  }

  return null;
}

/**
 * Execute a status transition.
 * Validates, updates the submission, records history, and triggers side effects.
 * This is transactional - either everything succeeds or nothing changes.
 */
export async function executeTransition(ctx: TransitionContext): Promise<{ newStatus: SubmissionStatusType }> {
  // Validate
  const error = validateTransition(ctx);
  if (error) throw new Error(error);

  const transition = workflowConfig.transitions[ctx.currentStatus]!.find(
    (t) => t.action === ctx.action
  )!;

  // Execute in transaction
  const result = await db.$transaction(async (tx) => {
    // Update submission status
    const updated = await tx.submission.update({
      where: { id: ctx.submissionId },
      data: {
        status: transition.to,
        ...(transition.to === SubmissionStatus.SUBMITTED && { submittedAt: new Date() }),
        ...(transition.to === SubmissionStatus.APPROVED && {
          approvedAt: new Date(),
          expiresAt: new Date(Date.now() + workflowConfig.approvalExpirationDays * 86400000),
        }),
      },
    });

    // Record status transition
    await tx.statusTransition.create({
      data: {
        submissionId: ctx.submissionId,
        fromStatus: ctx.currentStatus,
        toStatus: transition.to,
        action: ctx.action,
        actorId: ctx.actorId,
        note: ctx.note,
      },
    });

    return { newStatus: transition.to as SubmissionStatusType };
  });

  // Audit log (outside transaction - non-critical)
  await auditLog({
    actorId: ctx.actorId,
    action: `submission.${ctx.action}`,
    resource: 'submission',
    resourceId: ctx.submissionId,
    metadata: { from: ctx.currentStatus, to: transition.to },
  });

  // TODO: Trigger notifications based on the new status
  // await notifyTransition(ctx.submissionId, ctx.currentStatus, transition.to);

  return result;
}

/**
 * Check if a submission is in a terminal state (no further actions possible).
 */
export function isTerminal(status: SubmissionStatusType): boolean {
  return workflowConfig.terminalStates.includes(status as any);
}

/**
 * Check if a submission is actively being processed.
 */
export function isActive(status: SubmissionStatusType): boolean {
  return workflowConfig.activeStates.includes(status as any);
}

// ── Helpers ──────────────────────────────────────────────────

/** Convert action slugs to human-readable labels */
function formatActionLabel(action: string): string {
  return action
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Actions that require the user to provide a comment/note */
function requiresComment(action: string): boolean {
  return ['reject', 'request_revisions', 'committee_reject', 'committee_request_revisions', 'pi_request_revisions'].includes(action);
}

/** Actions that are destructive/irreversible (shown with warning styling) */
function isDestructiveAction(action: string): boolean {
  return ['reject', 'withdraw', 'committee_reject'].includes(action);
}
