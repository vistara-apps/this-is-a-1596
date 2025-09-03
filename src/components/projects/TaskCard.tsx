import React from 'react';
import { Calendar, CheckCircle } from 'lucide-react';
import { ProjectTask, ProjectMember } from '../../contexts/ProjectContext';

interface TaskCardProps {
  task: ProjectTask;
  members: ProjectMember[];
  onStatusChange?: (taskId: string, newStatus: 'todo' | 'in_progress' | 'completed') => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, members, onStatusChange }) => {
  const assignedMember = task.assignedTo 
    ? members.find(m => m.userId === task.assignedTo) 
    : null;

  const statusColors = {
    todo: 'bg-gray-500',
    in_progress: 'bg-yellow-500',
    completed: 'bg-green-500'
  };

  return (
    <div className="bg-bg rounded-lg p-3">
      <h4 className="font-medium text-textPrimary mb-1">{task.title}</h4>
      <p className="text-sm text-textSecondary mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex justify-between items-center text-xs text-textSecondary">
        <div className="flex items-center gap-2">
          {task.status === 'completed' ? (
            <span className="flex items-center gap-1">
              <CheckCircle className="w-3 h-3 text-green-500" />
              Completed
            </span>
          ) : task.dueDate ? (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <div className={`w-3 h-3 rounded-full ${statusColors[task.status]}`} />
              <span className="capitalize">{task.status.replace('_', ' ')}</span>
            </span>
          )}
        </div>
        
        {assignedMember && (
          <div className="flex items-center gap-1">
            <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white text-xs">
                {assignedMember.username.slice(0, 1)}
              </span>
            </div>
            <span>{assignedMember.username}</span>
          </div>
        )}
      </div>
      
      {onStatusChange && (
        <div className="mt-3 pt-3 border-t border-surface flex justify-end gap-2">
          {task.status !== 'todo' && (
            <button
              onClick={() => onStatusChange(task.id, 'todo')}
              className="text-xs px-2 py-1 rounded bg-surface text-textSecondary hover:text-textPrimary"
            >
              To Do
            </button>
          )}
          {task.status !== 'in_progress' && (
            <button
              onClick={() => onStatusChange(task.id, 'in_progress')}
              className="text-xs px-2 py-1 rounded bg-surface text-textSecondary hover:text-textPrimary"
            >
              In Progress
            </button>
          )}
          {task.status !== 'completed' && (
            <button
              onClick={() => onStatusChange(task.id, 'completed')}
              className="text-xs px-2 py-1 rounded bg-surface text-textSecondary hover:text-textPrimary"
            >
              Complete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

