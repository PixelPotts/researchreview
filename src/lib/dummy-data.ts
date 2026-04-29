/**
 * Dummy data for UI development.
 * Provides realistic sample data for all pages without needing a database.
 * All dates are relative to "now" so the data always looks fresh.
 */

import type {
  SubmissionListItem,
  SubmissionDetail,
  ReviewInfo,
  ReviewAssignmentInfo,
  CommentInfo,
  DocumentInfo,
  StatusTransitionInfo,
  AuditLogEntry,
  DashboardStats,
  WorkflowAction,
  PaginatedResult,
} from '@/types';

// ── Helpers ──────────────────────────────────────────────────

function daysAgo(n: number): Date {
  return new Date(Date.now() - n * 86400000);
}

function hoursAgo(n: number): Date {
  return new Date(Date.now() - n * 3600000);
}

function daysFromNow(n: number): Date {
  return new Date(Date.now() + n * 86400000);
}

// ── Users ────────────────────────────────────────────────────

export interface DummyUser {
  id: string;
  email: string;
  name: string;
  roles: string[];
  department: string;
  title: string;
  isActive: boolean;
  createdAt: Date;
}

export const DUMMY_USERS: DummyUser[] = [
  { id: 'user-alice', email: 'alice@example.com', name: 'Alice Chen', roles: ['researcher'], department: 'Biology', title: 'Associate Professor', isActive: true, createdAt: daysAgo(180) },
  { id: 'user-bob', email: 'bob@example.com', name: 'Bob Martinez', roles: ['reviewer'], department: 'Ethics Board', title: 'Ethics Officer', isActive: true, createdAt: daysAgo(150) },
  { id: 'user-carol', email: 'carol@example.com', name: 'Carol Thompson', roles: ['chair'], department: 'IRB Committee', title: 'Committee Chair', isActive: true, createdAt: daysAgo(200) },
  { id: 'user-dave', email: 'dave@example.com', name: 'Dave Wilson', roles: ['admin'], department: 'Research Office', title: 'Research Admin', isActive: true, createdAt: daysAgo(365) },
  { id: 'user-eve', email: 'eve@example.com', name: 'Eve Johnson', roles: ['researcher', 'reviewer'], department: 'Chemistry', title: 'Senior Researcher', isActive: true, createdAt: daysAgo(120) },
  { id: 'user-frank', email: 'frank@example.com', name: 'Frank Lee', roles: ['researcher'], department: 'Psychology', title: 'PhD Candidate', isActive: false, createdAt: daysAgo(90) },
];

// ── Submissions ──────────────────────────────────────────────

