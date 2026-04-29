/**
 * Download API route for locally-stored files.
 * Streams files from the local upload directory with auth + permission checks.
 *
 * GET /api/uploads/download?key=submissionId/fileUUID.ext
 *
 * Security:
 * - Requires authenticated session
 * - Verifies canAccessSubmission for the document's parent submission
 * - Logs download to audit trail for compliance
 */

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // TODO: implement
  // 1. Extract `key` from query params
  // 2. Get session via requireSession()
  // 3. Look up Document record by storageKey
  // 4. Verify canAccessSubmission for the document's submission
  // 5. Read file from uploadConfig.localPath + key
  // 6. Return Response with correct Content-Type and Content-Disposition headers
  // 7. Audit log the download

  return NextResponse.json(
    { error: 'File download not implemented' },
    { status: 501 }
  );
}
