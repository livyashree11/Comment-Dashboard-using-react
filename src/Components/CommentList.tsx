import React from "react";
import type { Comment } from "../types";

interface CommentListProps {
  comments: Comment[];
}

const CommentList: React.FC<CommentListProps> = ({ comments }) => {
  return (
    <ul className="space-y-3 max-h-[480px] overflow-auto pr-1">
      {comments.map((comment) => (
        <li
          key={comment.id}
          className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm"
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <h3 className="font-semibold">{comment.name}</h3>
            <span className="text-[11px] text-slate-500 break-all">
              {comment.email}
            </span>
          </div>
          <p className="text-xs text-slate-700 whitespace-pre-line">
            {comment.body}
          </p>
          {comment.isLocal && (
            <span className="mt-2 inline-block rounded-full bg-green-100 px-2 py-[2px] text-[10px] font-medium text-green-700">
              Added locally
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default CommentList;
