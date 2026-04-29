/**
 * New submission page.
 * Renders the full SubmissionForm component.
 */

import { requireSession } from '@/lib/auth';
import { requirePermission } from '@/lib/permissions';
import { Permission } from '@/conf/roles';
import { SubmissionForm } from '@/components/submissions/submission-form';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'New Submission - ResearchReview',
};

export default async function NewSubmissionPage() {
  const session = await requireSession();
  requirePermission(session.user, Permission.SUBMISSION_CREATE);

  async function handleSubmit(data: FormData) {
    'use server';
    // TODO: call createSubmission(data)
    // For now, dummy — just redirect
    const { redirect } = await import('next/navigation');
    redirect('/submissions');
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">New Submission</h1>
      <SubmissionForm onSubmit={handleSubmit} />
    </div>
  );
}
