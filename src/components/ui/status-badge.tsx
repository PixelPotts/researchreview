/**
 * StatusBadge - visual indicator for submission status.
 * Color-coded by workflow stage for quick scanning.
 */

import { SubmissionStatus } from '@/conf/workflow';
import type { SubmissionStatusType } from '@/conf/workflow';

const statusStyles: Record<string, string> = {
  [SubmissionStatus.DRAFT]: 'bg-gray-100 text-gray-700',
  [SubmissionStatus.SUBMITTED]: 'bg-blue-100 text-blue-700',
  [SubmissionStatus.PI_REVIEW]: 'bg-purple-100 text-purple-700',
  [SubmissionStatus.ASSIGNED]: 'bg-indigo-100 text-indigo-700',
  [SubmissionStatus.UNDER_REVIEW]: 'bg-yellow-100 text-yellow-700',
  [SubmissionStatus.REVISIONS_REQUESTED]: 'bg-orange-100 text-orange-700',
  [SubmissionStatus.RESUBMITTED]: 'bg-blue-100 text-blue-700',
  [SubmissionStatus.COMMITTEE_REVIEW]: 'bg-purple-100 text-purple-700',
  [SubmissionStatus.APPROVED]: 'bg-green-100 text-green-700',
  [SubmissionStatus.REJECTED]: 'bg-red-100 text-red-700',
  [SubmissionStatus.WITHDRAWN]: 'bg-gray-100 text-gray-500',
  [SubmissionStatus.EXPIRED]: 'bg-red-50 text-red-600',
  [SubmissionStatus.CLOSED]: 'bg-gray-100 text-gray-500',
};

interface StatusBadgeProps {
  status: SubmissionStatusType;
  className?: string;
}

/**
 * Renders a color-coded badge for a submission status.
 * Used in tables, cards, and detail headers.
 */
export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const style = statusStyles[status] || 'bg-gray-100 text-gray-700';
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style} ${className}`}>
      {label}
    </span>
  );
}
