import { useState, useCallback } from 'react';
import { AIMessage } from '../types';
import { generateStartupIdeas, validateStartupIdea, continueConversation } from '../lib/openai';

/**
 * Hook for AI idea generation and validation
 */
export function useAI(variant: 'ideaGen' | 'validation') {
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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  /**
   * Send a message to the AI
   */
  const sendMessage = useCallback(async (content: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Add user message to the conversation
      const userMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      // Get AI response
      let response: string;
      
      if (messages.length === 1) {
        // First message, use the specific endpoint based on variant
        if (variant === 'ideaGen') {
          response = await generateStartupIdeas(content);
        } else {
          response = await validateStartupIdea(content);
        }
      } else {
        // Continue the conversation
        response = await continueConversation(
          [...messages, userMessage],
          variant
        );
      }
      
      // Add AI response to the conversation
      const aiMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setIsLoading(false);
    }
  }, [messages, variant]);

  /**
   * Clear the conversation
   */
  const clearConversation = useCallback(() => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: variant === 'ideaGen' 
          ? "Hi! I'm here to help you brainstorm AI startup ideas. Tell me about your interests, background, or any problems you'd like to solve!"
          : "Hello! I can help validate your AI startup idea. Share your concept and I'll provide market insights, potential challenges, and suggestions for improvement.",
        timestamp: new Date().toISOString()
      }
    ]);
    setError(null);
  }, [variant]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearConversation
  };
}

/**
 * Hook for AI resource recommendations
 */
export function useAIResourceRecommendations() {
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  /**
   * Get resource recommendations
   */
  const getRecommendations = useCallback(async (topic: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // This would call the OpenAI API with a specific prompt for resource recommendations
      // For now, we'll use a mock response
      const mockResponse = `# AI ${topic} Resources for Student Entrepreneurs

## Foundational Resources

### Articles & Guides
1. **[${topic} Fundamentals](https://example.com/fundamentals)** - Example Organization
   - Comprehensive introduction to ${topic} concepts
   - Includes practical examples and case studies

2. **[Building AI Startups with ${topic}](https://example.com/startups)** - Example Blog
   - Focused on implementation strategies
   - Written by successful founders in the space

### Courses
3. **[${topic} for Entrepreneurs](https://coursera.org/example)** - Coursera
   - Comprehensive introduction to ${topic} for business applications
   - Includes practical exercises and case studies
   - Free to audit, certificate costs ~$49/month

## Practical Tools & Templates

4. **[${topic} Implementation Template](https://github.com/example/template)** - GitHub
   - Open-source starter code for ${topic} projects
   - Well-documented and easy to customize

5. **[${topic} Evaluation Framework](https://example.com/framework)** - Example Company
   - Helps assess the effectiveness of your ${topic} implementation
   - Includes benchmarks and best practices

## Advanced Resources

6. **[Advanced ${topic} Techniques](https://example.com/advanced)** - Example University
   - Cutting-edge research and applications
   - More technical but highly valuable for differentiation

7. **[${topic} Community](https://discord.gg/example)** - Discord
   - Active community of ${topic} practitioners
   - Regular events and knowledge sharing

## Suggested Learning Path

1. **Week 1-2**: Start with the foundational articles and begin the Coursera course
2. **Week 3-4**: Experiment with the implementation template
3. **Week 5-6**: Use the evaluation framework to assess your approach
4. **Week 7-8**: Explore advanced techniques and join the community

This path will give you both theoretical knowledge and practical tools to apply ${topic} to your specific AI startup project.`;
      
      setRecommendations(mockResponse);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    recommendations,
    isLoading,
    error,
    getRecommendations
  };
}

