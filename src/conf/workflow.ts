/**
 * Workflow state machine configuration.
 * Defines all valid submission states and the transitions between them.
 * This is the single source of truth for what actions are possible at each stage.
 */

/** All possible states a submission can be in */
export const SubmissionStatus = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  PI_REVIEW: 'pi_review',
  ASSIGNED: 'assigned',
  UNDER_REVIEW: 'under_review',
  REVISIONS_REQUESTED: 'revisions_requested',
  RESUBMITTED: 'resubmitted',
  COMMITTEE_REVIEW: 'committee_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
  EXPIRED: 'expired',
  CLOSED: 'closed',
} as const;

export type SubmissionStatusType = (typeof SubmissionStatus)[keyof typeof SubmissionStatus];

/** Review decision options */
export const ReviewDecision = {
  APPROVE: 'approve',
  REJECT: 'reject',
  REVISIONS_NEEDED: 'revisions_needed',
  DEFER: 'defer',
} as const;

export type ReviewDecisionType = (typeof ReviewDecision)[keyof typeof ReviewDecision];

/**
 * State machine transitions.
 * Key: current state
 * Value: array of { to: target state, action: what triggers it, requiredRole: who can trigger }
 */
export const workflowConfig = {
  transitions: {
    [SubmissionStatus.DRAFT]: [
      { to: SubmissionStatus.SUBMITTED, action: 'submit', requiredRole: 'researcher' },
      { to: SubmissionStatus.WITHDRAWN, action: 'withdraw', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.SUBMITTED]: [
      { to: SubmissionStatus.PI_REVIEW, action: 'send_to_pi', requiredRole: 'admin' },
      { to: SubmissionStatus.ASSIGNED, action: 'assign_reviewers', requiredRole: 'admin' },
      { to: SubmissionStatus.WITHDRAWN, action: 'withdraw', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.PI_REVIEW]: [
      { to: SubmissionStatus.ASSIGNED, action: 'pi_approve', requiredRole: 'reviewer' },
      { to: SubmissionStatus.REVISIONS_REQUESTED, action: 'pi_request_revisions', requiredRole: 'reviewer' },
    ],
    [SubmissionStatus.ASSIGNED]: [
      { to: SubmissionStatus.UNDER_REVIEW, action: 'begin_review', requiredRole: 'reviewer' },
    ],
    [SubmissionStatus.UNDER_REVIEW]: [
      { to: SubmissionStatus.COMMITTEE_REVIEW, action: 'escalate_to_committee', requiredRole: 'reviewer' },
      { to: SubmissionStatus.APPROVED, action: 'approve', requiredRole: 'reviewer' },
      { to: SubmissionStatus.REJECTED, action: 'reject', requiredRole: 'reviewer' },
      { to: SubmissionStatus.REVISIONS_REQUESTED, action: 'request_revisions', requiredRole: 'reviewer' },
    ],
    [SubmissionStatus.REVISIONS_REQUESTED]: [
      { to: SubmissionStatus.RESUBMITTED, action: 'resubmit', requiredRole: 'researcher' },
      { to: SubmissionStatus.WITHDRAWN, action: 'withdraw', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.RESUBMITTED]: [
      { to: SubmissionStatus.UNDER_REVIEW, action: 'begin_review', requiredRole: 'reviewer' },
      { to: SubmissionStatus.ASSIGNED, action: 'reassign', requiredRole: 'admin' },
    ],
    [SubmissionStatus.COMMITTEE_REVIEW]: [
      { to: SubmissionStatus.APPROVED, action: 'committee_approve', requiredRole: 'chair' },
      { to: SubmissionStatus.REJECTED, action: 'committee_reject', requiredRole: 'chair' },
      { to: SubmissionStatus.REVISIONS_REQUESTED, action: 'committee_request_revisions', requiredRole: 'chair' },
    ],
    [SubmissionStatus.APPROVED]: [
      { to: SubmissionStatus.EXPIRED, action: 'expire', requiredRole: 'system' },
      { to: SubmissionStatus.CLOSED, action: 'close', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.REJECTED]: [
      { to: SubmissionStatus.DRAFT, action: 'revise_and_resubmit', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.WITHDRAWN]: [],
    [SubmissionStatus.EXPIRED]: [
      { to: SubmissionStatus.DRAFT, action: 'renew', requiredRole: 'researcher' },
    ],
    [SubmissionStatus.CLOSED]: [],
  },

  /** States that are considered "terminal" (no further action expected) */
  terminalStates: [
    SubmissionStatus.WITHDRAWN,
    SubmissionStatus.CLOSED,
  ],

  /** States where the submission is actively being worked on */
  activeStates: [
    SubmissionStatus.SUBMITTED,
    SubmissionStatus.PI_REVIEW,
    SubmissionStatus.ASSIGNED,
    SubmissionStatus.UNDER_REVIEW,
    SubmissionStatus.REVISIONS_REQUESTED,
    SubmissionStatus.RESUBMITTED,
    SubmissionStatus.COMMITTEE_REVIEW,
  ],

  /** Auto-expiration: approved protocols expire after N days */
  approvalExpirationDays: 365,

  /** How many days a researcher has to respond to revision requests */
  revisionDeadlineDays: 30,
} as const;
