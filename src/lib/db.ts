/**
 * Prisma client singleton.
 * Prevents multiple client instances in development due to hot-reload.
 */

import { PrismaClient } from '@prisma/client';
import { dbConfig } from '@/conf/database';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: dbConfig.logging ? ['query', 'warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
