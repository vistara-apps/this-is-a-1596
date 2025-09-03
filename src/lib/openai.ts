import OpenAI from 'openai';
import { AIMessage } from '../types';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key',
  dangerouslyAllowBrowser: true // For client-side usage (in production, use a backend proxy)
});

// Prompt templates
const IDEA_GENERATION_SYSTEM_PROMPT = `You are an AI startup idea generator and advisor for students. 
Your goal is to help students brainstorm innovative AI-driven business ideas based on their interests, 
skills, and the problems they want to solve. Be creative, specific, and provide actionable insights.

For each idea you suggest:
1. Provide a clear name and concept
2. Explain the problem it solves
3. Describe the target audience
4. Outline the core AI technology that would power it
5. Suggest a simple MVP approach

Keep your responses concise, practical, and tailored to student entrepreneurs.`;

const IDEA_VALIDATION_SYSTEM_PROMPT = `You are an AI startup idea validator for students.
Your goal is to provide constructive feedback on AI business ideas, highlighting strengths, 
weaknesses, and potential improvements. Be honest but encouraging.

For each idea you analyze, provide:
1. Market opportunity assessment
2. Technical feasibility analysis
3. Competitive landscape overview
4. Potential challenges and risks
5. Suggestions for improvement or pivoting
6. Next steps for validation

Keep your responses balanced, actionable, and focused on helping students refine their ideas.`;

/**
 * Generate AI startup ideas based on user input
 */
export async function generateStartupIdeas(userPrompt: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: IDEA_GENERATION_SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return response.choices[0]?.message?.content || 'Sorry, I couldn\'t generate any ideas at the moment.';
  } catch (error) {
    console.error('Error generating startup ideas:', error);
    throw new Error('Failed to generate startup ideas');
  }
}

/**
 * Validate an AI startup idea
 */
export async function validateStartupIdea(ideaDescription: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: IDEA_VALIDATION_SYSTEM_PROMPT },
        { role: 'user', content: ideaDescription }
      ],
      temperature: 0.5,
      max_tokens: 1000
    });

    return response.choices[0]?.message?.content || 'Sorry, I couldn\'t validate your idea at the moment.';
  } catch (error) {
    console.error('Error validating startup idea:', error);
    throw new Error('Failed to validate startup idea');
  }
}

/**
 * Continue an AI conversation
 */
export async function continueConversation(
  messages: AIMessage[],
  variant: 'ideaGen' | 'validation'
): Promise<string> {
  try {
    const systemPrompt = variant === 'ideaGen' 
      ? IDEA_GENERATION_SYSTEM_PROMPT 
      : IDEA_VALIDATION_SYSTEM_PROMPT;
    
    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content
      }))
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: formattedMessages as any,
      temperature: variant === 'ideaGen' ? 0.7 : 0.5,
      max_tokens: 1000
    });

    return response.choices[0]?.message?.content || 'Sorry, I couldn\'t generate a response at the moment.';
  } catch (error) {
    console.error('Error continuing conversation:', error);
    throw new Error('Failed to continue conversation');
  }
}

/**
 * Save AI conversation to database
 */
export async function saveAIConversation(
  userId: string,
  title: string,
  messages: AIMessage[]
): Promise<string> {
  // This would typically call a backend API to save the conversation
  // For now, we'll just return a mock ID
  console.log('Saving conversation:', { userId, title, messages });
  return `conversation-${Date.now()}`;
}

/**
 * Get AI conversation history
 */
export async function getAIConversationHistory(userId: string): Promise<{
  id: string;
  title: string;
  lastMessage: string;
  updatedAt: string;
}[]> {
  // This would typically call a backend API to get conversation history
  // For now, we'll just return mock data
  return [
    {
      id: 'conversation-1',
      title: 'AI-Powered Personal Finance App',
      lastMessage: 'That sounds like a great approach for your MVP!',
      updatedAt: new Date().toISOString()
    },
    {
      id: 'conversation-2',
      title: 'EdTech Platform for Coding',
      lastMessage: 'Consider focusing on a specific programming language to start.',
      updatedAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
    }
  ];
}

