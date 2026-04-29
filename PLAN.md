# ResearchReview — Implementation Plan

> Last updated: 2026-04-28

---

## What's Already Done (Don't Touch)

| Layer | Status | Files |
|-------|--------|-------|
| Config (8 files) | Complete | `src/conf/{app,auth,database,email,notifications,roles,uploads,workflow}.ts` |
| Prisma schema (14 models) | Complete | `prisma/schema.prisma` |
| TypeScript types | Complete | `src/types/index.ts` |
| Zod validation schemas | Complete | `src/types/validation.ts` |
| Permission checking | Complete | `src/lib/permissions.ts` — `requirePermission`, `canAccessSubmission`, role checks |
| Workflow engine | Complete | `src/lib/workflow.ts` — `executeTransition` (DB transaction + audit), `getAvailableActions`, `validateTransition` |
| Search query builder | Complete | `src/lib/search.ts` — `searchSubmissions` (Prisma filtering, sorting, pagination) |
| Audit write path | Complete | `src/lib/audit.ts` — `auditLog()` writes to DB, fire-and-forget |
| Email send | Complete | `src/lib/email.ts` — `sendEmail()` works via Resend, dev-mode console logging |
| Notification create | Partial | `src/lib/notifications.ts` — `createInAppNotifications` works, `resolveRecipients` returns `[]` |
| NavLinks component | Complete | `src/components/layout/nav-links.tsx` — role-filtered sidebar links, active highlighting |
| StatusBadge component | Complete | `src/components/ui/status-badge.tsx` — color-coded status pills |
| StatsCards component | Complete | `src/components/dashboard/stats-cards.tsx` — takes `DashboardStats`, renders 4 metric cards |
| Dev auth bypass | Complete | `DEV_BYPASS_AUTH=true` injects mock admin session with all roles |

---

## Phase 1 — Database & Foundation

### 1.1 Run Prisma Migrations
Create and apply the initial migration from the existing schema.
```
npx prisma migrate dev --name init
```
This creates all 14 tables. No code changes needed — schema already exists.

### 1.2 Seed Script
Create `prisma/seed.ts` with:
- **5 users**: one per role (researcher, reviewer, chair, admin) + one with multiple roles
- **8-10 submissions** across various statuses (draft, submitted, under_review, approved, rejected, revisions_requested) so every page has data to show
- **Review assignments** linking reviewers to submitted/under_review submissions
- **3-4 completed reviews** with different decisions
- **Status transition history** for non-draft submissions
- **A few comments** (both public and internal) on submissions
- **2-3 submission templates** (human_subjects new_protocol, animal_research new_protocol, biosafety amendment)
- **Notifications** for seeded users
- **Audit log entries** matching the seeded actions

Register in `package.json`:
```json
"prisma": { "seed": "npx tsx prisma/seed.ts" }
```

### 1.3 Wire Protected Layout
Replace the nav stub in `src/app/(protected)/layout.tsx`:
- Import and render `<NavLinks userRoles={session.user.roles} />`
- Show `session.user.name` and role badges at sidebar bottom (already partially done)
- Remove the "Navigation stub" text

---

## Phase 2 — Submissions CRUD (Core Path)

### 2.1 Server Actions — `src/actions/submissions.ts`

**`createSubmission`** — implement the TODO:
1. `db.submission.create({ data: { ...parsed.data, authorId: session.user.id, status: 'draft' } })`
2. Validate PI exists if `piId` provided
3. `auditLog({ actorId, action: 'submission.create', resource: 'submission', resourceId: id })`
4. Return `{ id }`

**`updateSubmission`** — implement:
1. Fetch submission, verify `authorId === session.user.id`
2. Verify status is `draft` or `revisions_requested`
3. `db.submission.update(...)` with parsed fields
4. Audit log

**`deleteSubmission`** — implement:
1. Verify author + draft status
2. `db.submission.delete({ where: { id } })` (cascade handles documents, comments, etc.)
3. Audit log

