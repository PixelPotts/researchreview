/**
 * File upload configuration.
 * Controls where files are stored, size limits, and allowed types.
 */

export const uploadConfig = {
  /** Storage backend: 'local' for dev, 's3' for production */
  backend: (process.env.UPLOAD_BACKEND || 'local') as 'local' | 's3',

  /** Local storage path (dev only) */
  localPath: './uploads',

  /** S3/compatible object storage settings */
  s3: {
    bucket: process.env.S3_BUCKET || 'researchreview-uploads',
    region: process.env.S3_REGION || 'us-east-1',
    endpoint: process.env.S3_ENDPOINT, // for MinIO/compatible
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
  },

  /** Maximum file size in bytes (50MB) */
  maxFileSizeBytes: 50 * 1024 * 1024,

  /** Allowed MIME types for document uploads */
  allowedMimeTypes: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/png',
    'image/jpeg',
    'text/plain',
  ],

  /** Presigned URL expiration for downloads (seconds) */
  presignedUrlExpirationSeconds: 3600,

  /** Virus scanning enabled */
  virusScanEnabled: process.env.NODE_ENV === 'production',
} as const;
