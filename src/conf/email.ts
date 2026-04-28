/**
 * Email / notification delivery configuration.
 * Uses Resend as the provider.
 */

export const emailConfig = {
  /** Resend API key (from env) */
  apiKey: process.env.RESEND_API_KEY || '',

  /** Sender address for system emails */
  fromAddress: process.env.EMAIL_FROM || 'compliance@institution.edu',
  fromName: 'Research Compliance Office',

  /** Reply-to for support inquiries */
  replyTo: process.env.EMAIL_REPLY_TO || 'compliance-support@institution.edu',

  /** Rate limiting: max emails per minute */
  rateLimitPerMinute: 30,

  /** Whether to actually send in development (false = log only) */
  sendInDevelopment: false,

  /** Email templates directory */
  templatesDir: 'src/lib/email/templates',
} as const;
