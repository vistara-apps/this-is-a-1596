import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabase';

// Project types
export interface Project {
  id: string;
  name: string;
  description: string;
  communityId: string;
  createdBy: string;
  createdAt: string;
  status: 'planning' | 'in_progress' | 'completed';
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: 'owner' | 'contributor' | 'viewer';
  username: string;
  avatar?: string;
  joinedAt: string;
}

export interface ProjectTask {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'completed';
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  dueDate?: string;
}

export interface ProjectResource {
  id: string;
  projectId: string;
  title: string;
  description: string;
  type: 'link' | 'file' | 'note';
  url?: string;
  content?: string;
  createdBy: string;
  createdAt: string;
}

// Context type
interface ProjectContextType {
  projects: Project[];
  userProjects: Project[];
  selectedProject: Project | null;
  projectMembers: ProjectMember[];
  projectTasks: ProjectTask[];
  projectResources: ProjectResource[];
  isLoading: boolean;
  error: Error | null;
  setSelectedProject: (project: Project | null) => void;
  createProject: (data: {
    name: string;
    description: string;
    communityId: string;
  }) => Promise<Project>;
  updateProject: (id: string, data: Partial<Project>) => Promise<Project>;
  deleteProject: (id: string) => Promise<void>;
  joinProject: (projectId: string) => Promise<void>;
  leaveProject: (projectId: string) => Promise<void>;
  createTask: (data: {
    projectId: string;
    title: string;
    description: string;
    assignedTo?: string;
    dueDate?: string;
  }) => Promise<ProjectTask>;
  updateTask: (id: string, data: Partial<ProjectTask>) => Promise<ProjectTask>;
  deleteTask: (id: string) => Promise<void>;
  createResource: (data: {
    projectId: string;
    title: string;
    description: string;
    type: 'link' | 'file' | 'note';
    url?: string;
    content?: string;
  }) => Promise<ProjectResource>;
  updateResource: (id: string, data: Partial<ProjectResource>) => Promise<ProjectResource>;
  deleteResource: (id: string) => Promise<void>;
  fetchProjectsByUser: () => Promise<void>;
  fetchProjectsByCommunity: (communityId: string) => Promise<void>;
  fetchProjectMembers: (projectId: string) => Promise<void>;
  fetchProjectTasks: (projectId: string) => Promise<void>;
  fetchProjectResources: (projectId: string) => Promise<void>;
}

// Create context
const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

// Hook to use the context
export const useProject = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

// Provider component
interface ProjectProviderProps {
  children: ReactNode;
}

