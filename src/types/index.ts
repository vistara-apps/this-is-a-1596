export interface User {
  userId: string;
  username: string;
  email: string;
  joinedCommunities: string[];
  subscriptionTier: 'free' | 'pro' | 'premium';
  avatar?: string;
}

export interface Community {
  communityId: string;
  name: string;
  description: string;
  topic: string;
  memberCount: number;
  createdAt: string;
  featured?: boolean;
  category?: string;
}

export interface Post {
  postId: string;
  communityId: string;
  userId: string;
  content: string;
  createdAt: string;
  likes: number;
  username: string;
  pinned?: boolean;
  hasImage?: boolean;
}

export interface Comment {
  commentId: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
  username: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}