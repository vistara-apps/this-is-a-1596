import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Comment } from '../../types';

interface CommentCardProps {
  comment: Comment;
}

export const CommentCard: React.FC<CommentCardProps> = ({ comment }) => {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
        <span className="text-white text-xs font-medium">
          {comment.username.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <div className="flex-1">
        <div className="bg-bg rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-sm text-textPrimary">{comment.username}</h4>
            <span className="text-xs text-textSecondary">
              {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
            </span>
          </div>
          <p className="text-textPrimary text-sm">{comment.content}</p>
        </div>
      </div>
    </div>
  );
};

