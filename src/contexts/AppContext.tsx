import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Community, Post, Comment } from '../types';
import { mockCommunities, mockPosts, mockComments } from '../data/mockData';

interface AppContextType {
  communities: Community[];
  posts: Post[];
  comments: Comment[];
  selectedCommunity: Community | null;
  setSelectedCommunity: (community: Community | null) => void;
  joinCommunity: (communityId: string) => void;
  createPost: (content: string, communityId: string, userId: string, username: string) => void;
  createComment: (content: string, postId: string, userId: string, username: string) => void;
  likePost: (postId: string) => void;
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
  const [communities] = useState<Community[]>(mockCommunities);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);

  const joinCommunity = (communityId: string) => {
    // In real app, this would update user's joinedCommunities
    console.log(`Joined community: ${communityId}`);
  };

  const createPost = (content: string, communityId: string, userId: string, username: string) => {
    const newPost: Post = {
      postId: `post-${Date.now()}`,
      communityId,
      userId,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      username
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const createComment = (content: string, postId: string, userId: string, username: string) => {
    const newComment: Comment = {
      commentId: `comment-${Date.now()}`,
      postId,
      userId,
      content,
      createdAt: new Date().toISOString(),
      username
    };
    setComments(prev => [...prev, newComment]);
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.postId === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  return (
    <AppContext.Provider value={{
      communities,
      posts,
      comments,
      selectedCommunity,
      setSelectedCommunity,
      joinCommunity,
      createPost,
      createComment,
      likePost
    }}>
      {children}
    </AppContext.Provider>
  );
};