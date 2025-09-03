import axios from 'axios';
import { User, Community, Post, Comment } from '../types';

// Base API URL - would typically be an environment variable
const API_URL = import.meta.env.VITE_API_URL || 'https://api.nicheconnect.com';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for auth cookies
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nicheconnect_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle authentication errors
    if (error.response?.status === 401) {
      localStorage.removeItem('nicheconnect_token');
      localStorage.removeItem('nicheconnect_user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// API endpoints

/**
 * Authentication
 */
export const auth = {
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  
  signup: async (email: string, password: string, username: string): Promise<{ user: User; token: string }> => {
    const response = await api.post('/auth/signup', { email, password, username });
    return response.data;
  },
  
  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    localStorage.removeItem('nicheconnect_token');
    localStorage.removeItem('nicheconnect_user');
  },
  
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  
  updateProfile: async (userId: string, data: Partial<User>): Promise<User> => {
    const response = await api.put(`/users/${userId}`, data);
    return response.data;
  },
};

/**
 * Communities
 */
export const communities = {
  getAll: async (params?: { category?: string; search?: string }): Promise<Community[]> => {
    const response = await api.get('/communities', { params });
    return response.data;
  },
  
  getById: async (id: string): Promise<Community> => {
    const response = await api.get(`/communities/${id}`);
    return response.data;
  },
  
  create: async (data: {
    name: string;
    description: string;
    topic: string;
    category?: string;
  }): Promise<Community> => {
    const response = await api.post('/communities', data);
    return response.data;
  },
  
  update: async (id: string, data: Partial<Community>): Promise<Community> => {
    const response = await api.put(`/communities/${id}`, data);
    return response.data;
  },
  
  join: async (communityId: string): Promise<void> => {
    await api.post(`/communities/${communityId}/join`);
  },
  
  leave: async (communityId: string): Promise<void> => {
    await api.post(`/communities/${communityId}/leave`);
  },
  
  getMembers: async (communityId: string): Promise<User[]> => {
    const response = await api.get(`/communities/${communityId}/members`);
    return response.data;
  },
  
  getFeatured: async (): Promise<Community[]> => {
    const response = await api.get('/communities/featured');
    return response.data;
  },
};

/**
 * Posts
 */
export const posts = {
  getByCommunity: async (communityId: string): Promise<Post[]> => {
    const response = await api.get(`/communities/${communityId}/posts`);
    return response.data;
  },
  
  getById: async (id: string): Promise<Post> => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },
  
  create: async (data: {
    communityId: string;
    content: string;
    hasImage?: boolean;
  }): Promise<Post> => {
    const response = await api.post('/posts', data);
    return response.data;
  },
  
  update: async (id: string, data: Partial<Post>): Promise<Post> => {
    const response = await api.put(`/posts/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },
  
  like: async (id: string): Promise<void> => {
    await api.post(`/posts/${id}/like`);
  },
  
  unlike: async (id: string): Promise<void> => {
    await api.post(`/posts/${id}/unlike`);
  },
  
  pin: async (id: string): Promise<void> => {
    await api.post(`/posts/${id}/pin`);
  },
  
  unpin: async (id: string): Promise<void> => {
    await api.post(`/posts/${id}/unpin`);
  },
};

/**
 * Comments
 */
export const comments = {
  getByPost: async (postId: string): Promise<Comment[]> => {
    const response = await api.get(`/posts/${postId}/comments`);
    return response.data;
  },
  
  create: async (data: {
    postId: string;
    content: string;
  }): Promise<Comment> => {
    const response = await api.post('/comments', data);
    return response.data;
  },
  
  update: async (id: string, data: { content: string }): Promise<Comment> => {
    const response = await api.put(`/comments/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/comments/${id}`);
  },
};

/**
 * Projects
 */
export const projects = {
  getByCommunity: async (communityId: string): Promise<any[]> => {
    const response = await api.get(`/communities/${communityId}/projects`);
    return response.data;
  },
  
  getById: async (id: string): Promise<any> => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },
  
  create: async (data: {
    name: string;
    description: string;
    communityId: string;
  }): Promise<any> => {
    const response = await api.post('/projects', data);
    return response.data;
  },
  
  update: async (id: string, data: any): Promise<any> => {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },
  
  join: async (projectId: string): Promise<void> => {
    await api.post(`/projects/${projectId}/join`);
  },
  
  leave: async (projectId: string): Promise<void> => {
    await api.post(`/projects/${projectId}/leave`);
  },
};

/**
 * Resources
 */
export const resources = {
  getAll: async (params?: { type?: string; isPremium?: boolean }): Promise<any[]> => {
    const response = await api.get('/resources', { params });
    return response.data;
  },
  
  getByCommunity: async (communityId: string): Promise<any[]> => {
    const response = await api.get(`/communities/${communityId}/resources`);
    return response.data;
  },
  
  getById: async (id: string): Promise<any> => {
    const response = await api.get(`/resources/${id}`);
    return response.data;
  },
  
  create: async (data: {
    title: string;
    description: string;
    type: string;
    isPremium: boolean;
    downloadUrl?: string;
    externalUrl?: string;
    communityId?: string;
  }): Promise<any> => {
    const response = await api.post('/resources', data);
    return response.data;
  },
  
  update: async (id: string, data: any): Promise<any> => {
    const response = await api.put(`/resources/${id}`, data);
    return response.data;
  },
  
  delete: async (id: string): Promise<void> => {
    await api.delete(`/resources/${id}`);
  },
};

/**
 * Subscriptions
 */
export const subscriptions = {
  getCurrentPlan: async (): Promise<any> => {
    const response = await api.get('/subscriptions/current');
    return response.data;
  },
  
  upgrade: async (planId: string): Promise<any> => {
    const response = await api.post('/subscriptions/upgrade', { planId });
    return response.data;
  },
  
  cancel: async (): Promise<void> => {
    await api.post('/subscriptions/cancel');
  },
  
  getPlans: async (): Promise<any[]> => {
    const response = await api.get('/subscriptions/plans');
    return response.data;
  },
};

/**
 * AI
 */
export const ai = {
  generateIdeas: async (prompt: string): Promise<string> => {
    const response = await api.post('/ai/generate-ideas', { prompt });
    return response.data.result;
  },
  
  validateIdea: async (idea: string): Promise<string> => {
    const response = await api.post('/ai/validate-idea', { idea });
    return response.data.result;
  },
  
  saveConversation: async (data: {
    title: string;
    messages: any[];
  }): Promise<string> => {
    const response = await api.post('/ai/conversations', data);
    return response.data.id;
  },
  
  getConversations: async (): Promise<any[]> => {
    const response = await api.get('/ai/conversations');
    return response.data;
  },
  
  getConversation: async (id: string): Promise<any> => {
    const response = await api.get(`/ai/conversations/${id}`);
    return response.data;
  },
};

export default {
  auth,
  communities,
  posts,
  comments,
  projects,
  resources,
  subscriptions,
  ai,
};

