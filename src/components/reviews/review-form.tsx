'use client';

/**
 * ReviewForm - form for submitting a review decision.
 * Shows decision options, summary field, and optional conditions.
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createReviewSchema, type CreateReviewInput } from '@/types/validation';

interface ReviewFormProps {
  submissionId: string;
  assignmentId: string;
  onSubmit: (data: FormData) => Promise<void>;
  onDecline: () => Promise<void>;
}

/**
 * Renders the review decision form.
 * Conditional fields appear based on decision selection:
 * - "Approve" shows conditions field
 * - "Reject" / "Revisions needed" requires detailed summary
 * TODO: implement with proper form controls.
 */
export function ReviewForm({ submissionId, assignmentId, onSubmit, onDecline }: ReviewFormProps) {
  const form = useForm<CreateReviewInput>({
    resolver: zodResolver(createReviewSchema) as any,
    defaultValues: {
      submissionId,
      assignmentId,
    },
  });

  // TODO: implement form UI with:
  // - Decision radio group (approve, reject, revisions_needed, defer)
  // - Summary textarea with character count
  // - Risk level selector (low/medium/high) - optional
  // - Conditions textarea (shown on approve)
  // - Private notes textarea
  // - Decline assignment button (separate action)

  return (
    <form action={onSubmit} className="space-y-6">
      <p className="text-sm text-gray-500">
        ReviewForm component stub - implement with decision radios, summary, conditions
      </p>
    </form>
  );
}
