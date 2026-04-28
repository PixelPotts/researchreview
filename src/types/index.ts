/**
 * Shared TypeScript types used across the application.
 * Domain types derived from Prisma models + config types.
 */

import type { SubmissionStatusType, ReviewDecisionType } from '@/conf/workflow';
import type { RoleType, PermissionType } from '@/conf/roles';
import type { ProtocolType, SubmissionCategory } from '@/conf/app';
import type { NotificationEvent, NotificationChannel } from '@/conf/notifications';

// Re-export config types for convenience
export type {
  SubmissionStatusType,
  ReviewDecisionType,
  RoleType,
  PermissionType,
  ProtocolType,
  SubmissionCategory,
  NotificationEvent,
  NotificationChannel,
};

// ─────────────────────────────────────────────────────────────
// SESSION / AUTH
// ─────────────────────────────────────────────────────────────

/** The authenticated user as available in server components and actions */
export interface SessionUser {
  id: string;
  email: string;
  name: string;
  roles: RoleType[];
  permissions: PermissionType[];
}

/** Extended session type for NextAuth */
export interface AppSession {
  user: SessionUser;
  expires: string;
}

// ─────────────────────────────────────────────────────────────
// SUBMISSIONS
// ─────────────────────────────────────────────────────────────

/** Submission as returned by list queries (lightweight) */
export interface SubmissionListItem {
  id: string;
  title: string;
  protocolType: ProtocolType;
  category: SubmissionCategory;
  status: SubmissionStatusType;
  authorName: string;
  piName?: string;
  submittedAt: Date | null;
  deadlineAt: Date | null;
  createdAt: Date;
}

/** Full submission detail with all relations */
export interface SubmissionDetail extends SubmissionListItem {
  abstract: string | null;
  methodology: string | null;
  riskAssessment: string | null;
  fundingSource: string | null;
  startDate: Date | null;
  endDate: Date | null;
  version: number;
  documents: DocumentInfo[];
  reviews: ReviewInfo[];
  comments: CommentInfo[];
  statusHistory: StatusTransitionInfo[];
  availableActions: WorkflowAction[];
}

/** An action the current user can take on a submission */
export interface WorkflowAction {
  action: string;
  label: string;
  toStatus: SubmissionStatusType;
  requiresComment: boolean;
  isDestructive: boolean;
}

// ─────────────────────────────────────────────────────────────
// REVIEWS
// ─────────────────────────────────────────────────────────────

export interface ReviewInfo {
  id: string;
  reviewerName: string;
  decision: ReviewDecisionType;
  summary: string;
  riskLevel: string | null;
  conditions: string | null;
  createdAt: Date;
}

export interface ReviewAssignmentInfo {
  id: string;
  submissionId: string;
  submissionTitle: string;
  assignedAt: Date;
  dueDate: Date | null;
  completed: boolean;
}

// ─────────────────────────────────────────────────────────────
// COMMENTS
// ─────────────────────────────────────────────────────────────

export interface CommentInfo {
  id: string;
  authorName: string;
  body: string;
  isInternal: boolean;
  parentId: string | null;
  replies: CommentInfo[];
  createdAt: Date;
}

// ─────────────────────────────────────────────────────────────
// DOCUMENTS
// ─────────────────────────────────────────────────────────────

export interface DocumentInfo {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  label: string | null;
  version: number;
  createdAt: Date;
}

// ─────────────────────────────────────────────────────────────
// AUDIT & STATUS
// ─────────────────────────────────────────────────────────────

export interface StatusTransitionInfo {
  fromStatus: SubmissionStatusType;
  toStatus: SubmissionStatusType;
  action: string;
  actorName: string | null;
  note: string | null;
  createdAt: Date;
}

export interface AuditLogEntry {
  id: string;
  actorName: string | null;
  action: string;
  resource: string;
  resourceId: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

// ─────────────────────────────────────────────────────────────
// DASHBOARD / ANALYTICS
// ─────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalSubmissions: number;
  pendingReviews: number;
  approvedThisMonth: number;
  avgReviewDays: number;
  statusBreakdown: Record<SubmissionStatusType, number>;
}

// ─────────────────────────────────────────────────────────────
// API / ACTION RESPONSES
// ─────────────────────────────────────────────────────────────

/** Standard result wrapper for server actions */
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

/** Paginated list response */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/** Filter/search params for submission lists */
export interface SubmissionFilters {
  status?: SubmissionStatusType[];
  protocolType?: ProtocolType[];
  category?: SubmissionCategory[];
  authorId?: string;
  search?: string;
  dateFrom?: Date;
  dateTo?: Date;
  page?: number;
  pageSize?: number;
  sortBy?: 'createdAt' | 'submittedAt' | 'title' | 'status';
  sortOrder?: 'asc' | 'desc';
}
