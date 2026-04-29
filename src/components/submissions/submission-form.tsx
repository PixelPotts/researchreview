'use client';

/**
 * SubmissionForm - multi-section form for creating/editing submissions.
 * Uses react-hook-form + zod for client-side validation.
 * Supports template pre-filling and draft saving.
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createSubmissionSchema, type CreateSubmissionInput } from '@/types/validation';
import { appConfig } from '@/conf/app';

interface SubmissionFormProps {
  /** Pre-filled values (from template or existing draft) */
  defaultValues?: Partial<CreateSubmissionInput>;
  /** Server action to call on submit */
  onSubmit: (data: FormData) => Promise<void>;
  /** Whether this is editing an existing submission */
  isEditing?: boolean;
}

/** Human-readable labels for protocol types */
const protocolTypeLabels: Record<string, string> = {
  human_subjects: 'Human Subjects',
  animal_research: 'Animal Research',
  biosafety: 'Biosafety',
  radiation: 'Radiation',
  recombinant_dna: 'Recombinant DNA',
  export_control: 'Export Control',
};

/** Human-readable labels for submission categories */
const categoryLabels: Record<string, string> = {
  new_protocol: 'New Protocol',
  amendment: 'Amendment',
  renewal: 'Renewal',
  closure: 'Closure',
  adverse_event: 'Adverse Event',
};

export function SubmissionForm({ defaultValues, onSubmit, isEditing }: SubmissionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateSubmissionInput>({
    resolver: zodResolver(createSubmissionSchema) as any,
    defaultValues: defaultValues ?? {
      protocolType: 'human_subjects',
      category: 'new_protocol',
    },
  });

  function toFormData(data: CreateSubmissionInput): FormData {
    const fd = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null && value !== '') {
        fd.append(key, value instanceof Date ? value.toISOString() : String(value));
      }
    }
    return fd;
  }

  const submitHandler = handleSubmit(async (data) => {
    await onSubmit(toFormData(data));
  });

  return (
    <form onSubmit={submitHandler} className="space-y-6">
      {/* Section 1: Basic Info */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Basic Information</h2>

        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            {...register('title')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="Enter submission title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="protocolType" className="block text-sm font-medium mb-1">
              Protocol Type <span className="text-red-500">*</span>
            </label>
            <select
              id="protocolType"
              {...register('protocolType')}
              className="w-full rounded-md border px-3 py-2 text-sm"
            >
              {appConfig.protocolTypes.map((pt) => (
                <option key={pt} value={pt}>
                  {protocolTypeLabels[pt] ?? pt}
                </option>
              ))}
            </select>
            {errors.protocolType && (
              <p className="mt-1 text-sm text-red-600">{errors.protocolType.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              {...register('category')}
              className="w-full rounded-md border px-3 py-2 text-sm"
            >
              {appConfig.submissionCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabels[cat] ?? cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Research Details */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Research Details</h2>

        <div>
          <label htmlFor="abstract" className="block text-sm font-medium mb-1">
            Abstract
          </label>
          <textarea
            id="abstract"
            {...register('abstract')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={4}
            placeholder="Brief description of the research..."
          />
          {errors.abstract && (
            <p className="mt-1 text-sm text-red-600">{errors.abstract.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="methodology" className="block text-sm font-medium mb-1">
            Methodology
          </label>
          <textarea
            id="methodology"
            {...register('methodology')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={6}
            placeholder="Describe the research methodology..."
          />
          {errors.methodology && (
            <p className="mt-1 text-sm text-red-600">{errors.methodology.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="riskAssessment" className="block text-sm font-medium mb-1">
            Risk Assessment
          </label>
          <textarea
            id="riskAssessment"
            {...register('riskAssessment')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={4}
            placeholder="Identify and assess potential risks..."
          />
          {errors.riskAssessment && (
            <p className="mt-1 text-sm text-red-600">{errors.riskAssessment.message}</p>
          )}
        </div>
      </section>

      {/* Section 3: Personnel */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Personnel</h2>

        <div>
          <label htmlFor="piId" className="block text-sm font-medium mb-1">
            Principal Investigator (PI)
          </label>
          <input
            id="piId"
            type="text"
            {...register('piId')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="PI user ID (leave blank if you are the PI)"
          />
          {errors.piId && (
            <p className="mt-1 text-sm text-red-600">{errors.piId.message}</p>
          )}
        </div>
      </section>

      {/* Section 4: Funding & Timeline */}
      <section className="rounded-lg border p-6 space-y-4">
        <h2 className="text-lg font-semibold">Funding & Timeline</h2>

        <div>
          <label htmlFor="fundingSource" className="block text-sm font-medium mb-1">
            Funding Source
          </label>
          <input
            id="fundingSource"
            type="text"
            {...register('fundingSource')}
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="e.g., NIH Grant R01-12345"
          />
          {errors.fundingSource && (
            <p className="mt-1 text-sm text-red-600">{errors.fundingSource.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium mb-1">
              Start Date
            </label>
            <input
              id="startDate"
              type="date"
              {...register('startDate')}
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
            {errors.startDate && (
              <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="endDate" className="block text-sm font-medium mb-1">
              End Date
            </label>
            <input
              id="endDate"
              type="date"
              {...register('endDate')}
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
            {errors.endDate && (
              <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Submit bar */}
      <div className="flex justify-between">
        <button
          type="button"
          disabled={isSubmitting}
          className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
        >
          Save Draft
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : isEditing ? 'Update Submission' : 'Submit for Review'}
        </button>
      </div>
    </form>
  );
}
