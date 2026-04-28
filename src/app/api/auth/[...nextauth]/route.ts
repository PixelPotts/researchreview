/**
 * NextAuth API route handler.
 * Exports GET and POST handlers for authentication endpoints.
 */

import { handlers } from '@/lib/auth';

export const { GET, POST } = handlers;
