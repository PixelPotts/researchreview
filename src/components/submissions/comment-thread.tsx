'use client';

/**
 * CommentThread - threaded discussion on submissions.
 * Supports public and internal (reviewer/admin only) comments with replies.
 *
 * Features:
 * - Threaded display: top-level comments with indented replies
 * - "Add Comment" form at top
 * - "Reply" button on each comment for inline reply form
 * - "Internal" toggle for reviewer/admin/chair users
 * - Internal comments visually distinct (different background/border)
 * - Author name, timestamp, body display
 */

import type { CommentInfo, RoleType } from '@/types';

interface CommentThreadProps {
  submissionId: string;
  comments: CommentInfo[];
  userRoles: RoleType[];
  onAddComment: (data: FormData) => Promise<void>;
}

/**
 * Renders a threaded comment section for a submission.
 * TODO: Implement with:
 * - Top-level comment form (textarea + submit + internal toggle)
 * - Recursive comment rendering with indented replies
 * - Inline reply forms
 * - Internal comment styling (yellow/amber background)
 * - Timestamps with relative formatting
 */
export function CommentThread({ submissionId, comments, userRoles, onAddComment }: CommentThreadProps) {
  const canPostInternal = userRoles.some((r) =>
    ['reviewer', 'admin', 'chair'].includes(r)
  );

  // TODO: implement threaded comment UI
  // - Add comment form at top
  // - Map over top-level comments (parentId === null)
  // - Each comment renders its replies recursively
  // - Reply button expands inline form
  // - Internal toggle for eligible roles

  return (
    <div className="space-y-4">
      {/* Add comment form */}
      <form action={onAddComment} className="space-y-2">
        <input type="hidden" name="submissionId" value={submissionId} />
        <p className="text-sm text-gray-500">
          Comment thread stub - implement with threaded replies, internal toggle
        </p>
      </form>

      {/* Comments list */}
      {comments.length === 0 ? (
        <p className="text-sm text-gray-500">No comments yet</p>
      ) : (
        <p className="text-sm text-gray-500">
          {comments.length} comment(s) - implement threaded rendering
        </p>
      )}
    </div>
  );
}
