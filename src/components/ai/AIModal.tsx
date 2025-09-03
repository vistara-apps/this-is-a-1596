import React, { useEffect } from 'react';
import { X, Send, Lightbulb, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAI } from '../../hooks/useAI';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscription } from '../../hooks/useSubscription';
import { AIMessage } from '../../types';
import { AIMessageBubble } from './AIMessageBubble';

interface AIModalProps {
  isOpen: boolean;
  onClose: () => void;
  variant: 'ideaGen' | 'validation';
}

export const AIModal: React.FC<AIModalProps> = ({ isOpen, onClose, variant }) => {
  const { user } = useAuth();
  const { canAccess } = useSubscription();
  const { messages, isLoading, error, sendMessage, clearConversation } = useAI(variant);
  const [inputValue, setInputValue] = React.useState('');
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  // Check if advanced AI features are available based on subscription
  const canUseAdvancedAI = canAccess('advanced_ai');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl w-full max-w-2xl h-[80vh] flex flex-col shadow-card">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-bg">
          <div className="flex items-center gap-2">
            {variant === 'ideaGen' ? (
              <>
                <Lightbulb className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-textPrimary">AI Idea Generator</h2>
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-textPrimary">AI Idea Validator</h2>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={clearConversation}
            >
              Clear
            </Button>
            <button
              onClick={onClose}
              className="text-textSecondary hover:text-textPrimary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <AIMessageBubble key={message.id} message={message} />
          ))}
          
          {isLoading && (
            <div className="flex justify-center py-2">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
          )}
          
          {error && (
            <div className="bg-red-500/10 text-red-500 p-3 rounded-lg">
              Error: {error.message}
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        {!canUseAdvancedAI && messages.length > 2 ? (
          <div className="p-4 border-t border-bg bg-bg">
            <div className="text-center">
              <p className="text-textSecondary mb-2">
                You've reached the limit for the free plan
              </p>
              <Button>
                Upgrade to Pro
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 border-t border-bg">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={variant === 'ideaGen' 
                  ? "Describe your interests or the problem you want to solve..." 
                  : "Describe your startup idea for validation..."}
                className="flex-1 bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading || !inputValue.trim()}>
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

