'use server';

/**
 * Server actions for admin operations.
 * User management, template management, reports, and audit log viewing.
 */

import { db } from '@/lib/db';
import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { auditLog, queryAuditLogs } from '@/lib/audit';
import { updateUserRoleSchema, createTemplateSchema } from '@/types/validation';
import type { ActionResult, PaginatedResult, AuditLogEntry } from '@/types';

// ─────────────────────────────────────────────────────────────
// USER MANAGEMENT
// ─────────────────────────────────────────────────────────────

/**
 * List all users with their roles.
 * Admin only.
 */
export async function listUsers(page = 1, pageSize = 25): Promise<ActionResult<PaginatedResult<{
  id: string;
  name: string;
  email: string;
  department: string | null;
  roles: string[];
  isActive: boolean;
  createdAt: Date;
}>>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_USERS);

  // TODO: implement with pagination
  // 1. Query users with roles relation
  // 2. Map roles to string array
  // 3. Return paginated result

  throw new Error('listUsers not implemented');
}

/**
 * Update a user's roles.
 * Admin only. Cannot remove your own admin role (safety check).
 */
export async function updateUserRoles(formData: FormData): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_USERS);

  const parsed = updateUserRoleSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, error: 'Validation failed' };
  }

  // TODO: implement
  // 1. Safety check: prevent removing own admin role
  // 2. Delete existing UserRole records for user
  // 3. Create new UserRole records
  // 4. Audit log

  throw new Error('updateUserRoles not implemented');
}

/**
 * Deactivate a user account.
 * Admin only. Soft-disable (sets isActive=false).
 */
export async function deactivateUser(userId: string): Promise<ActionResult> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_USERS);

  // TODO: implement
  // 1. Safety check: prevent deactivating yourself
  // 2. Set isActive=false
  // 3. Invalidate any active sessions
  // 4. Audit log

  throw new Error('deactivateUser not implemented');
}

// ─────────────────────────────────────────────────────────────
// TEMPLATE MANAGEMENT
// ─────────────────────────────────────────────────────────────

/**
 * Create a new submission template.
 * Admin only. Templates define pre-filled form structures.
 */
export async function createTemplate(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_MANAGE_TEMPLATES);

  const parsed = createTemplateSchema.safeParse({
    ...Object.fromEntries(formData),
    formSchema: JSON.parse(formData.get('formSchema') as string || '{}'),
  });
  if (!parsed.success) {
    return { success: false, error: 'Validation failed' };
  }

  // TODO: implement
  // 1. Create SubmissionTemplate record
  // 2. Audit log
  // 3. Return template ID

  throw new Error('createTemplate not implemented');
}

/**
 * List all templates with usage counts.
 */
export async function listTemplates(): Promise<ActionResult<{
  id: string;
  name: string;
  protocolType: string;
  category: string;
  isActive: boolean;
  submissionCount: number;
}[]>> {
  const session = await requireSession();

  // TODO: implement
  // Readable by all authenticated users (they need to pick a template)
  // Include count of submissions using each template

  throw new Error('listTemplates not implemented');
}

// ─────────────────────────────────────────────────────────────
// REPORTS & AUDIT
// ─────────────────────────────────────────────────────────────

/**
 * Get system-wide compliance report data.
 * Admin and chair only.
 */
export async function getComplianceReport(dateFrom?: Date, dateTo?: Date): Promise<ActionResult<{
  totalSubmissions: number;
  approvedCount: number;
  rejectedCount: number;
  avgReviewDays: number;
  byProtocolType: Record<string, number>;
  byStatus: Record<string, number>;
  monthlyTrend: { month: string; count: number }[];
}>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_VIEW_REPORTS);

  // TODO: implement with Prisma aggregations
  // 1. Count submissions by status
  // 2. Count by protocol type
  // 3. Calculate average review duration (submittedAt to approvedAt)
  // 4. Monthly submission trend
  // 5. Return aggregated data

  throw new Error('getComplianceReport not implemented');
}

/**
 * Query the audit log.
 * Admin only. Returns paginated, filterable audit entries.
 */
export async function getAuditLog(filters: {
  page?: number;
  resource?: string;
  action?: string;
  fromDate?: Date;
  toDate?: Date;
}): Promise<ActionResult<PaginatedResult<AuditLogEntry>>> {
  const session = await requireSession();
  requirePermission(session.user, Permission.ADMIN_AUDIT_LOG);

  // TODO: delegate to queryAuditLogs in lib/audit.ts
  throw new Error('getAuditLog not implemented');
}