export const DUMMY_SUBMISSIONS: SubmissionListItem[] = [
  { id: 'sub-001', title: 'Effects of Caffeine on Memory Retention in College Students', protocolType: 'human_subjects', category: 'new_protocol', status: 'draft', authorName: 'Alice Chen', submittedAt: null, deadlineAt: null, createdAt: daysAgo(2) },
  { id: 'sub-002', title: 'Gene Therapy Approaches for Cystic Fibrosis Treatment', protocolType: 'recombinant_dna', category: 'new_protocol', status: 'submitted', authorName: 'Alice Chen', submittedAt: daysAgo(5), deadlineAt: daysFromNow(25), createdAt: daysAgo(10) },
  { id: 'sub-003', title: 'Impact of Sleep Deprivation on Cognitive Function', protocolType: 'human_subjects', category: 'new_protocol', status: 'under_review', authorName: 'Alice Chen', submittedAt: daysAgo(14), deadlineAt: daysFromNow(16), createdAt: daysAgo(20) },
  { id: 'sub-004', title: 'Novel Antibiotic Resistance Mechanisms in E. coli', protocolType: 'biosafety', category: 'new_protocol', status: 'approved', authorName: 'Alice Chen', submittedAt: daysAgo(45), deadlineAt: null, createdAt: daysAgo(60) },
  { id: 'sub-005', title: 'Nanoparticle Drug Delivery Systems for Cancer Treatment', protocolType: 'human_subjects', category: 'amendment', status: 'revisions_requested', authorName: 'Eve Johnson', piName: 'Alice Chen', submittedAt: daysAgo(20), deadlineAt: daysFromNow(10), createdAt: daysAgo(30) },
  { id: 'sub-006', title: 'Machine Learning in Medical Imaging Diagnostics', protocolType: 'human_subjects', category: 'new_protocol', status: 'rejected', authorName: 'Alice Chen', submittedAt: daysAgo(35), deadlineAt: null, createdAt: daysAgo(50) },
  { id: 'sub-007', title: 'Stem Cell Differentiation Protocols for Neural Tissue', protocolType: 'recombinant_dna', category: 'new_protocol', status: 'assigned', authorName: 'Eve Johnson', submittedAt: daysAgo(7), deadlineAt: daysFromNow(23), createdAt: daysAgo(15) },
  { id: 'sub-008', title: 'CRISPR Gene Editing Safety Assessment', protocolType: 'recombinant_dna', category: 'new_protocol', status: 'committee_review', authorName: 'Alice Chen', submittedAt: daysAgo(25), deadlineAt: daysFromNow(5), createdAt: daysAgo(40) },
  { id: 'sub-009', title: 'Gut Microbiome Composition in Inflammatory Bowel Disease', protocolType: 'human_subjects', category: 'renewal', status: 'draft', authorName: 'Eve Johnson', submittedAt: null, deadlineAt: null, createdAt: daysAgo(1) },
  { id: 'sub-010', title: 'Behavioral Effects of Social Media on Adolescents', protocolType: 'human_subjects', category: 'new_protocol', status: 'resubmitted', authorName: 'Alice Chen', submittedAt: daysAgo(3), deadlineAt: daysFromNow(27), createdAt: daysAgo(55) },
];

// ── Full Submission Detail ───────────────────────────────────

