/**
 * Notification service.
 * Dispatches in-app and email notifications based on system events.
 * Event definitions are in conf/notifications.ts.
 */

import { notificationConfig } from '@/conf/notifications';
import type { NotificationEvent } from '@/conf/notifications';
import { db } from '@/lib/db';
import { sendTemplatedEmail } from '@/lib/email';

interface NotificationContext {
  event: NotificationEvent;
  /** The submission this notification relates to */
  submissionId: string;
  /** Specific user IDs to notify (overrides default recipients when provided) */
  recipientIds?: string[];
  /** Template variables for email rendering */
  variables?: Record<string, string>;
}

/**
 * Dispatch a notification for a system event.
 * Resolves recipients, creates in-app notifications, and sends emails.
 */
export async function notify(ctx: NotificationContext): Promise<void> {
  const eventConfig = notificationConfig.events[ctx.event];
  if (!eventConfig) {
    console.warn(`[NOTIFY] Unknown event: ${ctx.event}`);
    return;
  }

  // Resolve recipient user IDs
  const recipientIds = ctx.recipientIds ?? (await resolveRecipients(ctx.event, ctx.submissionId));

  // Create in-app notifications
  if (notificationConfig.channels.includes('in_app')) {
    await createInAppNotifications(recipientIds, {
      event: ctx.event,
      title: eventConfig.summary,
      body: eventConfig.summary, // TODO: richer body from template
      link: `/submissions/${ctx.submissionId}`,
    });
  }

  // Send email notifications
  if (notificationConfig.channels.includes('email')) {
    await sendEmailNotifications(recipientIds, eventConfig.template, ctx.variables ?? {});
  }
}

/**
 * Resolve which user IDs should receive a notification.
 * Uses the recipient descriptors from config (e.g., "submitter", "admin", "assigned_reviewer").
 * TODO: Implement recipient resolution from database.
 */
async function resolveRecipients(
  _event: NotificationEvent,
  _submissionId: string
): Promise<string[]> {
  // TODO: implement
  // 1. Look up submission to get authorId, piId
  // 2. Look up assigned reviewers
  // 3. Look up admin users
  // 4. Map recipient descriptors to actual user IDs
  // 5. Deduplicate
  return [];
}

/**
 * Create in-app notification records for multiple users.
 */
async function createInAppNotifications(
  userIds: string[],
  data: { event: string; title: string; body: string; link: string }
): Promise<void> {
  if (userIds.length === 0) return;

  await db.notification.createMany({
    data: userIds.map((userId) => ({
      userId,
      event: data.event,
      title: data.title,
      body: data.body,
      link: data.link,
      channel: 'in_app',
    })),
  });
}

/**
 * Send email notifications to multiple users.
 */
async function sendEmailNotifications(
  userIds: string[],
  templateName: string,
  variables: Record<string, string>
): Promise<void> {
  if (userIds.length === 0) return;

  // Look up email addresses
  const users = await db.user.findMany({
    where: { id: { in: userIds }, isActive: true },
    select: { email: true },
  });

  const emails = users.map((u: { email: string }) => u.email);
  if (emails.length === 0) return;

  await sendTemplatedEmail(templateName, emails, variables);
}

/**
 * Mark a notification as read.
 */
export async function markNotificationRead(notificationId: string, userId: string): Promise<void> {
  await db.notification.updateMany({
    where: { id: notificationId, userId },
    data: { read: true, readAt: new Date() },
  });
}

/**
 * Get unread notification count for a user.
 */
export async function getUnreadCount(userId: string): Promise<number> {
  return db.notification.count({
    where: { userId, read: false },
  });
}

/**
 * Get notifications for a user with pagination.
 * TODO: Implement with cursor-based pagination.
 */
export async function getUserNotifications(
  _userId: string,
  _options?: { page?: number; pageSize?: number; unreadOnly?: boolean }
) {
  // TODO: implement with pagination and filtering
  throw new Error('getUserNotifications not implemented');
}
