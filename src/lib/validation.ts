import { z } from 'zod';

/**
 * Auth validation schemas
 */
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const signupSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(30, 'Username cannot exceed 30 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

/**
 * Community validation schemas
 */
export const communitySchema = z.object({
  name: z.string().min(3, 'Community name must be at least 3 characters').max(50, 'Community name cannot exceed 50 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  topic: z.string().min(3, 'Topic must be at least 3 characters').max(50, 'Topic cannot exceed 50 characters'),
  category: z.string().optional(),
});

/**
 * Post validation schemas
 */
export const postSchema = z.object({
  content: z.string().min(1, 'Post content cannot be empty').max(2000, 'Post content cannot exceed 2000 characters'),
  communityId: z.string().min(1, 'Community ID is required'),
  hasImage: z.boolean().optional(),
});

/**
 * Comment validation schemas
 */
export const commentSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty').max(1000, 'Comment cannot exceed 1000 characters'),
  postId: z.string().min(1, 'Post ID is required'),
});

/**
 * Project validation schemas
 */
export const projectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters').max(50, 'Project name cannot exceed 50 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  communityId: z.string().min(1, 'Community ID is required'),
});

/**
 * Resource validation schemas
 */
export const resourceSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title cannot exceed 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500, 'Description cannot exceed 500 characters'),
  type: z.enum(['guide', 'template', 'tool'], {
    errorMap: () => ({ message: 'Please select a valid resource type' }),
  }),
  isPremium: z.boolean(),
  downloadUrl: z.string().url('Please enter a valid URL').optional().nullable(),
  externalUrl: z.string().url('Please enter a valid URL').optional().nullable(),
  communityId: z.string().optional().nullable(),
}).refine(
  (data) => data.downloadUrl || data.externalUrl,
  {
    message: 'Either a download URL or external URL is required',
    path: ['downloadUrl'],
  }
);

/**
 * Profile validation schemas
 */
export const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(30, 'Username cannot exceed 30 characters'),
  avatar: z.string().url('Please enter a valid URL').optional().nullable(),
});

/**
 * AI prompt validation schemas
 */
export const aiPromptSchema = z.object({
  prompt: z.string().min(10, 'Prompt must be at least 10 characters').max(1000, 'Prompt cannot exceed 1000 characters'),
});

/**
 * Subscription validation schemas
 */
export const subscriptionSchema = z.object({
  planId: z.string().min(1, 'Plan ID is required'),
});

