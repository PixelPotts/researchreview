/**
 * Role & permission configuration.
 * Defines what each role can do throughout the system.
 * Uses a simple permission string system: "resource:action"
 */

export const Role = {
  RESEARCHER: 'researcher',
  REVIEWER: 'reviewer',
  CHAIR: 'chair',
  ADMIN: 'admin',
} as const;

export type RoleType = (typeof Role)[keyof typeof Role];

/** All permissions in the system */
export const Permission = {
  // Submissions
  SUBMISSION_CREATE: 'submission:create',
  SUBMISSION_READ_OWN: 'submission:read_own',
  SUBMISSION_READ_ASSIGNED: 'submission:read_assigned',
  SUBMISSION_READ_ALL: 'submission:read_all',
  SUBMISSION_EDIT_OWN: 'submission:edit_own',
  SUBMISSION_DELETE_OWN: 'submission:delete_own',
  SUBMISSION_SUBMIT: 'submission:submit',
  SUBMISSION_WITHDRAW: 'submission:withdraw',

  // Reviews
  REVIEW_CREATE: 'review:create',
  REVIEW_READ_OWN: 'review:read_own',
  REVIEW_READ_ALL: 'review:read_all',
  REVIEW_DECIDE: 'review:decide',

  // Committee
  COMMITTEE_FINAL_DECISION: 'committee:final_decision',
  COMMITTEE_ASSIGN_REVIEWERS: 'committee:assign_reviewers',

  // Admin
  ADMIN_MANAGE_USERS: 'admin:manage_users',
  ADMIN_MANAGE_TEMPLATES: 'admin:manage_templates',
  ADMIN_VIEW_REPORTS: 'admin:view_reports',
  ADMIN_SYSTEM_CONFIG: 'admin:system_config',
  ADMIN_AUDIT_LOG: 'admin:audit_log',

  // Documents
  DOCUMENT_UPLOAD: 'document:upload',
  DOCUMENT_DOWNLOAD_OWN: 'document:download_own',
  DOCUMENT_DOWNLOAD_ASSIGNED: 'document:download_assigned',
  DOCUMENT_DOWNLOAD_ALL: 'document:download_all',

  // Notifications
  NOTIFICATION_MANAGE: 'notification:manage',
} as const;

export type PermissionType = (typeof Permission)[keyof typeof Permission];

/**
 * Role-to-permissions mapping.
 * Each role inherits all permissions listed here.
 * Roles do NOT inherit from each other - be explicit.
 */
export const rolesConfig = {
  [Role.RESEARCHER]: [
    Permission.SUBMISSION_CREATE,
    Permission.SUBMISSION_READ_OWN,
    Permission.SUBMISSION_EDIT_OWN,
    Permission.SUBMISSION_DELETE_OWN,
    Permission.SUBMISSION_SUBMIT,
    Permission.SUBMISSION_WITHDRAW,
    Permission.DOCUMENT_UPLOAD,
    Permission.DOCUMENT_DOWNLOAD_OWN,
  ],

  [Role.REVIEWER]: [
    Permission.SUBMISSION_READ_ASSIGNED,
    Permission.REVIEW_CREATE,
    Permission.REVIEW_READ_OWN,
    Permission.REVIEW_DECIDE,
    Permission.DOCUMENT_DOWNLOAD_ASSIGNED,
  ],

  [Role.CHAIR]: [
    Permission.SUBMISSION_READ_ALL,
    Permission.REVIEW_READ_ALL,
    Permission.REVIEW_DECIDE,
    Permission.COMMITTEE_FINAL_DECISION,
    Permission.COMMITTEE_ASSIGN_REVIEWERS,
    Permission.DOCUMENT_DOWNLOAD_ALL,
    Permission.ADMIN_VIEW_REPORTS,
  ],

  [Role.ADMIN]: [
    Permission.SUBMISSION_READ_ALL,
    Permission.REVIEW_READ_ALL,
    Permission.COMMITTEE_ASSIGN_REVIEWERS,
    Permission.DOCUMENT_DOWNLOAD_ALL,
    Permission.ADMIN_MANAGE_USERS,
    Permission.ADMIN_MANAGE_TEMPLATES,
    Permission.ADMIN_VIEW_REPORTS,
    Permission.ADMIN_SYSTEM_CONFIG,
    Permission.ADMIN_AUDIT_LOG,
    Permission.NOTIFICATION_MANAGE,
  ],

  /** Default redirect after login, per role */
  defaultRedirects: {
    [Role.RESEARCHER]: '/dashboard',
    [Role.REVIEWER]: '/reviews',
    [Role.CHAIR]: '/reviews',
    [Role.ADMIN]: '/admin/users',
  },
} as const;
