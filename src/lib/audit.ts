/**
 * Audit logging service.
 * Records all significant actions in an immutable log.
 * This is critical for compliance - every state change must be recorded.
 */

import { db } from '@/lib/db';

export interface AuditEntry {
  actorId: string | null;
  action: string;
  resource: string;
  resourceId?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Record an audit log entry.
 * Fire-and-forget by default - audit failures should not block user actions.
 * In production, consider also shipping these to an external log aggregator.
 */
export async function auditLog(entry: AuditEntry): Promise<void> {
  try {
    await db.auditLog.create({
      data: {
        actorId: entry.actorId,
        action: entry.action,
        resource: entry.resource,
        resourceId: entry.resourceId ?? null,
        metadata: (entry.metadata as any) ?? undefined,
      },
    });
  } catch (error) {
    // Audit logging should never crash the application.
    // In production, send this to an error tracker (Sentry, etc.)
    console.error('[AUDIT] Failed to write audit log:', error);
  }
}

/**
 * Query audit logs with filtering.
 * Used by the admin audit log viewer.
 * TODO: Implement pagination, date range filters, resource filters.
 */
export async function queryAuditLogs(filters: {
  actorId?: string;
  resource?: string;
  resourceId?: string;
  action?: string;
  fromDate?: Date;
  toDate?: Date;
  page?: number;
  pageSize?: number;
}) {
  // TODO: implement with Prisma query + pagination
  // Should join with User table to get actor names
  // Should support date range filtering
  // Should support text search on action/resource
  throw new Error('queryAuditLogs not implemented');
}
