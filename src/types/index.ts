// User types
export interface User {
  userId: string;
  username: string;
  email: string;
  joinedCommunities: string[];
  subscriptionTier: 'free' | 'pro' | 'premium';
  avatar?: string;
}

// Community types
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

// Post types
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

// Comment types
export interface Comment {
  commentId: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
  username: string;
}

// AI types
export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// Subscription types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  tier: 'free' | 'pro' | 'premium';
}

// Resource types
export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'template' | 'tool';
  isPremium: boolean;
  downloadUrl?: string;
  externalUrl?: string;
  communityId?: string;
  createdBy: string;
  createdAt: string;
}

// Project types
export interface Project {
  id: string;
  name: string;
  description: string;
  communityId: string;
  createdBy: string;
  createdAt: string;
  status: 'planning' | 'in_progress' | 'completed';
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: 'owner' | 'contributor' | 'viewer';
  username: string;
  avatar?: string;
  joinedAt: string;
}

export interface ProjectTask {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'completed';
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  dueDate?: string;
}

export interface ProjectResource {
  id: string;
  projectId: string;
  title: string;
  description: string;
  type: 'link' | 'file' | 'note';
  url?: string;
  content?: string;
  createdBy: string;
  createdAt: string;
}