export function getDummySubmissionDetail(id: string): SubmissionDetail | null {
  const item = DUMMY_SUBMISSIONS.find((s) => s.id === id);
  if (!item) return null;

  const details: Record<string, Partial<SubmissionDetail>> = {
    'sub-001': {
      abstract: 'This study investigates the effects of varying doses of caffeine on short-term and long-term memory retention in college-aged participants (18-25). Using a double-blind, placebo-controlled design, participants will complete standardized memory tests after consuming caffeine or placebo beverages.',
      methodology: 'A randomized, double-blind, placebo-controlled crossover study with 60 participants. Each participant will attend 3 sessions (placebo, 100mg caffeine, 200mg caffeine) separated by one-week washout periods. Memory will be assessed using the Rey Auditory Verbal Learning Test (RAVLT) and visual pattern recognition tasks.',
      riskAssessment: 'Minimal risk. Caffeine doses are within normal dietary range. Participants with cardiovascular conditions, anxiety disorders, or caffeine sensitivity will be excluded. Mild side effects (jitteriness, mild headache) may occur but are transient.',
      fundingSource: 'NIH Grant R15-NS112847',
      startDate: daysFromNow(30),
      endDate: daysFromNow(365),
      version: 1,
      documents: [],
      reviews: [],
      comments: [],
      statusHistory: [],
      availableActions: [
        { action: 'submit', label: 'Submit', toStatus: 'submitted', requiresComment: false, isDestructive: false },
        { action: 'withdraw', label: 'Withdraw', toStatus: 'withdrawn', requiresComment: false, isDestructive: true },
      ],
    },
    'sub-003': {
      abstract: 'This study examines the cognitive effects of acute sleep deprivation (24-48 hours) on executive function, attention, and working memory. We will use neuroimaging (fMRI) to identify neural correlates of cognitive decline under sleep-deprived conditions.',
      methodology: 'Within-subjects design with 40 healthy adults (21-35). Participants will complete cognitive assessments and fMRI scans at baseline (rested), after 24h sleep deprivation, and after 48h sleep deprivation. Recovery sleep will be monitored. The cognitive battery includes the n-back task, Stroop test, and PVT.',
      riskAssessment: 'Moderate risk due to extended sleep deprivation. Participants will be monitored continuously by trained staff. Stop criteria include: severe mood disturbance, inability to remain awake, or participant request. Post-study sleep recovery period is mandatory. Participants with sleep disorders, psychiatric conditions, or safety-sensitive occupations are excluded.',
      fundingSource: 'NSF Award #2215890',
      startDate: daysAgo(10),
      endDate: daysFromNow(180),
      version: 1,
      documents: [
        { id: 'doc-001', filename: 'protocol-v1.pdf', mimeType: 'application/pdf', sizeBytes: 2456789, label: 'protocol', version: 1, createdAt: daysAgo(20) },
        { id: 'doc-002', filename: 'consent-form.pdf', mimeType: 'application/pdf', sizeBytes: 345678, label: 'consent_form', version: 1, createdAt: daysAgo(20) },
        { id: 'doc-003', filename: 'budget-justification.xlsx', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', sizeBytes: 89012, label: 'budget', version: 1, createdAt: daysAgo(19) },
      ],
      reviews: [],
      comments: [
        { id: 'com-001', authorName: 'Bob Martinez', body: 'The stop criteria for sleep deprivation need to be more specific. What measurable thresholds will you use for "severe mood disturbance"?', isInternal: false, parentId: null, createdAt: daysAgo(8), replies: [
          { id: 'com-002', authorName: 'Alice Chen', body: 'Good point. We will use the POMS (Profile of Mood States) with a threshold of >2 SD above baseline for any subscale as the stop criterion.', isInternal: false, parentId: 'com-001', createdAt: daysAgo(7), replies: [] },
        ]},
        { id: 'com-003', authorName: 'Bob Martinez', body: 'Internal note: The fMRI component adds complexity. Consider recommending a pilot study first.', isInternal: true, parentId: null, createdAt: daysAgo(6), replies: [] },
      ],
      statusHistory: [
        { fromStatus: 'draft', toStatus: 'submitted', action: 'submit', actorName: 'Alice Chen', note: null, createdAt: daysAgo(14) },
        { fromStatus: 'submitted', toStatus: 'assigned', action: 'assign_reviewers', actorName: 'Dave Wilson', note: 'Assigned to Bob Martinez for initial review', createdAt: daysAgo(12) },
        { fromStatus: 'assigned', toStatus: 'under_review', action: 'begin_review', actorName: 'Bob Martinez', note: null, createdAt: daysAgo(10) },
      ],
      availableActions: [
        { action: 'approve', label: 'Approve', toStatus: 'approved', requiresComment: false, isDestructive: false },
        { action: 'reject', label: 'Reject', toStatus: 'rejected', requiresComment: true, isDestructive: true },
        { action: 'request_revisions', label: 'Request Revisions', toStatus: 'revisions_requested', requiresComment: true, isDestructive: false },
        { action: 'escalate_to_committee', label: 'Escalate To Committee', toStatus: 'committee_review', requiresComment: false, isDestructive: false },
      ],
    },
    'sub-004': {
      abstract: 'Investigation of novel beta-lactamase variants conferring resistance to last-resort antibiotics in clinical E. coli isolates. This study characterizes the molecular mechanisms and develops rapid diagnostic assays.',
      methodology: 'Collection of 200 clinical E. coli isolates from 5 hospitals. Whole genome sequencing, MIC determination for 12 antibiotics, plasmid characterization, and expression of putative resistance genes in susceptible backgrounds.',
      riskAssessment: 'BSL-2 containment required. All antibiotic-resistant isolates handled per institutional biosafety protocols. Decontamination procedures for all waste. No human subjects involved.',
      fundingSource: 'CDC Emerging Infections Program',
      startDate: daysAgo(30),
      endDate: daysFromNow(335),
      version: 1,
      documents: [
        { id: 'doc-004', filename: 'protocol-v2-final.pdf', mimeType: 'application/pdf', sizeBytes: 3567890, label: 'protocol', version: 2, createdAt: daysAgo(50) },
        { id: 'doc-005', filename: 'biosafety-plan.pdf', mimeType: 'application/pdf', sizeBytes: 1234567, label: 'other', version: 1, createdAt: daysAgo(55) },
      ],
      reviews: [
        { id: 'rev-001', reviewerName: 'Bob Martinez', decision: 'approve', summary: 'Well-designed study with appropriate biosafety measures. The rapid diagnostic component is particularly valuable for clinical translation. Recommend approval with minor conditions.', riskLevel: 'medium', conditions: 'Quarterly biosafety compliance reports required. All new resistance genes must be reported to CDC within 48 hours of confirmation.', createdAt: daysAgo(40) },
        { id: 'rev-002', reviewerName: 'Eve Johnson', decision: 'approve', summary: 'Strong methodology. The multi-hospital sampling strategy will provide robust epidemiological data. Biosafety protocols are comprehensive and appropriate for BSL-2 work.', riskLevel: 'medium', conditions: null, createdAt: daysAgo(38) },
      ],
      comments: [],
      statusHistory: [
        { fromStatus: 'draft', toStatus: 'submitted', action: 'submit', actorName: 'Alice Chen', note: null, createdAt: daysAgo(45) },
        { fromStatus: 'submitted', toStatus: 'assigned', action: 'assign_reviewers', actorName: 'Dave Wilson', note: null, createdAt: daysAgo(43) },
        { fromStatus: 'assigned', toStatus: 'under_review', action: 'begin_review', actorName: 'Bob Martinez', note: null, createdAt: daysAgo(42) },
        { fromStatus: 'under_review', toStatus: 'approved', action: 'approve', actorName: 'Bob Martinez', note: 'Approved with conditions', createdAt: daysAgo(35) },
      ],
      availableActions: [
        { action: 'close', label: 'Close', toStatus: 'closed', requiresComment: false, isDestructive: false },
      ],
    },
  };

  const extra = details[id] ?? {
    abstract: 'Research abstract for this submission. Details the scope and objectives of the proposed research protocol.',
    methodology: 'Description of the research methodology to be employed, including study design, sample size, and analytical approaches.',
    riskAssessment: 'Assessment of potential risks to participants and mitigation strategies.',
    fundingSource: 'Internal Research Fund',
    startDate: daysFromNow(30),
    endDate: daysFromNow(365),
    version: 1,
    documents: [],
    reviews: [],
    comments: [],
    statusHistory: [
      { fromStatus: 'draft', toStatus: 'submitted', action: 'submit', actorName: item.authorName, note: null, createdAt: item.submittedAt ?? daysAgo(5) },
    ],
    availableActions: [],
  };

  return { ...item, ...extra } as SubmissionDetail;
}

// ── Review Assignments ───────────────────────────────────────

export const DUMMY_ASSIGNMENTS: ReviewAssignmentInfo[] = [
  { id: 'asgn-001', submissionId: 'sub-003', submissionTitle: 'Impact of Sleep Deprivation on Cognitive Function', assignedAt: daysAgo(12), dueDate: daysFromNow(2), completed: false },
  { id: 'asgn-002', submissionId: 'sub-007', submissionTitle: 'Stem Cell Differentiation Protocols for Neural Tissue', assignedAt: daysAgo(5), dueDate: daysFromNow(9), completed: false },
  { id: 'asgn-003', submissionId: 'sub-008', submissionTitle: 'CRISPR Gene Editing Safety Assessment', assignedAt: daysAgo(20), dueDate: daysAgo(5), completed: false },
  { id: 'asgn-004', submissionId: 'sub-004', submissionTitle: 'Novel Antibiotic Resistance Mechanisms in E. coli', assignedAt: daysAgo(43), dueDate: daysAgo(30), completed: true },
  { id: 'asgn-005', submissionId: 'sub-006', submissionTitle: 'Machine Learning in Medical Imaging Diagnostics', assignedAt: daysAgo(30), dueDate: daysAgo(15), completed: true },
];

// ── Dashboard Stats ──────────────────────────────────────────

export const DUMMY_STATS: DashboardStats = {
  totalSubmissions: 10,
  pendingReviews: 3,
  approvedThisMonth: 1,
  avgReviewDays: 12,
  statusBreakdown: {
    draft: 2,
    submitted: 1,
    pi_review: 0,
    assigned: 1,
    under_review: 1,
    revisions_requested: 1,
    resubmitted: 1,
    committee_review: 1,
    approved: 1,
    rejected: 1,
    withdrawn: 0,
    expired: 0,
    closed: 0,
  },
};

// ── Templates ────────────────────────────────────────────────

export interface DummyTemplate {
  id: string;
  name: string;
  protocolType: string;
  category: string;
  description: string;
  isActive: boolean;
  submissionCount: number;
  createdAt: Date;
}

export const DUMMY_TEMPLATES: DummyTemplate[] = [
  { id: 'tpl-001', name: 'Human Subjects — New Protocol', protocolType: 'human_subjects', category: 'new_protocol', description: 'Standard template for new human subjects research protocols. Includes consent form requirements and IRB review checklist.', isActive: true, submissionCount: 24, createdAt: daysAgo(300) },
  { id: 'tpl-002', name: 'Animal Research — New Protocol', protocolType: 'animal_research', category: 'new_protocol', description: 'Template for IACUC submissions involving vertebrate animals. Covers housing, procedures, and humane endpoints.', isActive: true, submissionCount: 8, createdAt: daysAgo(280) },
  { id: 'tpl-003', name: 'Biosafety — Amendment', protocolType: 'biosafety', category: 'amendment', description: 'Amendment template for modifying existing biosafety protocols. Requires change justification and updated risk assessment.', isActive: true, submissionCount: 5, createdAt: daysAgo(250) },
  { id: 'tpl-004', name: 'Recombinant DNA — New Protocol', protocolType: 'recombinant_dna', category: 'new_protocol', description: 'IBC submission template for recombinant DNA research. Includes NIH Guidelines compliance checklist.', isActive: false, submissionCount: 3, createdAt: daysAgo(200) },
];

// ── Audit Log ────────────────────────────────────────────────

export const DUMMY_AUDIT_LOG: AuditLogEntry[] = [
  { id: 'aud-001', actorName: 'Alice Chen', action: 'submission.create', resource: 'submission', resourceId: 'sub-001', metadata: null, createdAt: daysAgo(2) },
  { id: 'aud-002', actorName: 'Alice Chen', action: 'submission.submit', resource: 'submission', resourceId: 'sub-002', metadata: { from: 'draft', to: 'submitted' }, createdAt: daysAgo(5) },
  { id: 'aud-003', actorName: 'Dave Wilson', action: 'submission.assign_reviewers', resource: 'submission', resourceId: 'sub-003', metadata: { reviewerIds: ['user-bob'] }, createdAt: daysAgo(12) },
  { id: 'aud-004', actorName: 'Bob Martinez', action: 'review.submit', resource: 'review', resourceId: 'rev-001', metadata: { decision: 'approve', submissionId: 'sub-004' }, createdAt: daysAgo(40) },
  { id: 'aud-005', actorName: 'Eve Johnson', action: 'review.submit', resource: 'review', resourceId: 'rev-002', metadata: { decision: 'approve', submissionId: 'sub-004' }, createdAt: daysAgo(38) },
  { id: 'aud-006', actorName: 'Bob Martinez', action: 'submission.approve', resource: 'submission', resourceId: 'sub-004', metadata: { from: 'under_review', to: 'approved' }, createdAt: daysAgo(35) },
  { id: 'aud-007', actorName: 'Dave Wilson', action: 'user.deactivate', resource: 'user', resourceId: 'user-frank', metadata: { reason: 'Graduated' }, createdAt: daysAgo(30) },
  { id: 'aud-008', actorName: 'Alice Chen', action: 'submission.resubmit', resource: 'submission', resourceId: 'sub-010', metadata: { from: 'revisions_requested', to: 'resubmitted', version: 2 }, createdAt: daysAgo(3) },
  { id: 'aud-009', actorName: 'Carol Thompson', action: 'submission.escalate_to_committee', resource: 'submission', resourceId: 'sub-008', metadata: { from: 'under_review', to: 'committee_review' }, createdAt: daysAgo(10) },
  { id: 'aud-010', actorName: 'Alice Chen', action: 'document.upload', resource: 'document', resourceId: 'doc-001', metadata: { filename: 'protocol-v1.pdf', submissionId: 'sub-003' }, createdAt: daysAgo(20) },
  { id: 'aud-011', actorName: 'Dave Wilson', action: 'template.create', resource: 'template', resourceId: 'tpl-001', metadata: { name: 'Human Subjects — New Protocol' }, createdAt: daysAgo(300) },
  { id: 'aud-012', actorName: 'Alice Chen', action: 'submission.create', resource: 'submission', resourceId: 'sub-009', metadata: null, createdAt: daysAgo(1) },
];

// ── Notifications ────────────────────────────────────────────

export interface DummyNotification {
  id: string;
  title: string;
  body: string;
  link: string | null;
  read: boolean;
  createdAt: Date;
}

export const DUMMY_NOTIFICATIONS: DummyNotification[] = [
  { id: 'notif-001', title: 'Review assignment', body: 'You have been assigned to review "Stem Cell Differentiation Protocols for Neural Tissue"', link: '/reviews/asgn-002', read: false, createdAt: daysAgo(5) },
  { id: 'notif-002', title: 'Review overdue', body: 'Your review of "CRISPR Gene Editing Safety Assessment" is past the due date', link: '/reviews/asgn-003', read: false, createdAt: daysAgo(4) },
  { id: 'notif-003', title: 'Revisions requested', body: 'Revisions have been requested on "Nanoparticle Drug Delivery Systems for Cancer Treatment"', link: '/submissions/sub-005', read: false, createdAt: daysAgo(8) },
  { id: 'notif-004', title: 'Submission approved', body: 'Your submission "Novel Antibiotic Resistance Mechanisms in E. coli" has been approved', link: '/submissions/sub-004', read: true, createdAt: daysAgo(35) },
  { id: 'notif-005', title: 'New submission received', body: 'A new submission "Behavioral Effects of Social Media on Adolescents" has been resubmitted for review', link: '/submissions/sub-010', read: true, createdAt: daysAgo(3) },
];

// ── Compliance Report ────────────────────────────────────────

export const DUMMY_COMPLIANCE_REPORT = {
  totalSubmissions: 10,
  approvedCount: 1,
  rejectedCount: 1,
  avgReviewDays: 12,
  byProtocolType: {
    human_subjects: 6,
    recombinant_dna: 3,
    biosafety: 1,
  } as Record<string, number>,
  byStatus: {
    draft: 2,
    submitted: 1,
    assigned: 1,
    under_review: 1,
    revisions_requested: 1,
    resubmitted: 1,
    committee_review: 1,
    approved: 1,
    rejected: 1,
  } as Record<string, number>,
  monthlyTrend: [
    { month: 'Nov 2025', count: 2 },
    { month: 'Dec 2025', count: 3 },
    { month: 'Jan 2026', count: 1 },
    { month: 'Feb 2026', count: 2 },
    { month: 'Mar 2026', count: 4 },
    { month: 'Apr 2026', count: 3 },
  ],
};
