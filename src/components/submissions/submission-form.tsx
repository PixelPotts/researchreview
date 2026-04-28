'use client';

/**
 * SubmissionForm - multi-section form for creating/editing submissions.
 * Uses react-hook-form + zod for client-side validation.
 * Supports auto-save to draft and template pre-filling.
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

/**
 * Renders the full submission form with validation.
 * Sections: Basic Info, Details, Personnel, Timeline, Documents.
 * TODO: Implement each section with proper form fields.
 */
export function SubmissionForm({ defaultValues, onSubmit, isEditing }: SubmissionFormProps) {
  const form = useForm<CreateSubmissionInput>({
    resolver: zodResolver(createSubmissionSchema) as any,
    defaultValues: defaultValues ?? {
      protocolType: 'human_subjects',
      category: 'new_protocol',
    },
  });

  // TODO: implement form UI with:
  // - Input fields bound to form.register()
  // - Error messages from form.formState.errors
  // - Auto-save draft on blur (debounced)
  // - Template pre-fill on template selection change
  // - File upload section (separate from form data, uses uploadDocument action)
  // - Submit button that converts to FormData and calls onSubmit

  return (
    <form action={onSubmit} className="space-y-6">
      <p className="text-sm text-gray-500">
        SubmissionForm component stub - implement with react-hook-form fields
      </p>
    </form>
  );
}
