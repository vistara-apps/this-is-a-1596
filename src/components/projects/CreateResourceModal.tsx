import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/Button';

interface CreateResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    type: 'link' | 'file' | 'note';
    url?: string;
    content?: string;
  }) => Promise<void>;
}

export const CreateResourceModal: React.FC<CreateResourceModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'link' as 'link' | 'file' | 'note',
    url: '',
    content: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await onSubmit({
        title: formData.title,
        description: formData.description,
        type: formData.type,
        url: formData.type === 'link' ? formData.url : undefined,
        content: formData.type === 'note' ? formData.content : undefined
      });
      
      // Reset form and close modal
      setFormData({
        title: '',
        description: '',
        type: 'link',
        url: '',
        content: ''
      });
      onClose();
    } catch (error) {
      console.error('Error creating resource:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl w-full max-w-md p-6 shadow-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-textPrimary">
            Add Resource
          </h2>
          <button
            onClick={onClose}
            className="text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary min-h-[80px]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Resource Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                type: e.target.value as 'link' | 'file' | 'note' 
              }))}
              className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="link">Link</option>
              <option value="file">File</option>
              <option value="note">Note</option>
            </select>
          </div>

          {formData.type === 'link' && (
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                URL
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
                placeholder="https://example.com"
              />
            </div>
          )}

          {formData.type === 'note' && (
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Content
              </label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px]"
                required
                placeholder="Write your note here..."
              />
            </div>
          )}

          {formData.type === 'file' && (
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                File Upload
              </label>
              <div className="bg-bg text-textPrimary px-4 py-3 rounded-lg border border-dashed border-textSecondary text-center">
                <p className="text-textSecondary mb-2">
                  File upload is not available in this demo
                </p>
                <p className="text-xs text-textSecondary">
                  In a real app, this would allow file uploads
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-3 justify-end">
            <Button
              variant="ghost"
              onClick={onClose}
              type="button"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isLoading || (formData.type === 'link' && !formData.url) || (formData.type === 'note' && !formData.content)}
            >
              {isLoading ? 'Adding...' : 'Add Resource'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

