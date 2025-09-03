import React, { useState } from 'react';
import { Search, Loader2, BookOpen, Link, FileText } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAIResourceRecommendations } from '../../hooks/useAI';
import ReactMarkdown from 'react-markdown';

interface AIResourceRecommendationsProps {
  topic?: string;
}

export const AIResourceRecommendations: React.FC<AIResourceRecommendationsProps> = ({ topic = '' }) => {
  const [searchTopic, setSearchTopic] = useState(topic);
  const { recommendations, isLoading, error, getRecommendations } = useAIResourceRecommendations();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTopic.trim()) {
      getRecommendations(searchTopic);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6">
      <h2 className="text-lg font-medium text-textPrimary mb-4 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-primary" />
        AI Resource Recommendations
      </h2>
      
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTopic}
              onChange={(e) => setSearchTopic(e.target.value)}
              placeholder="Enter a topic (e.g., 'AI product management', 'startup funding')"
              className="w-full bg-bg text-textPrimary pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
          </div>
          <Button type="submit" disabled={isLoading || !searchTopic.trim()}>
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'Get Resources'
            )}
          </Button>
        </div>
      </form>
      
      {error && (
        <div className="bg-red-500/10 text-red-500 p-3 rounded-lg mb-4">
          Error: {error.message}
        </div>
      )}
      
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : recommendations ? (
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <ReactMarkdown>
            {recommendations}
          </ReactMarkdown>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6 text-textSecondary" />
          </div>
          <h3 className="text-lg font-medium text-textPrimary mb-2">
            Get AI-powered resource recommendations
          </h3>
          <p className="text-textSecondary mb-4">
            Enter a topic above to get personalized resources for your AI startup journey
          </p>
        </div>
      )}
    </div>
  );
};

