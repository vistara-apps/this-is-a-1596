import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-supabase-url.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-key';

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);

// Community functions
export async function fetchCommunities() {
  const { data, error } = await supabase
    .from('communities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching communities:', error);
    throw error;
  }

  return data || [];
}

export async function fetchCommunityById(id: string) {
  const { data, error } = await supabase
    .from('communities')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching community:', error);
    throw error;
  }

  return data;
}

export async function createCommunity(data: {
  name: string;
  description: string;
  topic: string;
  category?: string;
  created_by: string;
}) {
  const { data: community, error } = await supabase
    .from('communities')
    .insert({
      ...data,
      member_count: 1,
      featured: false
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating community:', error);
    throw error;
  }

  // Add the creator as a member
  await supabase
    .from('community_members')
    .insert({
      user_id: data.created_by,
      community_id: community.id,
      role: 'admin'
    });

  return community;
}

export async function joinCommunity(userId: string, communityId: string) {
  // Check if already a member
  const { data: existingMember } = await supabase
    .from('community_members')
    .select('id')
    .eq('user_id', userId)
    .eq('community_id', communityId)
    .single();

  if (existingMember) {
    return; // Already a member
  }

  // Add as member
  const { error } = await supabase
    .from('community_members')
    .insert({
      user_id: userId,
      community_id: communityId,
      role: 'member'
    });

  if (error) {
    console.error('Error joining community:', error);
    throw error;
  }

  // Increment member count
  await supabase.rpc('increment_member_count', { community_id: communityId });
}

export async function leaveCommunity(userId: string, communityId: string) {
  const { error } = await supabase
    .from('community_members')
    .delete()
    .eq('user_id', userId)
    .eq('community_id', communityId);

  if (error) {
    console.error('Error leaving community:', error);
    throw error;
  }

  // Decrement member count
  await supabase.rpc('decrement_member_count', { community_id: communityId });
}

export async function getUserCommunities(userId: string) {
  const { data, error } = await supabase
    .from('community_members')
    .select(`
      community:community_id (*)
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user communities:', error);
    throw error;
  }

  return data.map(item => item.community) || [];
}

// Post functions
export async function fetchCommunityPosts(communityId: string) {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      users:user_id (username, avatar)
    `)
    .eq('community_id', communityId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }

  return data || [];
}

export async function createPost(data: {
  community_id: string;
  user_id: string;
  content: string;
  has_image?: boolean;
}) {
  const { data: post, error } = await supabase
    .from('posts')
    .insert({
      ...data,
      likes: 0
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating post:', error);
    throw error;
  }

  return post;
}

export async function likePost(userId: string, postId: string) {
  // Check if already liked
  const { data: existingLike } = await supabase
    .from('post_likes')
    .select('id')
    .eq('user_id', userId)
    .eq('post_id', postId)
    .single();

  if (existingLike) {
    return; // Already liked
  }

  // Add like
  const { error } = await supabase
    .from('post_likes')
    .insert({
      user_id: userId,
      post_id: postId
    });

  if (error) {
    console.error('Error liking post:', error);
    throw error;
  }

  // Increment like count
  await supabase.rpc('increment_post_likes', { post_id: postId });
}

// Comment functions
export async function fetchPostComments(postId: string) {
  const { data, error } = await supabase
    .from('comments')
    .select(`
      *,
      users:user_id (username, avatar)
    `)
    .eq('post_id', postId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }

  return data || [];
}

export async function createComment(data: {
  post_id: string;
  user_id: string;
  content: string;
}) {
  const { data: comment, error } = await supabase
    .from('comments')
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error('Error creating comment:', error);
    throw error;
  }

  return comment;
}

// Resource functions
export async function fetchResources(options?: {
  communityId?: string;
  isPremium?: boolean;
  type?: string;
}) {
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

  if (error) {
    console.error('Error fetching resources:', error);
    throw error;
  }

  return data || [];
}

export async function createResource(data: {
  title: string;
  description: string;
  type: string;
  is_premium: boolean;
  download_url?: string;
  external_url?: string;
  community_id?: string;
  created_by: string;
}) {
  const { data: resource, error } = await supabase
    .from('resources')
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error('Error creating resource:', error);
    throw error;
  }

  return resource;
}

// Project functions
export async function fetchProjects(communityId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('community_id', communityId);

  if (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }

  return data || [];
}

export async function fetchUserProjects(userId: string) {
  const { data, error } = await supabase
    .from('project_members')
    .select(`
      projects:project_id (*)
    `)
    .eq('user_id', userId);

  if (error) {
    console.error('Error fetching user projects:', error);
    throw error;
  }

  return data.map(item => item.projects) || [];
}

export async function createProject(data: {
  name: string;
  description: string;
  community_id: string;
  created_by: string;
  status?: string;
}) {
  const { data: project, error } = await supabase
    .from('projects')
    .insert({
      ...data,
      status: data.status || 'planning'
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating project:', error);
    throw error;
  }

  // Add creator as project member
  await supabase
    .from('project_members')
    .insert({
      project_id: project.id,
      user_id: data.created_by,
      role: 'owner'
    });

  return project;
}

export async function fetchProjectMembers(projectId: string) {
  const { data, error } = await supabase
    .from('project_members')
    .select(`
      *,
      users:user_id (username, avatar)
    `)
    .eq('project_id', projectId);

  if (error) {
    console.error('Error fetching project members:', error);
    throw error;
  }

  return data || [];
}

export async function fetchProjectTasks(projectId: string) {
  const { data, error } = await supabase
    .from('project_tasks')
    .select('*')
    .eq('project_id', projectId);

  if (error) {
    console.error('Error fetching project tasks:', error);
    throw error;
  }

  return data || [];
}

export async function fetchProjectResources(projectId: string) {
  const { data, error } = await supabase
    .from('project_resources')
    .select('*')
    .eq('project_id', projectId);

  if (error) {
    console.error('Error fetching project resources:', error);
    throw error;
  }

  return data || [];
}

