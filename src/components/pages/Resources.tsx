import React from 'react';
import { BookOpen, ExternalLink, Download, Crown } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'template' | 'tool';
  isPremium: boolean;
  downloadUrl?: string;
  externalUrl?: string;
}

export const Resources: React.FC = () => {
  const { user } = useAuth();

  const resources: Resource[] = [
    {
      id: '1',
      title: 'AI Startup Business Plan Template',
      description: 'Complete business plan template specifically designed for AI startups',
      type: 'template',
      isPremium: false,
      downloadUrl: '#'
    },
    {
      id: '2',
      title: 'Market Research Guide for AI Products',
      description: 'Step-by-step guide to researching your AI product market',
      type: 'guide',
      isPremium: false,
      externalUrl: '#'
    },
    {
      id: '3',
      title: 'AI Ethics Framework for Startups',
      description: 'Comprehensive framework for building ethical AI products',
      type: 'guide',
      isPremium: true,
      downloadUrl: '#'
    },
    {
      id: '4',
      title: 'Pitch Deck Template for AI Startups',
      description: 'Investor-ready pitch deck template with AI-specific slides',
      type: 'template',
      isPremium: true,
      downloadUrl: '#'
    },
    {
      id: '5',
      title: 'AI Model Validation Toolkit',
      description: 'Tools and metrics for validating your AI models',
      type: 'tool',
      isPremium: true,
      externalUrl: '#'
    }
  ];

  const freeResources = resources.filter(r => !r.isPremium);
  const premiumResources = resources.filter(r => r.isPremium);

  const canAccessPremium = user?.subscriptionTier === 'pro' || user?.subscriptionTier === 'premium';

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-2">
          AI Startup Resources
        </h1>
        <p className="text-textSecondary">
          Curated resources to help you build and scale your AI startup
        </p>
      </div>

      {/* Free Resources */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-textPrimary mb-4">Free Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {freeResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              canAccess={true}
            />
          ))}
        </div>
      </div>

      {/* Premium Resources */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-semibold text-textPrimary">Premium Resources</h2>
        </div>
        
        {!canAccessPremium && (
          <div className="bg-surface rounded-lg p-6 mb-6 border border-accent/20">
            <h3 className="text-lg font-medium text-textPrimary mb-2">
              Unlock Premium Resources
            </h3>
            <p className="text-textSecondary mb-4">
              Get access to exclusive templates, advanced guides, and expert insights
            </p>
            <Button variant="primary">
              Upgrade to Pro
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {premiumResources.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              canAccess={canAccessPremium}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

interface ResourceCardProps {
  resource: Resource;
  canAccess: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, canAccess }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return BookOpen;
      case 'template': return Download;
      case 'tool': return ExternalLink;
      default: return BookOpen;
    }
  };

  const TypeIcon = getTypeIcon(resource.type);

  return (
    <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <TypeIcon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-textPrimary">{resource.title}</h3>
            {resource.isPremium && (
              <Crown className="w-4 h-4 text-accent" />
            )}
          </div>
          <p className="text-sm text-textSecondary capitalize">{resource.type}</p>
        </div>
      </div>
      
      <p className="text-textPrimary mb-4">{resource.description}</p>
      
      <Button
        variant={canAccess ? "primary" : "outline"}
        size="sm"
        className="w-full"
        disabled={!canAccess}
      >
        {canAccess ? (
          <>
            {resource.type === 'template' ? (
              <>
                <Download className="w-4 h-4 mr-2" />
                Download
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4 mr-2" />
                Open
              </>
            )}
          </>
        ) : (
          'Requires Pro Plan'
        )}
      </Button>
    </div>
  );
};