**`getSubmissionDetail`** — implement:
1. Fetch with includes: `author, pi, documents, reviews(include reviewer), comments(include author, replies), statusHistory`
2. `canAccessSubmission(session.user, submission, assignedReviewerIds)`
3. `getAvailableActions(submission.status, session.user.roles)` for action buttons
4. Filter internal comments if user is researcher
5. Map to `SubmissionDetail`

### 2.2 Submission Form — `src/components/submissions/submission-form.tsx`

Build out the form sections using `form.register()`:
- **Basic Info**: title (text input), protocolType (select from `appConfig.protocolTypes`), category (select from `appConfig.submissionCategories`)
- **Details**: abstract (textarea), methodology (textarea), riskAssessment (textarea), fundingSource (text input)
- **Personnel**: piId (user search/select — can be a simple text input with cuid initially)
- **Timeline**: startDate (date input), endDate (date input)
- **Submit bar**: "Save Draft" button, "Save & Submit" button (triggers submit workflow transition after create)
- Show `form.formState.errors` inline per field
- Convert to FormData on submit: `const fd = new FormData(); Object.entries(data).forEach(([k,v]) => fd.append(k, v))`

### 2.3 New Submission Page — `src/app/(protected)/submissions/new/page.tsx`

- Import `SubmissionForm` and `createSubmission` action
- Pass `onSubmit={createSubmission}`
- On success, `redirect('/submissions/${id}')`

### 2.4 Submissions List Page — `src/app/(protected)/submissions/page.tsx`

- Parse `searchParams` through `submissionFilterSchema`
- Scope by role: if researcher, add `authorId: session.user.id` to filters
- Call `searchSubmissions(filters)`
- Render a `<table>` with columns: Title (link to detail), Protocol Type, Status (`<StatusBadge>`), Submitted date, Author
- "New Submission" button visible only for researchers
- Wire up `<Pagination>` at bottom

### 2.5 Pagination Component — `src/components/ui/pagination.tsx`

Implement the TODO:
- Previous/Next `<a>` links updating `?page=` param
- Numbered page buttons with ellipsis for large ranges
- Disabled states on first/last page

### 2.6 Submission Detail Page — `src/app/(protected)/submissions/[id]/page.tsx`

- Call `getSubmissionDetail(params.id)`
- **Header**: title, `<StatusBadge>`, author name, dates
- **Metadata section**: protocol type, category, funding source, PI, start/end dates
- **Content sections**: abstract, methodology, risk assessment (each in its own card)
- **Documents list**: filename, size, upload date, download link (stubbed until Phase 5)
- **Workflow action buttons**: render from `availableActions` — each button is a form calling `transitionSubmission`. Destructive actions get red styling + confirmation. Actions requiring a comment show a note textarea.
- **Status timeline**: render `statusHistory` as a vertical timeline
- **Comments section** (Phase 4)

---

## Phase 3 — Review Flow

### 3.1 Server Actions — `src/actions/reviews.ts`

**`assignReviewers`**:
1. Verify submission status is `submitted` or `resubmitted`
2. Verify each reviewerId is an active user with `reviewer` role
3. `db.reviewAssignment.createMany(...)` with dedup check
4. Execute transition to `assigned` via `executeTransition`
5. `notify({ event: 'reviewer_assigned', submissionId, recipientIds: reviewerIds })`
6. Audit log

**`submitReview`**:
1. Verify assignment exists, belongs to this reviewer, not completed
2. `db.review.create(...)` + mark assignment `completedAt: new Date()`
3. Check all assignments for this submission:
   - All completed + all approved → transition to `approved`
   - Any rejected → leave for chair decision (or auto-reject if configured)
   - Any `revisions_needed` → transition to `revisions_requested`
   - Otherwise wait for remaining reviews
4. Notify submitter + admin
5. Audit log

**`declineReview`**:
1. Verify assignment, mark `declinedAt: new Date()`
2. Notify admin to reassign
3. Audit log

**`getMyAssignments`**:
1. Query `ReviewAssignment` where `reviewerId = session.user.id`
2. Include submission title, status
3. Sort: incomplete first (by dueDate), then completed
4. Map to `ReviewAssignmentInfo[]`

### 3.2 Reviews List Page — `src/app/(protected)/reviews/page.tsx`

