/**
 * Database configuration.
 * Connection settings are pulled from environment variables.
 * Defaults are for local development only.
 */

export const dbConfig = {
  /** PostgreSQL connection URL (from env) */
  url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/researchreview',

  /** Connection pool settings */
  pool: {
    min: 2,
    max: 10,
  },

  /** Query logging in development */
  logging: process.env.NODE_ENV === 'development',

  /** Slow query threshold for warnings (ms) */
  slowQueryThresholdMs: 1000,
} as const;
