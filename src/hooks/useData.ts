import { useState, useEffect, useCallback } from 'react';
import { Community, Post, Comment, User } from '../types';
import { supabase } from '../lib/supabase';

/**
 * Hook for fetching communities
 */
export function useCommunities(options?: {
  category?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
}) {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCommunities = useCallback(async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('communities')
        .select('*');
      
      if (options?.category && options.category !== 'all') {
        query = query.eq('category', options.category);
      }
      
      if (options?.search) {
        query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%`);
      }
      
      if (options?.featured) {
        query = query.eq('featured', true);
      }
      
      if (options?.limit) {
        query = query.limit(options.limit);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Convert to our application's Community type
      const formattedCommunities: Community[] = data.map(item => ({
        communityId: item.id,
        name: item.name,
        description: item.description,
        topic: item.topic,
        memberCount: item.member_count,
        createdAt: item.created_at,
        featured: item.featured || false,
        category: item.category || undefined
      }));
      
      setCommunities(formattedCommunities);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [options?.category, options?.search, options?.featured, options?.limit]);

  useEffect(() => {
    fetchCommunities();
  }, [fetchCommunities]);

  return { communities, loading, error, refetch: fetchCommunities };
}

/**
 * Hook for fetching a single community
 */
export function useCommunity(communityId: string | null) {
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCommunity = useCallback(async () => {
    if (!communityId) {
      setCommunity(null);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('communities')
        .select('*')
        .eq('id', communityId)
        .single();
      
      if (error) throw error;
      
      // Convert to our application's Community type
      const formattedCommunity: Community = {
        communityId: data.id,
        name: data.name,
        description: data.description,
        topic: data.topic,
        memberCount: data.member_count,
        createdAt: data.created_at,
        featured: data.featured || false,
        category: data.category || undefined
      };
      
      setCommunity(formattedCommunity);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [communityId]);

  useEffect(() => {
    fetchCommunity();
  }, [fetchCommunity]);

  return { community, loading, error, refetch: fetchCommunity };
}

/**
 * Hook for fetching posts for a community
 */
export function useCommunityPosts(communityId: string | null) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPosts = useCallback(async () => {
    if (!communityId) {
      setPosts([]);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          users:user_id (username, avatar)
        `)
        .eq('community_id', communityId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Convert to our application's Post type
      const formattedPosts: Post[] = data.map(item => ({
        postId: item.id,
        communityId: item.community_id,
        userId: item.user_id,
        content: item.content,
        createdAt: item.created_at,
        likes: item.likes,
        username: item.users.username,
        pinned: item.pinned || false,
        hasImage: item.has_image || false
      }));
      
      setPosts(formattedPosts);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [communityId]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return { posts, loading, error, refetch: fetchPosts };
}

/**
 * Hook for fetching comments for a post
 */
export function usePostComments(postId: string | null) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchComments = useCallback(async () => {
    if (!postId) {
      setComments([]);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          users:user_id (username, avatar)
        `)
        .eq('post_id', postId)
        .order('created_at', { ascending: true });
      
      if (error) throw error;
      
      // Convert to our application's Comment type
      const formattedComments: Comment[] = data.map(item => ({
        commentId: item.id,
        postId: item.post_id,
        userId: item.user_id,
        content: item.content,
        createdAt: item.created_at,
        username: item.users.username
      }));
      
      setComments(formattedComments);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return { comments, loading, error, refetch: fetchComments };
}

/**
 * Hook for fetching user's joined communities
 */
export function useUserCommunities(userId: string | null) {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUserCommunities = useCallback(async () => {
    if (!userId) {
      setCommunities([]);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('community_members')
        .select(`
          communities:community_id (*)
        `)
        .eq('user_id', userId);
      
      if (error) throw error;
      
      // Convert to our application's Community type
      const formattedCommunities: Community[] = data.map(item => ({
        communityId: item.communities.id,
        name: item.communities.name,
        description: item.communities.description,
        topic: item.communities.topic,
        memberCount: item.communities.member_count,
        createdAt: item.communities.created_at,
        featured: item.communities.featured || false,
        category: item.communities.category || undefined
      }));
      
      setCommunities(formattedCommunities);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserCommunities();
  }, [fetchUserCommunities]);

  return { communities, loading, error, refetch: fetchUserCommunities };
}

/**
 * Hook for fetching resources
 */
export function useResources(options?: {
  communityId?: string;
  isPremium?: boolean;
  type?: string;
}) {
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchResources = useCallback(async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('resources')
        .select('*');
      
      if (options?.communityId) {
        query = query.eq('community_id', options.communityId);
      }
      
      if (options?.isPremium !== undefined) {
        query = query.eq('is_premium', options.isPremium);
      }
      
      if (options?.type) {
        query = query.eq('type', options.type);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });
      
      if (error) throw error;
      
      setResources(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setLoading(false);
    }
  }, [options?.communityId, options?.isPremium, options?.type]);

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  return { resources, loading, error, refetch: fetchResources };
}

/**
 * Hook for checking if a user is a member of a community
 */
export function useCommunityMembership(userId: string | null, communityId: string | null) {
  const [isMember, setIsMember] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const checkMembership = useCallback(async () => {
    if (!userId || !communityId) {
      setIsMember(false);
      setLoading(false);
      return;
    }
    
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('community_members')
        .select('id')
        .eq('user_id', userId)
        .eq('community_id', communityId)
        .single();
      
      if (error) {
        if (error.code === 'PGRST116') {
          // No rows found, user is not a member
          setIsMember(false);
        } else {
          throw error;
        }
      } else {
        // User is a member
        setIsMember(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
      setIsMember(false);
    } finally {
      setLoading(false);
    }
  }, [userId, communityId]);

  useEffect(() => {
    checkMembership();
  }, [checkMembership]);

  return { isMember, loading, error, refetch: checkMembership };
}

