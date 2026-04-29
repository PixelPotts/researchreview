/**
 * Database seed script.
 * Creates sample data for development and testing.
 *
 * Run: npx prisma db seed
 *
 * Creates:
 * - 5 users (one per role + one multi-role)
 * - 8-10 submissions across various statuses
 * - Review assignments linking reviewers to submissions
 * - 3-4 completed reviews with different decisions
 * - Status transition history for non-draft submissions
 * - Comments (public and internal) on submissions
 * - 2-3 submission templates
 * - Notifications for seeded users
 * - Audit log entries matching seeded actions
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // TODO: implement seed data
  // 1. Create users with roles:
  //    - Alice Researcher (researcher)
  //    - Bob Reviewer (reviewer)
  //    - Carol Chair (chair)
  //    - Dave Admin (admin)
  //    - Eve MultiRole (researcher + reviewer)
  //
  // 2. Create submission templates:
  //    - Human Subjects New Protocol
  //    - Animal Research New Protocol
  //    - Biosafety Amendment
  //
  // 3. Create submissions across statuses:
  //    - 2 drafts (by Alice)
  //    - 1 submitted (by Alice)
  //    - 1 assigned (by Alice, reviewers assigned)
  //    - 1 under_review (by Eve)
  //    - 1 revisions_requested (by Alice)
  //    - 1 approved (by Eve)
  //    - 1 rejected (by Alice)
  //    - 1 resubmitted (by Alice)
  //
  // 4. Create review assignments for assigned/under_review/approved/rejected submissions
  //
  // 5. Create completed reviews for approved/rejected submissions
  //
  // 6. Create status transition history for non-draft submissions
  //
  // 7. Create comments (public + internal) on active submissions
  //
  // 8. Create notifications for users
  //
  // 9. Create audit log entries for all seeded actions

  throw new Error('Seed script not implemented');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
