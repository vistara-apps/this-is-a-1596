import React from 'react';
import { FileText, Link, Download, Lock } from 'lucide-react';
import { Resource } from '../../types';
import { Button } from './Button';
import { Badge } from './Badge';

interface ResourceCardProps {
  resource: Resource;
  canAccess: boolean;
  onUpgrade?: () => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  canAccess,
  onUpgrade
}) => {
  const getIcon = () => {
    switch (resource.type) {
      case 'guide':
        return <FileText className="w-5 h-5 text-primary" />;
      case 'template':
        return <FileText className="w-5 h-5 text-primary" />;
      case 'tool':
        return <Link className="w-5 h-5 text-primary" />;
      default:
        return <FileText className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          {getIcon()}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-textPrimary">{resource.title}</h3>
            {resource.isPremium && (
              <Badge variant="primary" size="sm">Premium</Badge>
            )}
          </div>
          <p className="text-sm text-textSecondary capitalize">{resource.type}</p>
        </div>
      </div>
      
      <p className="text-textPrimary mb-4 line-clamp-2">{resource.description}</p>
      
      <div className="flex justify-between items-center">
        {resource.isPremium && !canAccess ? (
          <Button variant="outline" size="sm" onClick={onUpgrade}>
            <Lock className="w-4 h-4 mr-2" />
            Upgrade to Access
          </Button>
        ) : resource.downloadUrl ? (
          <Button variant="outline" size="sm" as="a" href={resource.downloadUrl} target="_blank" rel="noopener noreferrer">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        ) : resource.externalUrl ? (
          <Button variant="outline" size="sm" as="a" href={resource.externalUrl} target="_blank" rel="noopener noreferrer">
            <Link className="w-4 h-4 mr-2" />
            View Resource
          </Button>
        ) : (
          <span className="text-sm text-textSecondary">No link available</span>
        )}
      </div>
    </div>
  );
};

