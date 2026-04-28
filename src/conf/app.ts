/**
 * Application-wide constants and settings.
 * Non-secret values that control app behavior.
 */

export const appConfig = {
  name: 'ResearchReview',
  description: 'Institutional Research Compliance System',
  version: '0.1.0',

  /** Maximum items per page in list views */
  pageSize: 25,

  /** How long (ms) before an idle session is logged out */
  sessionTimeoutMs: 30 * 60 * 1000, // 30 minutes

  /** Deadline warning threshold - notify N days before due */
  deadlineWarningDays: 3,

  /** Max reviewers assignable to a single submission */
  maxReviewersPerSubmission: 5,

  /** Supported research protocol types */
  protocolTypes: [
    'human_subjects',
    'animal_research',
    'biosafety',
    'radiation',
    'recombinant_dna',
    'export_control',
  ] as const,

  /** Supported submission categories */
  submissionCategories: [
    'new_protocol',
    'amendment',
    'renewal',
    'closure',
    'adverse_event',
  ] as const,
} as const;

export type ProtocolType = (typeof appConfig.protocolTypes)[number];
export type SubmissionCategory = (typeof appConfig.submissionCategories)[number];
