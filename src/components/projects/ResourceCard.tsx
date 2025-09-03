import React from 'react';
import { Link, FileText, Edit, Trash2 } from 'lucide-react';
import { ProjectResource } from '../../contexts/ProjectContext';

interface ResourceCardProps {
  resource: ProjectResource;
  onEdit?: (resource: ProjectResource) => void;
  onDelete?: (resourceId: string) => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ 
  resource, 
  onEdit, 
  onDelete 
}) => {
  const getIcon = () => {
    switch (resource.type) {
      case 'link':
        return <Link className="w-5 h-5 text-primary" />;
      case 'file':
        return <FileText className="w-5 h-5 text-primary" />;
      case 'note':
        return <FileText className="w-5 h-5 text-primary" />;
      default:
        return <FileText className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="bg-surface rounded-lg p-4">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          {getIcon()}
        </div>
        <div>
          <h3 className="font-medium text-textPrimary">{resource.title}</h3>
          <p className="text-sm text-textSecondary capitalize">{resource.type}</p>
        </div>
      </div>
      
      <p className="text-textPrimary mb-3 line-clamp-2">{resource.description}</p>
      
      <div className="flex justify-between items-center">
        {resource.type === 'link' && resource.url && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 text-sm"
          >
            Open Link
          </a>
        )}
        
        {resource.type === 'note' && resource.content && (
          <button
            className="text-primary hover:text-primary/80 text-sm"
            onClick={() => {
              // This would typically open a modal to view the note content
              alert(resource.content);
            }}
          >
            View Note
          </button>
        )}
        
        <div className="flex gap-2 ml-auto">
          {onEdit && (
            <button 
              className="text-textSecondary hover:text-textPrimary"
              onClick={() => onEdit(resource)}
            >
              <Edit className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button 
              className="text-textSecondary hover:text-red-500"
              onClick={() => onDelete(resource.id)}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

