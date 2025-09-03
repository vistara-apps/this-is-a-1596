import { Community, Post, Comment } from '../types';

export const mockCommunities: Community[] = [
  {
    communityId: 'ai-fintech',
    name: 'FinTech AI Innovators',
    description: 'Building the future of financial technology with AI',
    topic: 'AI + Finance',
    memberCount: 1240,
    createdAt: '2024-01-15T10:00:00Z',
    featured: true,
    category: 'Finance'
  },
  {
    communityId: 'edtech-builders',
    name: 'EdTech AI Builders',
    description: 'Revolutionizing education through artificial intelligence',
    topic: 'AI + Education',
    memberCount: 890,
    createdAt: '2024-01-20T14:30:00Z',
    featured: true,
    category: 'Education'
  },
  {
    communityId: 'healthtech-ai',
    name: 'HealthTech AI Pioneers',
    description: 'Transforming healthcare with intelligent solutions',
    topic: 'AI + Healthcare',
    memberCount: 567,
    createdAt: '2024-02-01T09:15:00Z',
    category: 'Healthcare'
  },
  {
    communityId: 'retail-ai',
    name: 'Retail AI Innovators',
    description: 'Personalizing shopping experiences with AI',
    topic: 'AI + Retail',
    memberCount: 423,
    createdAt: '2024-02-10T16:45:00Z',
    category: 'Retail'
  },
  {
    communityId: 'ai-tools',
    name: 'AI Tools & Automation',
    description: 'Building productivity tools powered by AI',
    topic: 'AI Tools',
    memberCount: 756,
    createdAt: '2024-01-25T11:20:00Z',
    category: 'Productivity'
  }
];

export const mockPosts: Post[] = [
  {
    postId: 'post-1',
    communityId: 'ai-fintech',
    userId: 'user-1',
    content: 'Just launched our AI-powered risk assessment tool! Looking for beta testers. Who\'s interested in trying it out?',
    createdAt: '2024-12-20T10:30:00Z',
    likes: 24,
    username: 'sarah_fintech',
    pinned: true
  },
  {
    postId: 'post-2',
    communityId: 'edtech-builders',
    userId: 'user-2',
    content: 'Has anyone experimented with GPT-4 for personalized learning paths? I\'m building an adaptive curriculum system.',
    createdAt: '2024-12-20T09:15:00Z',
    likes: 18,
    username: 'alex_educator'
  },
  {
    postId: 'post-3',
    communityId: 'ai-fintech',
    userId: 'user-3',
    content: 'Market analysis: AI in fintech is expected to grow 300% in the next 2 years. What opportunities are you seeing?',
    createdAt: '2024-12-19T16:20:00Z',
    likes: 35,
    username: 'mike_analyst',
    hasImage: true
  }
];

export const mockComments: Comment[] = [
  {
    commentId: 'comment-1',
    postId: 'post-1',
    userId: 'user-4',
    content: 'This sounds amazing! I\'d love to test it with my portfolio management startup.',
    createdAt: '2024-12-20T11:00:00Z',
    username: 'jenny_dev'
  },
  {
    commentId: 'comment-2',
    postId: 'post-1',
    userId: 'user-5',
    content: 'Count me in! We\'re working on a similar problem in credit scoring.',
    createdAt: '2024-12-20T11:15:00Z',
    username: 'david_fintech'
  }
];