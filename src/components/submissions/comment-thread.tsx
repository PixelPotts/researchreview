'use client';

/**
 * CommentThread - threaded discussion on submissions.
 * Supports public and internal (reviewer/admin only) comments with replies.
 */

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import type { CommentInfo, RoleType } from '@/types';

interface CommentThreadProps {
  submissionId: string;
  comments: CommentInfo[];
  userRoles: RoleType[];
  onAddComment: (data: FormData) => Promise<void>;
}

interface CommentNodeProps {
  comment: CommentInfo;
  depth: number;
  submissionId: string;
  canPostInternal: boolean;
  onAddComment: (data: FormData) => Promise<void>;
}

function CommentNode({ comment, depth, submissionId, canPostInternal, onAddComment }: CommentNodeProps) {
  const [replying, setReplying] = useState(false);
  const [replyBody, setReplyBody] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleReply() {
    if (!replyBody.trim()) return;
    setSubmitting(true);
    const fd = new FormData();
    fd.append('submissionId', submissionId);
    fd.append('body', replyBody);
    fd.append('parentId', comment.id);
    fd.append('isInternal', String(isInternal));
    await onAddComment(fd);
    setReplyBody('');
    setReplying(false);
    setSubmitting(false);
  }

  return (
    <div className={depth > 0 ? 'ml-6 border-l-2 border-gray-200 pl-4' : ''}>
      <div
        className={`rounded-lg p-3 ${
          comment.isInternal
            ? 'border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20'
            : 'border'
        }`}
      >
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {comment.authorName}
          </span>
          <span>&middot;</span>
          <time>{formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}</time>
          {comment.isInternal && (
            <span className="rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
              INTERNAL
            </span>
          )}
        </div>
        <p className="mt-1 text-sm whitespace-pre-wrap">{comment.body}</p>
        <button
          type="button"
          onClick={() => setReplying(!replying)}
          className="mt-2 text-xs text-blue-600 hover:underline"
        >
          {replying ? 'Cancel' : 'Reply'}
        </button>
      </div>

      {/* Inline reply form */}
      {replying && (
        <div className="mt-2 ml-2 space-y-2">
          <textarea
            value={replyBody}
            onChange={(e) => setReplyBody(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={2}
            placeholder="Write a reply..."
          />
          <div className="flex items-center gap-3">
            {canPostInternal && (
              <label className="flex items-center gap-1 text-xs">
                <input
                  type="checkbox"
                  checked={isInternal}
                  onChange={(e) => setIsInternal(e.target.checked)}
                />
                Internal only
              </label>
            )}
            <button
              type="button"
              onClick={handleReply}
              disabled={submitting || !replyBody.trim()}
              className="rounded-md bg-blue-600 px-3 py-1 text-xs text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? 'Posting...' : 'Post Reply'}
            </button>
          </div>
        </div>
      )}

      {/* Nested replies */}
      {comment.replies.length > 0 && (
        <div className="mt-2 space-y-2">
          {comment.replies.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              submissionId={submissionId}
              canPostInternal={canPostInternal}
              onAddComment={onAddComment}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function CommentThread({ submissionId, comments, userRoles, onAddComment }: CommentThreadProps) {
  const [body, setBody] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const canPostInternal = userRoles.some((r) =>
    ['reviewer', 'admin', 'chair'].includes(r)
  );

  async function handleAdd() {
    if (!body.trim()) return;
    setSubmitting(true);
    const fd = new FormData();
    fd.append('submissionId', submissionId);
    fd.append('body', body);
    fd.append('isInternal', String(isInternal));
    await onAddComment(fd);
    setBody('');
    setSubmitting(false);
  }

  const topLevel = comments.filter((c) => !c.parentId);

  return (
    <div className="space-y-4">
      {/* Add comment form */}
      <div className="space-y-2">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full rounded-md border px-3 py-2 text-sm"
          rows={3}
          placeholder="Add a comment..."
        />
        <div className="flex items-center justify-between">
          <div>
            {canPostInternal && (
              <label className="flex items-center gap-1.5 text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={isInternal}
                  onChange={(e) => setIsInternal(e.target.checked)}
                />
                Internal comment (reviewers & admin only)
              </label>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={submitting || !body.trim()}
            className="rounded-md bg-blue-600 px-4 py-1.5 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </div>
      </div>

      {/* Comments list */}
      {topLevel.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500">
          No comments yet. Start the discussion above.
        </p>
      ) : (
        <div className="space-y-3">
          {topLevel.map((comment) => (
            <CommentNode
              key={comment.id}
              comment={comment}
              depth={0}
              submissionId={submissionId}
              canPostInternal={canPostInternal}
              onAddComment={onAddComment}
            />
          ))}
        </div>
      )}
    </div>
  );
}
