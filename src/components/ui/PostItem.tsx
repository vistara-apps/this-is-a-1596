import React, { useState } from 'react';
import { clsx } from 'clsx';
import { Heart, MessageCircle, Pin, Image } from 'lucide-react';
import { Post, Comment } from '../../types';
import { UserAvatar } from './UserAvatar';
import { Button } from './Button';

interface PostItemProps {
  post: Post;
  variant?: 'default' | 'withImage' | 'pinned';
  comments?: Comment[];
  onLike?: (postId: string) => void;
  onComment?: (content: string, postId: string) => void;
}

export const PostItem: React.FC<PostItemProps> = ({
  post,
  variant = 'default',
  comments = [],
  onLike,
  onComment
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  
  const postComments = comments.filter(c => c.postId === post.postId);
  
  const handleComment = () => {
    if (commentText.trim() && onComment) {
      onComment(commentText, post.postId);
      setCommentText('');
    }
  };

  return (
    <div
      className={clsx(
        'bg-surface rounded-lg p-4 sm:p-6 shadow-card',
        {
          'border-l-4 border-accent': post.pinned || variant === 'pinned',
        }
      )}
    >
      {post.pinned && (
        <div className="flex items-center gap-2 mb-3">
          <Pin className="w-4 h-4 text-accent" />
          <span className="text-sm text-accent font-medium">Pinned Post</span>
        </div>
      )}
      
      <div className="flex items-start gap-3 mb-4">
        <UserAvatar username={post.username} size="medium" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-textPrimary">{post.username}</span>
            <span className="text-xs text-textSecondary">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-textPrimary leading-relaxed">{post.content}</p>
        </div>
      </div>
      
      {(post.hasImage || variant === 'withImage') && (
        <div className="mb-4">
          <div className="bg-bg rounded-md p-8 flex items-center justify-center">
            <Image className="w-8 h-8 text-textSecondary" />
          </div>
        </div>
      )}
      
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => onLike?.(post.postId)}
          className="flex items-center gap-2 text-textSecondary hover:text-accent transition-colors"
        >
          <Heart className="w-4 h-4" />
          <span className="text-sm">{post.likes}</span>
        </button>
        
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 text-textSecondary hover:text-accent transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm">{postComments.length}</span>
        </button>
      </div>
      
      {showComments && (
        <div className="border-t border-bg pt-4">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-bg text-textPrimary px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleComment()}
            />
            <Button size="sm" onClick={handleComment}>
              Comment
            </Button>
          </div>
          
          <div className="space-y-3">
            {postComments.map((comment) => (
              <div key={comment.commentId} className="flex items-start gap-3">
                <UserAvatar username={comment.username} size="small" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-textPrimary text-sm">{comment.username}</span>
                    <span className="text-xs text-textSecondary">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-textPrimary">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};