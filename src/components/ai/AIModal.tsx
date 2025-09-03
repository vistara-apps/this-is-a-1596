import React, { useState } from 'react';
import { clsx } from 'clsx';
import { X, Send, Bot, User, Lightbulb, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { AIMessage } from '../../types';

interface AIModalProps {
  variant?: 'ideaGen' | 'validation';
  isOpen: boolean;
  onClose: () => void;
}

export const AIModal: React.FC<AIModalProps> = ({
  variant = 'ideaGen',
  isOpen,
  onClose
}) => {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: variant === 'ideaGen' 
        ? "Hi! I'm here to help you brainstorm AI startup ideas. Tell me about your interests, background, or any problems you'd like to solve!"
        : "Hello! I can help validate your AI startup idea. Share your concept and I'll provide market insights, potential challenges, and suggestions for improvement.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: variant === 'ideaGen' 
          ? "That's a great starting point! Based on your interests, here are some AI startup ideas:\n\n1. **AI-Powered Personal Finance Coach** - Help users optimize spending and investments\n2. **Smart Study Assistant** - Personalized learning recommendations for students\n3. **AI Content Creation Tool** - Generate marketing copy and social media content\n\nWhich of these resonates with you? I can help you dive deeper into any concept!"
          : "Your idea has strong potential! Here's my analysis:\n\n**Market Opportunity**: The market you're targeting is growing rapidly\n**Competitive Advantage**: Your AI approach could differentiate you from existing solutions\n**Potential Challenges**: Consider data privacy regulations and user adoption barriers\n\n**Next Steps**: 1) Validate with potential customers 2) Build an MVP 3) Test with a small user group\n\nWould you like me to elaborate on any of these points?",
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-card">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-bg">
          <div className="flex items-center gap-3">
            {variant === 'ideaGen' ? (
              <Lightbulb className="w-6 h-6 text-accent" />
            ) : (
              <CheckCircle className="w-6 h-6 text-accent" />
            )}
            <h2 className="text-xl font-semibold text-textPrimary">
              {variant === 'ideaGen' ? 'AI Idea Generator' : 'AI Idea Validator'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={clsx(
                'flex gap-3',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div
                className={clsx(
                  'max-w-[80%] p-3 rounded-lg whitespace-pre-wrap',
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-bg text-textPrimary'
                )}
              >
                {message.content}
              </div>
              
              {message.role === 'user' && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-bg text-textPrimary p-3 rounded-lg">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-textSecondary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-textSecondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-textSecondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 sm:p-6 border-t border-bg">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={variant === 'ideaGen' ? "Describe your interests or problem areas..." : "Share your startup idea..."}
              className="flex-1 bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
            />
            <Button onClick={handleSend} disabled={isLoading || !inputValue.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};