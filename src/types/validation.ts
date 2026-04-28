/**
 * Zod validation schemas.
 * Used for both client-side form validation and server-side action validation.
 * These are the single source of truth for input shape + constraints.
 */

import { z } from 'zod';
import { appConfig } from '@/conf/app';
import { authConfig } from '@/conf/auth';
import { SubmissionStatus, ReviewDecision } from '@/conf/workflow';

// ─────────────────────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(authConfig.password.minLength, `Password must be at least ${authConfig.password.minLength} characters`),
  department: z.string().optional(),
  title: z.string().optional(),
});

// ─────────────────────────────────────────────────────────────
// SUBMISSIONS
// ─────────────────────────────────────────────────────────────

export const createSubmissionSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(300),
  protocolType: z.enum(appConfig.protocolTypes),
  category: z.enum(appConfig.submissionCategories),
  abstract: z.string().max(5000).optional(),
  methodology: z.string().max(20000).optional(),
  riskAssessment: z.string().max(10000).optional(),
  fundingSource: z.string().max(500).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  piId: z.string().cuid().optional(),
  templateId: z.string().cuid().optional(),
});

export const updateSubmissionSchema = createSubmissionSchema.partial().extend({
  id: z.string().cuid(),
});

/** Validate that endDate is after startDate when both are present */
export const submissionDateRefinement = (data: { startDate?: Date; endDate?: Date }) => {
  if (data.startDate && data.endDate && data.endDate <= data.startDate) {
    return false;
  }
  return true;
};

// ─────────────────────────────────────────────────────────────
// REVIEWS
// ─────────────────────────────────────────────────────────────

export const createReviewSchema = z.object({
  submissionId: z.string().cuid(),
  assignmentId: z.string().cuid(),
  decision: z.enum([
    ReviewDecision.APPROVE,
    ReviewDecision.REJECT,
    ReviewDecision.REVISIONS_NEEDED,
    ReviewDecision.DEFER,
  ]),
  summary: z.string().min(20, 'Review summary must be at least 20 characters').max(10000),
  riskLevel: z.enum(['low', 'medium', 'high']).optional(),
  conditions: z.string().max(5000).optional(),
  privateNotes: z.string().max(5000).optional(),
});

// ─────────────────────────────────────────────────────────────
// COMMENTS
// ─────────────────────────────────────────────────────────────

export const createCommentSchema = z.object({
  submissionId: z.string().cuid(),
  body: z.string().min(1, 'Comment cannot be empty').max(5000),
  parentId: z.string().cuid().optional(),
  isInternal: z.boolean().default(false),
});

// ─────────────────────────────────────────────────────────────
// WORKFLOW ACTIONS
// ─────────────────────────────────────────────────────────────

export const transitionSchema = z.object({
  submissionId: z.string().cuid(),
  action: z.string().min(1),
  note: z.string().max(2000).optional(),
});

// ─────────────────────────────────────────────────────────────
// REVIEWER ASSIGNMENT
// ─────────────────────────────────────────────────────────────

export const assignReviewerSchema = z.object({
  submissionId: z.string().cuid(),
  reviewerIds: z.array(z.string().cuid()).min(1).max(appConfig.maxReviewersPerSubmission),
  dueDate: z.coerce.date().optional(),
});

// ─────────────────────────────────────────────────────────────
// ADMIN
// ─────────────────────────────────────────────────────────────

export const updateUserRoleSchema = z.object({
  userId: z.string().cuid(),
  roles: z.array(z.enum(['researcher', 'reviewer', 'chair', 'admin'])).min(1),
});

export const createTemplateSchema = z.object({
  name: z.string().min(3).max(200),
  description: z.string().max(1000).optional(),
  protocolType: z.enum(appConfig.protocolTypes),
  category: z.enum(appConfig.submissionCategories),
  formSchema: z.record(z.string(), z.unknown()), // JSON schema - validated at runtime
});

// ─────────────────────────────────────────────────────────────
// SEARCH / FILTERS
// ─────────────────────────────────────────────────────────────

export const submissionFilterSchema = z.object({
  status: z.array(z.string()).optional(),
  protocolType: z.array(z.string()).optional(),
  category: z.array(z.string()).optional(),
  search: z.string().max(200).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(appConfig.pageSize),
  sortBy: z.enum(['createdAt', 'submittedAt', 'title', 'status']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// ─────────────────────────────────────────────────────────────
// TYPE EXPORTS (infer types from schemas for use in forms)
// ─────────────────────────────────────────────────────────────

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateSubmissionInput = z.infer<typeof createSubmissionSchema>;
export type UpdateSubmissionInput = z.infer<typeof updateSubmissionSchema>;
export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type TransitionInput = z.infer<typeof transitionSchema>;
export type AssignReviewerInput = z.infer<typeof assignReviewerSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type CreateTemplateInput = z.infer<typeof createTemplateSchema>;
export type SubmissionFilterInput = z.infer<typeof submissionFilterSchema>;
