'use client';

/**
 * ReviewForm - form for submitting a review decision.
 * Shows decision options, summary field, and optional conditions.
 * Conditional fields appear based on selected decision.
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

const decisions = [
  { value: 'approve', label: 'Approve', description: 'Protocol meets all requirements' },
  { value: 'reject', label: 'Reject', description: 'Protocol has fundamental issues' },
  { value: 'revisions_needed', label: 'Revisions Needed', description: 'Protocol needs changes before approval' },
  { value: 'defer', label: 'Defer', description: 'Defer to committee for further discussion' },
] as const;

const riskLevels = [
  { value: 'low', label: 'Low Risk' },
  { value: 'medium', label: 'Medium Risk' },
  { value: 'high', label: 'High Risk' },
] as const;

export function ReviewForm({ submissionId, assignmentId, onSubmit, onDecline }: ReviewFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateReviewInput>({
    resolver: zodResolver(createReviewSchema) as any,
    defaultValues: {
      submissionId,
      assignmentId,
    },
  });

  const selectedDecision = watch('decision');

  function toFormData(data: CreateReviewInput): FormData {
    const fd = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null && value !== '') {
        fd.append(key, String(value));
      }
    }
    return fd;
  }

  const submitHandler = handleSubmit(async (data) => {
    await onSubmit(toFormData(data));
  });

  return (
    <form onSubmit={submitHandler} className="space-y-6">
      <input type="hidden" {...register('submissionId')} />
      <input type="hidden" {...register('assignmentId')} />

      {/* Decision */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Decision <span className="text-red-500">*</span></h2>
        <div className="space-y-2">
          {decisions.map((d) => (
            <label
              key={d.value}
              className={`flex items-start gap-3 rounded-md border p-3 cursor-pointer transition-colors ${
                selectedDecision === d.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <input
                type="radio"
                value={d.value}
                {...register('decision')}
                className="mt-0.5"
              />
              <div>
                <span className="text-sm font-medium">{d.label}</span>
                <p className="text-xs text-gray-500">{d.description}</p>
              </div>
            </label>
          ))}
        </div>
        {errors.decision && (
          <p className="text-sm text-red-600">{errors.decision.message}</p>
        )}
      </section>

      {/* Summary */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Review Summary <span className="text-red-500">*</span></h2>
        <textarea
          {...register('summary')}
          className="w-full rounded-md border px-3 py-2 text-sm"
          rows={6}
          placeholder="Provide a detailed summary of your review (min 20 characters)..."
        />
        {errors.summary && (
          <p className="text-sm text-red-600">{errors.summary.message}</p>
        )}
      </section>

      {/* Risk Level */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Risk Level</h2>
        <div className="flex gap-4">
          {riskLevels.map((rl) => (
            <label key={rl.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value={rl.value}
                {...register('riskLevel')}
              />
              <span className="text-sm">{rl.label}</span>
            </label>
          ))}
        </div>
        {errors.riskLevel && (
          <p className="text-sm text-red-600">{errors.riskLevel.message}</p>
        )}
      </section>

      {/* Conditions (shown only when decision is 'approve') */}
      {selectedDecision === 'approve' && (
        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Conditions of Approval</h2>
          <textarea
            {...register('conditions')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={4}
            placeholder="List any conditions that must be met..."
          />
          {errors.conditions && (
            <p className="text-sm text-red-600">{errors.conditions.message}</p>
          )}
        </section>
      )}

      {/* Private Notes */}
      <section className="rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20 p-6 space-y-4">
        <h2 className="text-lg font-semibold">
          Private Notes
          <span className="ml-2 text-xs font-normal text-amber-700 dark:text-amber-400">
            Visible to reviewers and admin only
          </span>
        </h2>
        <textarea
          {...register('privateNotes')}
          className="w-full rounded-md border px-3 py-2 text-sm"
          rows={3}
          placeholder="Internal notes not visible to the submitter..."
        />
        {errors.privateNotes && (
          <p className="text-sm text-red-600">{errors.privateNotes.message}</p>
        )}
      </section>

      {/* Actions */}
      <div className="flex justify-between">
        <button
          type="button"
          onClick={onDecline}
          disabled={isSubmitting}
          className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
        >
          Decline Assignment
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </div>
    </form>
  );
}