export const ProjectProvider: React.FC<ProjectProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [userProjects, setUserProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectMembers, setProjectMembers] = useState<ProjectMember[]>([]);
  const [projectTasks, setProjectTasks] = useState<ProjectTask[]>([]);
  const [projectResources, setProjectResources] = useState<ProjectResource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  // Fetch user's projects on user change
  useEffect(() => {
    if (user) {
      fetchProjectsByUser();
    } else {
      setUserProjects([]);
    }
  }, [user]);

  // Fetch project details when a project is selected
  useEffect(() => {
    if (selectedProject) {
      fetchProjectMembers(selectedProject.id);
      fetchProjectTasks(selectedProject.id);
      fetchProjectResources(selectedProject.id);
    } else {
      setProjectMembers([]);
      setProjectTasks([]);
      setProjectResources([]);
    }
  }, [selectedProject]);

  // Fetch projects by user
  const fetchProjectsByUser = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      setError(null);

      // Get projects where user is a member
      const { data: memberData, error: memberError } = await supabase
        .from('project_members')
        .select(`
          projects:project_id (*)
        `)
        .eq('user_id', user.userId);

      if (memberError) throw memberError;

      // Format the projects
      const formattedProjects: Project[] = memberData.map(item => ({
        id: item.projects.id,
        name: item.projects.name,
        description: item.projects.description,
        communityId: item.projects.community_id,
        createdBy: item.projects.created_by,
        createdAt: item.projects.created_at,
        status: item.projects.status
      }));

      setUserProjects(formattedProjects);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch user projects'));
      console.error('Error fetching user projects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch projects by community
  const fetchProjectsByCommunity = async (communityId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: projectError } = await supabase
        .from('projects')
        .select('*')
        .eq('community_id', communityId);

      if (projectError) throw projectError;

      // Format the projects
      const formattedProjects: Project[] = data.map(item => ({
        id: item.id,
        name: item.name,
        description: item.description,
        communityId: item.community_id,
        createdBy: item.created_by,
        createdAt: item.created_at,
        status: item.status
      }));

      setProjects(formattedProjects);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch community projects'));
      console.error('Error fetching community projects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch project members
  const fetchProjectMembers = async (projectId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: memberError } = await supabase
        .from('project_members')
        .select(`
          *,
          users:user_id (username, avatar)
        `)
        .eq('project_id', projectId);

      if (memberError) throw memberError;

      // Format the members
      const formattedMembers: ProjectMember[] = data.map(item => ({
        id: item.id,
        projectId: item.project_id,
        userId: item.user_id,
        role: item.role,
        username: item.users.username,
        avatar: item.users.avatar,
        joinedAt: item.joined_at
      }));

      setProjectMembers(formattedMembers);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch project members'));
      console.error('Error fetching project members:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch project tasks
  const fetchProjectTasks = async (projectId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: taskError } = await supabase
        .from('project_tasks')
        .select('*')
        .eq('project_id', projectId);

      if (taskError) throw taskError;

      // Format the tasks
      const formattedTasks: ProjectTask[] = data.map(item => ({
        id: item.id,
        projectId: item.project_id,
        title: item.title,
        description: item.description,
        status: item.status,
        assignedTo: item.assigned_to,
        createdBy: item.created_by,
        createdAt: item.created_at,
        dueDate: item.due_date
      }));

      setProjectTasks(formattedTasks);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch project tasks'));
      console.error('Error fetching project tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch project resources
  const fetchProjectResources = async (projectId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error: resourceError } = await supabase
        .from('project_resources')
        .select('*')
        .eq('project_id', projectId);

      if (resourceError) throw resourceError;

      // Format the resources
      const formattedResources: ProjectResource[] = data.map(item => ({
        id: item.id,
        projectId: item.project_id,
        title: item.title,
        description: item.description,
        type: item.type,
        url: item.url,
        content: item.content,
        createdBy: item.created_by,
        createdAt: item.created_at
      }));

      setProjectResources(formattedResources);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch project resources'));
      console.error('Error fetching project resources:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Create a new project
  const createProject = async (data: {
    name: string;
    description: string;
    communityId: string;
  }): Promise<Project> => {
    if (!user) {
      throw new Error('User must be logged in to create a project');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Create the project
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .insert({
          name: data.name,
          description: data.description,
          community_id: data.communityId,
          created_by: user.userId,
          status: 'planning'
        })
        .select()
        .single();

      if (projectError) throw projectError;

      // Add the creator as a project member with owner role
      const { error: memberError } = await supabase
        .from('project_members')
        .insert({
          project_id: projectData.id,
          user_id: user.userId,
          role: 'owner'
        });

      if (memberError) throw memberError;

      // Format the project
      const formattedProject: Project = {
        id: projectData.id,
        name: projectData.name,
        description: projectData.description,
        communityId: projectData.community_id,
        createdBy: projectData.created_by,
        createdAt: projectData.created_at,
        status: projectData.status
      };

      // Update the projects state
      setProjects(prev => [formattedProject, ...prev]);
      setUserProjects(prev => [formattedProject, ...prev]);

      return formattedProject;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create project'));
      console.error('Error creating project:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Update a project
  const updateProject = async (id: string, data: Partial<Project>): Promise<Project> => {
    if (!user) {
      throw new Error('User must be logged in to update a project');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Prepare the update data
      const updateData: any = {};
      if (data.name) updateData.name = data.name;
      if (data.description) updateData.description = data.description;
      if (data.status) updateData.status = data.status;

      // Update the project
      const { data: projectData, error: projectError } = await supabase
        .from('projects')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (projectError) throw projectError;

      // Format the project
      const formattedProject: Project = {
        id: projectData.id,
        name: projectData.name,
        description: projectData.description,
        communityId: projectData.community_id,
        createdBy: projectData.created_by,
        createdAt: projectData.created_at,
        status: projectData.status
      };

      // Update the projects state
      setProjects(prev => prev.map(p => p.id === id ? formattedProject : p));
      setUserProjects(prev => prev.map(p => p.id === id ? formattedProject : p));

      // Update the selected project if it's the one being updated
      if (selectedProject?.id === id) {
        setSelectedProject(formattedProject);
      }

      return formattedProject;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update project'));
      console.error('Error updating project:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a project
  const deleteProject = async (id: string): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to delete a project');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Delete the project
      const { error: projectError } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (projectError) throw projectError;

      // Update the projects state
      setProjects(prev => prev.filter(p => p.id !== id));
      setUserProjects(prev => prev.filter(p => p.id !== id));

      // Clear the selected project if it's the one being deleted
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete project'));
      console.error('Error deleting project:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Join a project
  const joinProject = async (projectId: string): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to join a project');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Add the user as a project member with contributor role
      const { error: memberError } = await supabase
        .from('project_members')
        .insert({
          project_id: projectId,
          user_id: user.userId,
          role: 'contributor'
        });

      if (memberError) throw memberError;

      // Refresh the user's projects
      await fetchProjectsByUser();
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to join project'));
      console.error('Error joining project:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Leave a project
  const leaveProject = async (projectId: string): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to leave a project');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Remove the user from the project members
      const { error: memberError } = await supabase
        .from('project_members')
        .delete()
        .eq('project_id', projectId)
        .eq('user_id', user.userId);

      if (memberError) throw memberError;

      // Refresh the user's projects
      await fetchProjectsByUser();

      // Clear the selected project if it's the one being left
      if (selectedProject?.id === projectId) {
        setSelectedProject(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to leave project'));
      console.error('Error leaving project:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Create a task
  const createTask = async (data: {
    projectId: string;
    title: string;
    description: string;
    assignedTo?: string;
    dueDate?: string;
  }): Promise<ProjectTask> => {
    if (!user) {
      throw new Error('User must be logged in to create a task');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Create the task
      const { data: taskData, error: taskError } = await supabase
        .from('project_tasks')
        .insert({
          project_id: data.projectId,
          title: data.title,
          description: data.description,
          status: 'todo',
          assigned_to: data.assignedTo,
          created_by: user.userId,
          due_date: data.dueDate
        })
        .select()
        .single();

      if (taskError) throw taskError;

      // Format the task
      const formattedTask: ProjectTask = {
        id: taskData.id,
        projectId: taskData.project_id,
        title: taskData.title,
        description: taskData.description,
        status: taskData.status,
        assignedTo: taskData.assigned_to,
        createdBy: taskData.created_by,
        createdAt: taskData.created_at,
        dueDate: taskData.due_date
      };

      // Update the tasks state
      setProjectTasks(prev => [...prev, formattedTask]);

      return formattedTask;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create task'));
      console.error('Error creating task:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Update a task
  const updateTask = async (id: string, data: Partial<ProjectTask>): Promise<ProjectTask> => {
    if (!user) {
      throw new Error('User must be logged in to update a task');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Prepare the update data
      const updateData: any = {};
      if (data.title) updateData.title = data.title;
      if (data.description) updateData.description = data.description;
      if (data.status) updateData.status = data.status;
      if (data.assignedTo !== undefined) updateData.assigned_to = data.assignedTo;
      if (data.dueDate !== undefined) updateData.due_date = data.dueDate;

      // Update the task
      const { data: taskData, error: taskError } = await supabase
        .from('project_tasks')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (taskError) throw taskError;

      // Format the task
      const formattedTask: ProjectTask = {
        id: taskData.id,
        projectId: taskData.project_id,
        title: taskData.title,
        description: taskData.description,
        status: taskData.status,
        assignedTo: taskData.assigned_to,
        createdBy: taskData.created_by,
        createdAt: taskData.created_at,
        dueDate: taskData.due_date
      };

      // Update the tasks state
      setProjectTasks(prev => prev.map(t => t.id === id ? formattedTask : t));

      return formattedTask;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update task'));
      console.error('Error updating task:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a task
  const deleteTask = async (id: string): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to delete a task');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Delete the task
      const { error: taskError } = await supabase
        .from('project_tasks')
        .delete()
        .eq('id', id);

      if (taskError) throw taskError;

      // Update the tasks state
      setProjectTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete task'));
      console.error('Error deleting task:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Create a resource
  const createResource = async (data: {
    projectId: string;
    title: string;
    description: string;
    type: 'link' | 'file' | 'note';
    url?: string;
    content?: string;
  }): Promise<ProjectResource> => {
    if (!user) {
      throw new Error('User must be logged in to create a resource');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Create the resource
      const { data: resourceData, error: resourceError } = await supabase
        .from('project_resources')
        .insert({
          project_id: data.projectId,
          title: data.title,
          description: data.description,
          type: data.type,
          url: data.url,
          content: data.content,
          created_by: user.userId
        })
        .select()
        .single();

      if (resourceError) throw resourceError;

      // Format the resource
      const formattedResource: ProjectResource = {
        id: resourceData.id,
        projectId: resourceData.project_id,
        title: resourceData.title,
        description: resourceData.description,
        type: resourceData.type,
        url: resourceData.url,
        content: resourceData.content,
        createdBy: resourceData.created_by,
        createdAt: resourceData.created_at
      };

      // Update the resources state
      setProjectResources(prev => [...prev, formattedResource]);

      return formattedResource;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to create resource'));
      console.error('Error creating resource:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Update a resource
  const updateResource = async (id: string, data: Partial<ProjectResource>): Promise<ProjectResource> => {
    if (!user) {
      throw new Error('User must be logged in to update a resource');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Prepare the update data
      const updateData: any = {};
      if (data.title) updateData.title = data.title;
      if (data.description) updateData.description = data.description;
      if (data.type) updateData.type = data.type;
      if (data.url !== undefined) updateData.url = data.url;
      if (data.content !== undefined) updateData.content = data.content;

      // Update the resource
      const { data: resourceData, error: resourceError } = await supabase
        .from('project_resources')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (resourceError) throw resourceError;

      // Format the resource
      const formattedResource: ProjectResource = {
        id: resourceData.id,
        projectId: resourceData.project_id,
        title: resourceData.title,
        description: resourceData.description,
        type: resourceData.type,
        url: resourceData.url,
        content: resourceData.content,
        createdBy: resourceData.created_by,
        createdAt: resourceData.created_at
      };

      // Update the resources state
      setProjectResources(prev => prev.map(r => r.id === id ? formattedResource : r));

      return formattedResource;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update resource'));
      console.error('Error updating resource:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a resource
  const deleteResource = async (id: string): Promise<void> => {
    if (!user) {
      throw new Error('User must be logged in to delete a resource');
    }

    try {
      setIsLoading(true);
      setError(null);

      // Delete the resource
      const { error: resourceError } = await supabase
        .from('project_resources')
        .delete()
        .eq('id', id);

      if (resourceError) throw resourceError;

      // Update the resources state
      setProjectResources(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to delete resource'));
      console.error('Error deleting resource:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        userProjects,
        selectedProject,
        projectMembers,
        projectTasks,
        projectResources,
        isLoading,
        error,
        setSelectedProject,
        createProject,
        updateProject,
        deleteProject,
        joinProject,
        leaveProject,
        createTask,
        updateTask,
        deleteTask,
        createResource,
        updateResource,
        deleteResource,
        fetchProjectsByUser,
        fetchProjectsByCommunity,
        fetchProjectMembers,
        fetchProjectTasks,
        fetchProjectResources
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

