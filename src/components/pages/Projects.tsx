import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Folder, Calendar, CheckCircle, Users, FileText, Link, Edit, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { useProject, Project } from '../../contexts/ProjectContext';

export const Projects: React.FC = () => {
  const { communityId } = useParams<{ communityId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { communities } = useApp();
  const { 
    projects, 
    userProjects,
    selectedProject, 
    setSelectedProject,
    projectMembers,
    projectTasks,
    projectResources,
    isLoading,
    fetchProjectsByCommunity,
    createProject
  } = useProject();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
  });
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'resources' | 'members'>('overview');

  // Fetch projects for the community
  useEffect(() => {
    if (communityId) {
      fetchProjectsByCommunity(communityId);
    }
  }, [communityId, fetchProjectsByCommunity]);

  // Get the community name
  const communityName = communityId 
    ? communities.find(c => c.communityId === communityId)?.name || 'Community'
    : 'My Projects';

  // Handle project creation
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!communityId) return;
    
    try {
      const project = await createProject({
        name: newProject.name,
        description: newProject.description,
        communityId
      });
      
      setShowCreateModal(false);
      setNewProject({ name: '', description: '' });
      setSelectedProject(project);
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  // Render project list when no project is selected
  const renderProjectList = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">
          {communityId ? `${communityName} Projects` : 'My Projects'}
        </h1>
        
        {communityId && (
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        )}
      </div>
      
      {isLoading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {(communityId ? projects : userProjects).map((project) => (
            <div
              key={project.id}
              className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedProject(project)}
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
                <span>
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {/* This would ideally show the actual member count */}
                  {Math.floor(Math.random() * 5) + 1}
                </span>
              </div>
            </div>
          ))}
          
          {(communityId ? projects : userProjects).length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Folder className="w-6 h-6 text-textSecondary" />
              </div>
              <h3 className="text-lg font-medium text-textPrimary mb-2">
                No projects yet
              </h3>
              <p className="text-textSecondary mb-4">
                {communityId 
                  ? 'Create a new project to start collaborating with the community'
                  : 'Join a community project to see it here'}
              </p>
              {communityId && (
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </Button>
              )}
            </div>
          )}
        </div>
      )}
      
      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl w-full max-w-md p-6 shadow-card">
            <h2 className="text-xl font-bold text-textPrimary mb-4">
              Create New Project
            </h2>
            
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Description
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                  required
                />
              </div>
              
              <div className="flex gap-3 justify-end">
                <Button
                  variant="ghost"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Create Project
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  // Render project details when a project is selected
  const renderProjectDetails = () => {
    if (!selectedProject) return null;
    
    return (
      <div>
        {/* Project Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <button
                onClick={() => setSelectedProject(null)}
                className="text-textSecondary hover:text-textPrimary"
              >
                ← Back
              </button>
              <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary">
                {selectedProject.name}
              </h1>
            </div>
            <p className="text-textSecondary">
              {communityName} • {selectedProject.status.replace('_', ' ')}
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
            <Button variant="primary" size="sm">
              <Users className="w-4 h-4 mr-2" />
              Invite
            </Button>
          </div>
        </div>
        
        {/* Project Tabs */}
        <div className="border-b border-bg mb-6">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'tasks'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Tasks
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'resources'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Resources
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'members'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              Members
            </button>
          </div>
        </div>
        
        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-surface rounded-lg p-6">
              <h2 className="text-lg font-medium text-textPrimary mb-3">Description</h2>
              <p className="text-textPrimary whitespace-pre-wrap">{selectedProject.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Recent Tasks */}
              <div className="bg-surface rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium text-textPrimary">Recent Tasks</h2>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab('tasks')}>
                    View All
                  </Button>
                </div>
                
                {projectTasks.length > 0 ? (
                  <div className="space-y-3">
                    {projectTasks.slice(0, 3).map((task) => (
                      <div key={task.id} className="flex items-start gap-3 p-3 bg-bg rounded-lg">
                        <div className={`w-5 h-5 rounded-full flex-shrink-0 ${
                          task.status === 'completed' ? 'bg-green-500' : 
                          task.status === 'in_progress' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`} />
                        <div>
                          <h3 className="font-medium text-textPrimary">{task.title}</h3>
                          <p className="text-sm text-textSecondary line-clamp-1">{task.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-textSecondary">No tasks yet</p>
                )}
              </div>
              
              {/* Recent Resources */}
              <div className="bg-surface rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium text-textPrimary">Resources</h2>
                  <Button variant="ghost" size="sm" onClick={() => setActiveTab('resources')}>
                    View All
                  </Button>
                </div>
                
                {projectResources.length > 0 ? (
                  <div className="space-y-3">
                    {projectResources.slice(0, 3).map((resource) => (
                      <div key={resource.id} className="flex items-start gap-3 p-3 bg-bg rounded-lg">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          {resource.type === 'link' ? (
                            <Link className="w-4 h-4 text-primary" />
                          ) : resource.type === 'file' ? (
                            <FileText className="w-4 h-4 text-primary" />
                          ) : (
                            <FileText className="w-4 h-4 text-primary" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-textPrimary">{resource.title}</h3>
                          <p className="text-sm text-textSecondary line-clamp-1">{resource.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-textSecondary">No resources yet</p>
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'tasks' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-textPrimary">Tasks</h2>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* To Do */}
              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-sm font-medium text-textSecondary mb-3 px-2">To Do</h3>
                <div className="space-y-3">
                  {projectTasks
                    .filter(task => task.status === 'todo')
                    .map((task) => (
                      <div key={task.id} className="bg-bg rounded-lg p-3">
                        <h4 className="font-medium text-textPrimary mb-1">{task.title}</h4>
                        <p className="text-sm text-textSecondary mb-3 line-clamp-2">{task.description}</p>
                        <div className="flex justify-between items-center text-xs text-textSecondary">
                          {task.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          {task.assignedTo && (
                            <span className="flex items-center gap-1">
                              <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">
                                  {projectMembers.find(m => m.userId === task.assignedTo)?.username.slice(0, 1) || 'U'}
                                </span>
                              </div>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  
                  {projectTasks.filter(task => task.status === 'todo').length === 0 && (
                    <div className="text-center py-4 text-sm text-textSecondary">
                      No tasks to do
                    </div>
                  )}
                </div>
              </div>
              
              {/* In Progress */}
              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-sm font-medium text-textSecondary mb-3 px-2">In Progress</h3>
                <div className="space-y-3">
                  {projectTasks
                    .filter(task => task.status === 'in_progress')
                    .map((task) => (
                      <div key={task.id} className="bg-bg rounded-lg p-3">
                        <h4 className="font-medium text-textPrimary mb-1">{task.title}</h4>
                        <p className="text-sm text-textSecondary mb-3 line-clamp-2">{task.description}</p>
                        <div className="flex justify-between items-center text-xs text-textSecondary">
                          {task.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          )}
                          {task.assignedTo && (
                            <span className="flex items-center gap-1">
                              <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">
                                  {projectMembers.find(m => m.userId === task.assignedTo)?.username.slice(0, 1) || 'U'}
                                </span>
                              </div>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  
                  {projectTasks.filter(task => task.status === 'in_progress').length === 0 && (
                    <div className="text-center py-4 text-sm text-textSecondary">
                      No tasks in progress
                    </div>
                  )}
                </div>
              </div>
              
              {/* Completed */}
              <div className="bg-surface rounded-lg p-4">
                <h3 className="text-sm font-medium text-textSecondary mb-3 px-2">Completed</h3>
                <div className="space-y-3">
                  {projectTasks
                    .filter(task => task.status === 'completed')
                    .map((task) => (
                      <div key={task.id} className="bg-bg rounded-lg p-3">
                        <h4 className="font-medium text-textPrimary mb-1">{task.title}</h4>
                        <p className="text-sm text-textSecondary mb-3 line-clamp-2">{task.description}</p>
                        <div className="flex justify-between items-center text-xs text-textSecondary">
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            Completed
                          </span>
                          {task.assignedTo && (
                            <span className="flex items-center gap-1">
                              <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">
                                  {projectMembers.find(m => m.userId === task.assignedTo)?.username.slice(0, 1) || 'U'}
                                </span>
                              </div>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  
                  {projectTasks.filter(task => task.status === 'completed').length === 0 && (
                    <div className="text-center py-4 text-sm text-textSecondary">
                      No completed tasks
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'resources' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-textPrimary">Resources</h2>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Resource
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projectResources.map((resource) => (
                <div key={resource.id} className="bg-surface rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      {resource.type === 'link' ? (
                        <Link className="w-5 h-5 text-primary" />
                      ) : resource.type === 'file' ? (
                        <FileText className="w-5 h-5 text-primary" />
                      ) : (
                        <FileText className="w-5 h-5 text-primary" />
                      )}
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
                    
                    <div className="flex gap-2 ml-auto">
                      <button className="text-textSecondary hover:text-textPrimary">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-textSecondary hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {projectResources.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-6 h-6 text-textSecondary" />
                  </div>
                  <h3 className="text-lg font-medium text-textPrimary mb-2">
                    No resources yet
                  </h3>
                  <p className="text-textSecondary mb-4">
                    Add resources like links, files, or notes to help your team
                  </p>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Resource
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'members' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-textPrimary">Members</h2>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Invite Member
              </Button>
            </div>
            
            <div className="bg-surface rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-bg">
                    <th className="text-left p-4 text-textSecondary font-medium">User</th>
                    <th className="text-left p-4 text-textSecondary font-medium">Role</th>
                    <th className="text-left p-4 text-textSecondary font-medium">Joined</th>
                    <th className="text-right p-4 text-textSecondary font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projectMembers.map((member) => (
                    <tr key={member.id} className="border-b border-bg">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-sm">
                              {member.username.slice(0, 1)}
                            </span>
                          </div>
                          <span className="text-textPrimary">{member.username}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="capitalize text-textPrimary">{member.role}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-textSecondary">
                          {new Date(member.joinedAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-textSecondary hover:text-textPrimary">
                          <Edit className="w-4 h-4 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {projectMembers.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-textSecondary">No members yet</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6">
      {selectedProject ? renderProjectDetails() : renderProjectList()}
    </div>
  );
};