- Call `getMyAssignments()`
- Split into two sections: "Pending Reviews" and "Completed Reviews"
- Each row: submission title (link), assigned date, due date, status badge
- Pending rows get a "Start Review" link to `/reviews/[assignmentId]`

### 3.3 Review Detail Page — `src/app/(protected)/reviews/[id]/page.tsx`

- Load assignment + submission detail
- Show read-only submission content (same layout as detail page, minus action buttons)
- Render `<ReviewForm>` at the bottom
- "Decline" button separate from the form

### 3.4 Review Form — `src/components/reviews/review-form.tsx`

Build form fields:
- **Decision**: radio group (Approve, Reject, Revisions Needed, Defer)
- **Summary**: textarea (min 20 chars per schema)
- **Risk Level**: select (low/medium/high) — shown for all decisions
- **Conditions**: textarea — shown only when decision is "approve"
- **Private Notes**: textarea — labeled "visible to reviewers/admin only"
- Submit button, decline button

### 3.5 Reviewer Assignment UI

On submission detail page (visible to admin/chair when status is `submitted` or `resubmitted`):
- "Assign Reviewers" section
- Dropdown/checklist of users with `reviewer` role
- Due date picker
- Submit calls `assignReviewers` action
- Requires a simple query: list users with reviewer role (add to admin actions or a shared query)

---

## Phase 4 — Dashboard & Comments

### 4.1 Dashboard Stats — `src/lib/search.ts`

Implement `getDashboardStats(userId, roles)`:
- **Researcher**: count own submissions by status, pending revision requests
- **Reviewer**: count pending assignments, completed this month
- **Admin/Chair**: total submissions, pending reviews, approved this month, avg review days (submittedAt to approvedAt)
- Return as `DashboardStats`

### 4.2 Dashboard Page — `src/app/(protected)/dashboard/page.tsx`

- Call `getDashboardStats(session.user.id, session.user.roles)`
- Render `<StatsCards stats={stats} />`
- **Action Items section**: query submissions/assignments needing attention
  - Researcher: drafts not submitted, revisions requested
  - Reviewer: pending assignments past due or approaching due
  - Admin: submissions stuck in `submitted` (no reviewers assigned)
- **Recent Activity**: last 10 status transitions or audit entries involving this user

### 4.3 Comments — `src/actions/comments.ts`

**`addComment`**:
1. Verify `canAccessSubmission`
2. If `isInternal`, verify user has reviewer/admin/chair role
3. Validate `parentId` is on same submission if provided
4. `db.comment.create(...)`
5. Audit log

**`getSubmissionComments`**:
1. Verify access
2. Fetch all comments for submission, include `author.name`
3. Filter `isInternal` for researchers
4. Build tree: group by `parentId`, nest replies
5. Return `CommentInfo[]`

### 4.4 Comment UI Component

Create `src/components/submissions/comment-thread.tsx`:
- Threaded display: top-level comments with indented replies
- "Add Comment" form at top (textarea + submit)
- "Reply" button on each comment expands inline reply form
- "Internal" toggle for reviewer/admin/chair users
- Internal comments visually distinct (different background/border)
- Show author name, timestamp, body

Wire into submission detail page.

---

## Phase 5 — File Uploads

### 5.1 Local Storage Backend — `src/lib/uploads.ts`

Implement `uploadToLocal`:
1. `fs.mkdir(path.join(uploadConfig.localPath, submissionId), { recursive: true })`
2. `fs.writeFile(fullPath, Buffer.from(await file.arrayBuffer()))`

Implement `getDownloadUrl` for local: return `/api/uploads/download?key=${storageKey}`

Implement `deleteFile` for local: `fs.unlink(fullPath)`

### 5.2 Download API Route

Create `src/app/api/uploads/download/route.ts`:
- Read `key` from query params
- Verify session + `canAccessSubmission` for the document's submission
- Stream file from local storage with correct Content-Type and Content-Disposition headers

### 5.3 Document Actions — `src/actions/documents.ts`

