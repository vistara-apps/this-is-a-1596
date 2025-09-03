import React from 'react';
import { TrendingUp, Users, Star, Plus } from 'lucide-react';
import { CommunityCard } from '../ui/CommunityCard';
import { PostItem } from '../ui/PostItem';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

export const Dashboard: React.FC = () => {
  const { communities, posts, comments, joinCommunity, likePost, createComment } = useApp();
  const { user } = useAuth();

  const joinedCommunities = communities.filter(c => 
    user?.joinedCommunities.includes(c.communityId)
  );

  const featuredCommunities = communities.filter(c => c.featured).slice(0, 3);
  const recentPosts = posts.slice(0, 5);

  const stats = [
    { label: 'Communities Joined', value: joinedCommunities.length, icon: Users },
    { label: 'Total Posts', value: posts.length, icon: TrendingUp },
    { label: 'Featured Communities', value: featuredCommunities.length, icon: Star },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Welcome back, {user?.username || 'Builder'}! 👋
        </h1>
        <p className="text-blue-100 mb-4">
          Ready to build something amazing with AI? Discover new communities and collaborate with fellow innovators.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Community
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-textPrimary">{stat.value}</p>
                <p className="text-sm text-textSecondary">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Featured Communities */}
        <div>
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Featured Communities</h2>
          <div className="space-y-4">
            {featuredCommunities.map((community) => (
              <CommunityCard
                key={community.communityId}
                community={community}
                variant="featured"
                onJoin={joinCommunity}
                isJoined={user?.joinedCommunities.includes(community.communityId)}
              />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-semibold text-textPrimary mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <PostItem
                key={post.postId}
                post={post}
                comments={comments}
                onLike={likePost}
                onComment={(content, postId) => 
                  createComment(content, postId, user?.userId || '', user?.username || '')
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};