/**
 * NextAuth API route handler.
 * Exports GET and POST handlers for authentication endpoints.
 */

import { getHandlers } from '@/lib/auth';

const { GET, POST } = getHandlers();
export { GET, POST };
