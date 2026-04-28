/**
 * New submission page.
 * Multi-step form for creating a research submission.
 * Supports template selection and auto-save to drafts.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'New Submission - ResearchReview',
};

export default async function NewSubmissionPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.SUBMISSION_CREATE);

  // TODO: fetch available templates for template picker

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">New Submission</h1>

      {/* Template selector (optional) */}
      {/* TODO: TemplateSelector component */}
      <section className="rounded-lg border p-4">
        <p className="text-sm text-gray-500">Template selector stub - choose a template to pre-fill fields</p>
      </section>

      {/* Submission form - multi-section */}
      {/* TODO: SubmissionForm component with sections:
          1. Basic Info (title, protocol type, category)
          2. Details (abstract, methodology, risk assessment)
          3. Personnel (PI selection, co-investigators)
          4. Funding & Timeline (funding source, start/end dates)
          5. Documents (file uploads)
          6. Review & Submit
      */}
      <form className="space-y-6">
        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Basic Information</h2>
          <p className="text-sm text-gray-500">Form fields stub - title, protocol type, category</p>
        </section>

        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Research Details</h2>
          <p className="text-sm text-gray-500">Form fields stub - abstract, methodology, risk assessment</p>
        </section>

        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Personnel</h2>
          <p className="text-sm text-gray-500">Form fields stub - PI selector, co-investigators</p>
        </section>

        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Funding & Timeline</h2>
          <p className="text-sm text-gray-500">Form fields stub - funding source, start/end dates</p>
        </section>

        <section className="rounded-lg border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Documents</h2>
          <p className="text-sm text-gray-500">File upload stub - drag and drop, labeled uploads</p>
        </section>

        <div className="flex justify-between">
          <button type="button" className="rounded-md border px-4 py-2 text-sm">
            Save Draft
          </button>
          <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-white text-sm">
            Submit for Review
          </button>
        </div>
      </form>
    </div>
  );
}
