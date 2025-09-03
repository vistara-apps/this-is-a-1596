import React from 'react';
import { Plus } from 'lucide-react';
import { CommunityCard } from '../ui/CommunityCard';
import { Button } from '../ui/Button';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

export const Communities: React.FC = () => {
  const { communities, setSelectedCommunity } = useApp();
  const { user } = useAuth();

  const joinedCommunities = communities.filter(c => 
    user?.joinedCommunities.includes(c.communityId)
  );

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-2">
            My Communities
          </h1>
          <p className="text-textSecondary">
            {joinedCommunities.length} communities joined
          </p>
        </div>
        <Button className="mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Create Community
        </Button>
      </div>

      {/* Communities Grid */}
      {joinedCommunities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {joinedCommunities.map((community) => (
            <CommunityCard
              key={community.communityId}
              community={community}
              variant={community.featured ? 'featured' : 'default'}
              onSelect={setSelectedCommunity}
              isJoined={true}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-textSecondary" />
          </div>
          <h3 className="text-lg font-medium text-textPrimary mb-2">
            No communities yet
          </h3>
          <p className="text-textSecondary mb-4">
            Join communities to start collaborating with other AI builders
          </p>
          <Button>
            Discover Communities
          </Button>
        </div>
      )}
    </div>
  );
};