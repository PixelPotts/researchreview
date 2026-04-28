/**
 * Search and filtering utilities for submissions.
 * Builds Prisma queries from filter parameters.
 * Provides both full-text search and structured filters.
 */

import { db } from '@/lib/db';
import { appConfig } from '@/conf/app';
import type { SubmissionFilters, PaginatedResult, SubmissionListItem } from '@/types';

/**
 * Build a Prisma `where` clause from filter parameters.
 * Combines multiple filters with AND logic.
 */
function buildWhereClause(filters: SubmissionFilters): Record<string, unknown> {
  const where: Record<string, unknown> = {};

  if (filters.status?.length) {
    where.status = { in: filters.status };
  }

  if (filters.protocolType?.length) {
    where.protocolType = { in: filters.protocolType };
  }

  if (filters.category?.length) {
    where.category = { in: filters.category };
  }

  if (filters.authorId) {
    where.authorId = filters.authorId;
  }

  if (filters.search) {
    // Search across title and abstract
    where.OR = [
      { title: { contains: filters.search, mode: 'insensitive' } },
      { abstract: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  if (filters.dateFrom || filters.dateTo) {
    where.createdAt = {
      ...(filters.dateFrom && { gte: filters.dateFrom }),
      ...(filters.dateTo && { lte: filters.dateTo }),
    };
  }

  return where;
}

/**
 * Query submissions with filtering, sorting, and pagination.
 * Returns paginated results with total count for UI.
 */
export async function searchSubmissions(
  filters: SubmissionFilters
): Promise<PaginatedResult<SubmissionListItem>> {
  const page = filters.page ?? 1;
  const pageSize = filters.pageSize ?? appConfig.pageSize;
  const where = buildWhereClause(filters);

  const [items, total] = await Promise.all([
    db.submission.findMany({
      where,
      select: {
        id: true,
        title: true,
        protocolType: true,
        category: true,
        status: true,
        submittedAt: true,
        deadlineAt: true,
        createdAt: true,
        author: { select: { name: true } },
        pi: { select: { name: true } },
      },
      orderBy: { [filters.sortBy ?? 'createdAt']: filters.sortOrder ?? 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    db.submission.count({ where }),
  ]);

  return {
    items: items.map((s: any) => ({
      id: s.id,
      title: s.title,
      protocolType: s.protocolType as any,
      category: s.category as any,
      status: s.status as any,
      authorName: s.author.name,
      piName: s.pi?.name ?? undefined,
      submittedAt: s.submittedAt,
      deadlineAt: s.deadlineAt,
      createdAt: s.createdAt,
    })),
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

/**
 * Get dashboard statistics for a user.
 * Aggregates submission counts by status, review metrics, etc.
 * TODO: Implement per-role dashboard stats.
 */
export async function getDashboardStats(_userId: string, _roles: string[]) {
  // TODO: implement with Prisma aggregations
  // Different roles see different stats:
  //   - Researcher: my submissions breakdown, pending revisions
  //   - Reviewer: my assigned reviews, completed this month
  //   - Admin/Chair: system-wide metrics, bottleneck detection
  throw new Error('getDashboardStats not implemented');
}
