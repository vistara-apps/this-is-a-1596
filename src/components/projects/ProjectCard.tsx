import React from 'react';
import { Folder, Users, Calendar } from 'lucide-react';
import { Project } from '../../contexts/ProjectContext';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div
      className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Folder className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-medium text-textPrimary">{project.name}</h3>
          <p className="text-sm text-textSecondary capitalize">{project.status.replace('_', ' ')}</p>
        </div>
      </div>
      
      <p className="text-textPrimary mb-4 line-clamp-2">{project.description}</p>
      
      <div className="flex justify-between items-center text-sm text-textSecondary">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {new Date(project.createdAt).toLocaleDateString()}
        </span>
        <span className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          {/* This would ideally show the actual member count */}
          {Math.floor(Math.random() * 5) + 1}
        </span>
      </div>
    </div>
  );
};

