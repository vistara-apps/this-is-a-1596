import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Community, Post, Comment } from '../types';
import { useAuth } from './AuthContext';
import { 
  fetchCommunities, 
  fetchCommunityPosts, 
  fetchPostComments, 
  createPost as apiCreatePost,
  createComment as apiCreateComment,
  joinCommunity as apiJoinCommunity,
  leaveCommunity as apiLeaveCommunity,
  likePost as apiLikePost,
  getUserCommunities
} from '../lib/supabase';

interface AppContextType {
  communities: Community[];
  userCommunities: Community[];
  posts: Post[];
  comments: Comment[];
  selectedCommunity: Community | null;
  setSelectedCommunity: (community: Community | null) => void;
  joinCommunity: (communityId: string) => Promise<void>;
  leaveCommunity: (communityId: string) => Promise<void>;
  createPost: (content: string, communityId: string) => Promise<Post>;
  createComment: (content: string, postId: string) => Promise<Comment>;
  likePost: (postId: string) => Promise<void>;
  fetchCommunityPosts: (communityId: string) => Promise<void>;
  fetchPostComments: (postId: string) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
  refetchCommunities: () => Promise<void>;
  refetchUserCommunities: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [userCommunities, setUserCommunities] = useState<Community[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  // Fetch all communities on initial load
  useEffect(() => {
    const loadCommunities = async () => {
      try {
        setIsLoading(true);
        const data = await fetchCommunities();
        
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
        setError(err instanceof Error ? err : new Error('Failed to fetch communities'));
        console.error('Error fetching communities:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadCommunities();
  }, []);

  // Fetch user's joined communities when user changes
  useEffect(() => {
    const loadUserCommunities = async () => {
      if (!user) {
        setUserCommunities([]);
        return;
      }

      try {
        setIsLoading(true);
        const data = await getUserCommunities(user.userId);
        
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
        
        setUserCommunities(formattedCommunities);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch user communities'));
        console.error('Error fetching user communities:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserCommunities();
  }, [user]);

  // Refetch functions
  const refetchCommunities = async () => {
    try {
      setIsLoading(true);
      const data = await fetchCommunities();
      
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
      setError(err instanceof Error ? err : new Error('Failed to fetch communities'));
      console.error('Error fetching communities:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const refetchUserCommunities = async () => {
    if (!user) {
      setUserCommunities([]);
      return;
    }

    try {
      setIsLoading(true);
      const data = await getUserCommunities(user.userId);
      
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
      
      setUserCommunities(formattedCommunities);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch user communities'));
      console.error('Error fetching user communities:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch posts for a specific community
  const fetchCommunityPostsAction = async (communityId: string) => {
    try {
      setIsLoading(true);
      const data = await fetchCommunityPosts(communityId);
      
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
      setError(err instanceof Error ? err : new Error('Failed to fetch posts'));
      console.error('Error fetching posts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch comments for a specific post
  const fetchPostCommentsAction = async (postId: string) => {
    try {
      setIsLoading(true);
      const data = await fetchPostComments(postId);
      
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
      setError(err instanceof Error ? err : new Error('Failed to fetch comments'));
      console.error('Error fetching comments:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Join a community
  const joinCommunity = async (communityId: string) => {
    if (!user) {
      throw new Error('User must be logged in to join a community');
    }

    try {
      setIsLoading(true);
      await apiJoinCommunity(user.userId, communityId);
      
      // Update user's joined communities in context
      const updatedUserCommunities = [...userCommunities];
      const communityToAdd = communities.find(c => c.communityId === communityId);
      
      if (communityToAdd && !userCommunities.some(c => c.communityId === communityId)) {
        updatedUserCommunities.push(communityToAdd);
        setUserCommunities(updatedUserCommunities);
      }
      
      // Update user's joinedCommunities array
      const updatedJoinedCommunities = [...user.joinedCommunities];
      if (!updatedJoinedCommunities.includes(communityId)) {
        updatedJoinedCommunities.push(communityId);
      }
      
      // This would typically be handled by the AuthContext
      // For now, we'll just update the local storage
      const storedUser = localStorage.getItem('nicheconnect_user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        parsedUser.joinedCommunities = updatedJoinedCommunities;
        localStorage.setItem('nicheconnect_user', JSON.stringify(parsedUser));
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to join community'));
      console.error('Error joining community:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Leave a community
  const leaveCommunity = async (communityId: string) => {
    if (!user) {
      throw new Error('User must be logged in to leave a community');
    }

    try {
      setIsLoading(true);
      await apiLeaveCommunity(user.userId, communityId);
      
      // Update user's joined communities in context
      const updatedUserCommunities = userCommunities.filter(c => c.communityId !== communityId);
      setUserCommunities(updatedUserCommunities);
      
      // Update user's joinedCommunities array
      const updatedJoinedCommunities = user.joinedCommunities.filter(id => id !== communityId);
      
      // This would typically be handled by the AuthContext
      // For now, we'll just update the local storage
      const storedUser = localStorage.getItem('nicheconnect_user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        parsedUser.joinedCommunities = updatedJoinedCommunities;
        localStorage.setItem('nicheconnect_user', JSON.stringify(parsedUser));
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to leave community'));
      console.error('Error leaving community:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Create a new post
  const createPost = async (content: string, communityId: string) => {
    if (!user) {
      throw new Error('User must be logged in to create a post');
    }

    try {
      setIsLoading(true);
      
      const postData = {
        community_id: communityId,
        user_id: user.userId,
        content,
        has_image: false // For now, we don't support images
      };
      
      const newPost = await apiCreatePost(postData);
      
      // Convert to our application's Post type
      const formattedPost: Post = {
        postId: newPost.id,
        communityId: newPost.community_id,
        userId: newPost.user_id,
        content: newPost.content,
        createdAt: newPost.created_at,
        likes: 0,
        username: user.username,
        pinned: false,
        hasImage: newPost.has_image || false
      };
      
      // Add the new post to the posts state
      setPosts(prev => [formattedPost, ...prev]);
      
      return formattedPost;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create post'));
      console.error('Error creating post:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Create a new comment
  const createComment = async (content: string, postId: string) => {
    if (!user) {
      throw new Error('User must be logged in to create a comment');
    }

    try {
      setIsLoading(true);
      
      const commentData = {
        post_id: postId,
        user_id: user.userId,
        content
      };
      
      const newComment = await apiCreateComment(commentData);
      
      // Convert to our application's Comment type
      const formattedComment: Comment = {
        commentId: newComment.id,
        postId: newComment.post_id,
        userId: newComment.user_id,
        content: newComment.content,
        createdAt: newComment.created_at,
        username: user.username
      };
      
      // Add the new comment to the comments state
      setComments(prev => [...prev, formattedComment]);
      
      return formattedComment;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create comment'));
      console.error('Error creating comment:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Like a post
  const likePost = async (postId: string) => {
    if (!user) {
      throw new Error('User must be logged in to like a post');
    }

    try {
      setIsLoading(true);
      await apiLikePost(user.userId, postId);
      
      // Update the post's likes count in the posts state
      setPosts(prev => prev.map(post => 
        post.postId === postId 
          ? { ...post, likes: post.likes + 1 }
          : post
      ));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to like post'));
      console.error('Error liking post:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppContext.Provider value={{
      communities,
      userCommunities,
      posts,
      comments,
      selectedCommunity,
      setSelectedCommunity,
      joinCommunity,
      leaveCommunity,
      createPost,
      createComment,
      likePost,
      fetchCommunityPosts: fetchCommunityPostsAction,
      fetchPostComments: fetchPostCommentsAction,
      isLoading,
      error,
      refetchCommunities,
      refetchUserCommunities
    }}>
      {children}
    </AppContext.Provider>
  );
};
