/**
 * Notification configuration.
 * Defines which events trigger notifications and to whom.
 */

export const notificationConfig = {
  /** Channels available for delivery */
  channels: ['in_app', 'email'] as const,

  /** Default channel preference for new users */
  defaultChannels: ['in_app', 'email'] as const,

  /**
   * Event-to-notification mapping.
   * Each event defines who gets notified and via which template.
   */
  events: {
    submission_submitted: {
      recipients: ['admin'],
      template: 'submission_received',
      summary: 'New submission received',
    },
    submission_assigned: {
      recipients: ['assigned_reviewer'],
      template: 'review_assigned',
      summary: 'You have been assigned a submission to review',
    },
    review_completed: {
      recipients: ['submitter', 'admin'],
      template: 'review_completed',
      summary: 'A review has been completed on your submission',
    },
    revisions_requested: {
      recipients: ['submitter'],
      template: 'revisions_requested',
      summary: 'Revisions have been requested on your submission',
    },
    submission_approved: {
      recipients: ['submitter', 'admin'],
      template: 'submission_approved',
      summary: 'Your submission has been approved',
    },
    submission_rejected: {
      recipients: ['submitter'],
      template: 'submission_rejected',
      summary: 'Your submission was not approved',
    },
    deadline_approaching: {
      recipients: ['submitter'],
      template: 'deadline_warning',
      summary: 'A deadline is approaching for your submission',
    },
    protocol_expiring: {
      recipients: ['submitter'],
      template: 'protocol_expiring',
      summary: 'Your approved protocol is expiring soon',
    },
  },

  /** Digest settings: batch notifications instead of sending immediately */
  digest: {
    enabled: false,
    intervalMinutes: 60,
  },
} as const;

export type NotificationEvent = keyof typeof notificationConfig.events;
export type NotificationChannel = (typeof notificationConfig.channels)[number];
