/**
 * Authentication & authorization configuration.
 * Controls session behavior, password policy, and OAuth providers.
 */

export const authConfig = {
  /** NextAuth secret (from env) */
  secret: process.env.NEXTAUTH_SECRET || 'dev-secret-change-in-production',

  /** Session strategy: 'jwt' for stateless, 'database' for server-side sessions */
  sessionStrategy: 'jwt' as const,

  /** JWT token expiration */
  tokenExpirationSeconds: 60 * 60 * 24 * 7, // 7 days

  /** Password requirements */
  password: {
    minLength: 12,
    requireUppercase: true,
    requireLowercase: true,
    requireNumber: true,
    requireSpecialChar: true,
  },

  /** Account lockout after N failed attempts */
  lockout: {
    maxAttempts: 5,
    durationMinutes: 15,
  },

  /** OAuth providers (enable by setting env vars) */
  providers: {
    credentials: true,
    google: !!process.env.GOOGLE_CLIENT_ID,
    institutionalSaml: !!process.env.SAML_METADATA_URL,
  },

  /** Routes that don't require authentication */
  publicRoutes: ['/login', '/register', '/forgot-password', '/api/auth'],

  /** Route users land on after login (role-dependent override in roles config) */
  defaultRedirect: '/dashboard',

  /** Dev bypass: skip real auth and inject a mock admin session */
  devBypass: !!process.env.DEV_BYPASS_AUTH,
} as const;
