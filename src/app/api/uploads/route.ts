/**
 * File upload API route.
 * Handles multipart form data uploads.
 * Delegates to the upload service after auth check.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

/**
 * POST /api/uploads
 * Accepts multipart file upload, stores file, returns document metadata.
 */
export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // TODO: implement
  // 1. Parse multipart form data
  // 2. Extract file and metadata (submissionId, label)
  // 3. Call uploadDocument action
  // 4. Return document info or error

  return NextResponse.json({ error: 'Not implemented' }, { status: 501 });
}
