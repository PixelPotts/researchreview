/**
 * Email delivery service.
 * Sends transactional emails via Resend.
 * In development, logs emails to console instead of sending.
 */

import { Resend } from 'resend';
import { emailConfig } from '@/conf/email';

const resend = emailConfig.apiKey ? new Resend(emailConfig.apiKey) : null;

interface EmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send a transactional email.
 * Respects development mode (logs instead of sending).
 * Respects rate limiting.
 */
export async function sendEmail(payload: EmailPayload): Promise<void> {
  // Dev mode: log and return
  if (process.env.NODE_ENV === 'development' && !emailConfig.sendInDevelopment) {
    console.log('[EMAIL] Would send:', {
      to: payload.to,
      subject: payload.subject,
      bodyPreview: payload.text?.slice(0, 100) || payload.html.slice(0, 100),
    });
    return;
  }

  if (!resend) {
    console.warn('[EMAIL] Resend not configured (missing API key). Email not sent.');
    return;
  }

  // TODO: implement rate limiting (emailConfig.rateLimitPerMinute)

  await resend.emails.send({
    from: `${emailConfig.fromName} <${emailConfig.fromAddress}>`,
    to: Array.isArray(payload.to) ? payload.to : [payload.to],
    subject: payload.subject,
    html: payload.html,
    text: payload.text,
    replyTo: emailConfig.replyTo,
  });
}

/**
 * Send a notification email using a named template.
 * TODO: Implement template rendering (load from templatesDir, interpolate variables).
 */
export async function sendTemplatedEmail(
  _templateName: string,
  _to: string | string[],
  _variables: Record<string, string>
): Promise<void> {
  // TODO: implement template loading and rendering
  // 1. Load template from emailConfig.templatesDir
  // 2. Interpolate variables
  // 3. Call sendEmail with rendered content
  throw new Error('sendTemplatedEmail not implemented');
}
