import React from 'react';
import { Heart, MessageSquare, Pin } from 'lucide-react';
import { Post } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: Post;
  onLike?: () => void;
  onClick?: () => void;
  isLiked?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onClick,
  isLiked = false
}) => {
  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onLike) {
      onLike();
    }
  };

  return (
    <div
      className={`bg-surface rounded-lg p-4 shadow-card ${
        onClick ? 'hover:shadow-lg transition-all duration-200 cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-medium">
            {post.username.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-textPrimary">{post.username}</h3>
            {post.pinned && (
              <Pin className="w-3 h-3 text-primary" />
            )}
          </div>
          <p className="text-xs text-textSecondary">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-textPrimary whitespace-pre-wrap">{post.content}</p>
        
        {post.hasImage && (
          <div className="mt-3 bg-bg rounded-lg h-40 flex items-center justify-center">
            <p className="text-textSecondary">Image placeholder</p>
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-4">
        <button
          className={`flex items-center gap-1 text-sm ${
            isLiked ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'
          }`}
          onClick={handleLikeClick}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary' : ''}`} />
          <span>{post.likes}</span>
        </button>
        
        <button
          className="flex items-center gap-1 text-sm text-textSecondary hover:text-textPrimary"
          onClick={onClick}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comment</span>
        </button>
      </div>
    </div>
  );
};