**`uploadDocument`**:
1. Verify author + editable status
2. Call `uploadFile(file, submissionId, label)`
3. Determine version (count existing docs with same label + 1)
4. `db.document.create(...)` with storageKey, filename, mimeType, sizeBytes, version, label
5. Audit log
6. Return `DocumentInfo`

**`getSubmissionDocuments`**:
1. Verify access
2. `db.document.findMany({ where: { submissionId }, orderBy: [{ label: 'asc' }, { version: 'desc' }] })`
3. Map to `DocumentInfo[]`

**`getDocumentDownloadUrl`**:
1. Fetch document + submission
2. Verify access
3. `getDownloadUrl(doc.storageKey)`
4. Audit log (compliance: track who accessed what file)

**`removeDocument`**:
1. Verify author + editable
2. `deleteFile(doc.storageKey)`
3. `db.document.delete(...)`
4. Audit log

### 5.4 Upload UI Component

Create `src/components/submissions/document-upload.tsx`:
- Drag-and-drop zone + file input fallback
- Label selector (protocol, consent_form, budget, data_plan, other)
- Upload progress indicator
- Calls `uploadDocument` server action via FormData
- Wire into submission form and submission detail page (in editable states)

---

## Phase 6 — Admin Pages

### 6.1 Admin Actions — `src/actions/admin.ts`

**`listUsers`**:
1. `db.user.findMany({ include: { roles: true }, skip, take, orderBy: { createdAt: 'desc' } })`
2. Map roles to string array
3. Return paginated

**`updateUserRoles`**:
1. Safety: prevent removing own admin role
2. `db.$transaction`: delete existing `UserRole` rows, create new ones
3. Audit log

**`deactivateUser`**:
1. Safety: prevent deactivating self
2. `db.user.update({ where: { id }, data: { isActive: false } })`
3. Audit log

**`listTemplates`**:
1. `db.submissionTemplate.findMany({ include: { _count: { select: { submissions: true } } } })`
2. Map count

**`createTemplate`**:
1. `db.submissionTemplate.create({ data: parsed.data })`
2. Audit log

**`getComplianceReport`**:
1. Count submissions by status: `db.submission.groupBy({ by: ['status'], _count: true })`
2. Count by protocol type: same pattern
3. Avg review days: `db.$queryRaw` for avg(approvedAt - submittedAt) where both non-null
4. Monthly trend: group by month of createdAt
5. Return structured data

**`getAuditLog`**:
1. Delegate to `queryAuditLogs` (implement in `src/lib/audit.ts`)
2. `db.auditLog.findMany` with where clause, include `actor.name`, paginate

### 6.2 Users Page — `src/app/(protected)/admin/users/page.tsx`
- Table: name, email, department, roles (as badges), active status, created date
- Click row → inline role editor (checkboxes for 4 roles + save)
- Deactivate button with confirmation

### 6.3 Templates Page — `src/app/(protected)/admin/templates/page.tsx`
- Table: name, protocol type, category, active/inactive, submission count
- "Create Template" button → modal or inline form
- Toggle active/inactive

### 6.4 Reports Page — `src/app/(protected)/admin/reports/page.tsx`
- Call `getComplianceReport()`
- Stats cards at top: total, approved, rejected, avg review days
- Bar chart: submissions by protocol type (can use simple CSS bars, no chart library needed)
- Status breakdown: horizontal stacked bar or table
- Monthly trend: simple line/bar (CSS-only or add lightweight chart)

### 6.5 Audit Log Page
Add route `src/app/(protected)/admin/audit/page.tsx`:
- Call `getAuditLog({ page, resource, action, fromDate, toDate })`
- Table: timestamp, actor name, action, resource, resource ID, metadata preview
- Filters: date range, resource type dropdown, action text search
- Add nav link in `nav-links.tsx` for admin role

---

## Phase 7 — Notifications

### 7.1 Resolve Recipients — `src/lib/notifications.ts`

Implement `resolveRecipients(event, submissionId)`:
1. Fetch submission with author, PI, and assigned reviewers
2. Map event config recipient descriptors:
   - `"submitter"` → authorId
   - `"pi"` → piId
   - `"assigned_reviewers"` → reviewer IDs from assignments
   - `"admin"` → all users with admin role
   - `"chair"` → all users with chair role
3. Deduplicate

Implement `getUserNotifications`:
1. `db.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, skip, take })`
2. Filter by unreadOnly if requested

### 7.2 Notification Bell Component

Create `src/components/layout/notification-bell.tsx`:
- Client component
- Fetch unread count on mount (server action or API route)
- Badge with count on bell icon
- Click opens dropdown with recent notifications
- Each notification: title, body preview, timestamp, link
- "Mark as read" on click
- "View all" links to dedicated notifications page

### 7.3 Wire Notifications Into Workflow

In `src/lib/workflow.ts`, uncomment the `notifyTransition` call in `executeTransition` and implement:
- Map status transitions to notification events
- Call `notify()` with correct event and submissionId

### 7.4 Notifications Page (Optional)

`src/app/(protected)/notifications/page.tsx`:
- Full list of all notifications with pagination
- Mark all as read button
- Filter: unread only toggle

---

## Phase 8 — Polish

### 8.1 Loading & Error States
- Add `loading.tsx` to `src/app/(protected)/` and key subdirectories — skeleton loaders matching page layout
- Add `error.tsx` boundaries with user-friendly error messages and retry button

### 8.2 Breadcrumbs
Create `src/components/layout/breadcrumbs.tsx`:
- Parse pathname into segments
- Render as clickable links: Home > Submissions > SUB-123
- Wire into protected layout header

### 8.3 Confirmation Dialogs
Create `src/components/ui/confirm-dialog.tsx`:
- Used for destructive actions (withdraw, reject, delete, deactivate)
- Modal with message, cancel, and confirm buttons
- Wire into workflow action buttons and admin actions

### 8.4 Toast/Flash Messages
Create `src/components/ui/toast.tsx`:
- Success/error feedback after actions
- Auto-dismiss after 5 seconds
- Used after form submissions, transitions, etc.

### 8.5 Empty States
For every list page, add a meaningful empty state:
- Submissions: "No submissions yet. Create your first submission."
- Reviews: "No review assignments. Check back later."
- Admin tables: appropriate messages

### 8.6 Responsive Sidebar
- Collapsible on mobile (hamburger menu)
- `framer-motion` is already installed — use for sidebar animation

---

## Build Order Summary

Each phase produces a demoable increment:

| Phase | What You Get | Estimated Scope |
|-------|-------------|-----------------|
| 1 | DB running, seed data, working sidebar nav | Small |
| 2 | Create/edit/view/list submissions, workflow buttons, pagination | Large — core of the app |
| 3 | Assign reviewers, submit reviews, review list/detail | Medium |
| 4 | Dashboard with real stats, threaded comments on submissions | Medium |
| 5 | Upload/download documents on submissions | Medium |
| 6 | Admin user management, templates, reports, audit log | Medium |
| 7 | In-app notifications, bell icon, recipient resolution | Small-Medium |
| 8 | Loading states, breadcrumbs, confirmations, toasts, responsive | Small — all polish |

---

## Key Patterns To Follow

Every server action follows the same structure (see `transitionSubmission` for the one working example):
```
1. const session = await requireSession();
2. requirePermission(session.user, Permission.XXX);
3. const parsed = schema.safeParse(...);
4. if (!parsed.success) return { success: false, error, fieldErrors };
5. // DB operation
6. await auditLog({ ... });
7. return { success: true, data: ... };
```

Every page follows:
```
1. const session = await requireSession();
2. // Fetch data via server action or direct query
3. // Render with components from src/components/
```

Don't over-abstract. Each component owns its layout. Shared UI pieces live in `src/components/ui/`. Feature-specific components live in `src/components/{feature}/`.

---

## What We're Explicitly NOT Doing (Yet)

- **Real auth** (bcrypt, OAuth, SAML) — dev bypass covers it
- **Email templates** — console logging is fine for dev
- **S3 uploads** — local filesystem is fine for dev
- **Tests** — write alongside Phase 2+ implementations, not before
- **Chart library** — CSS-only visualizations for reports
- **Rate limiting** — not needed in dev
- **Session timeout** — not needed in dev
