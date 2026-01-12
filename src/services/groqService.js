// Groq AI Service for ChatGPT Clone
// Handles all AI chat completions using Groq SDK

import Groq from 'groq-sdk';

// Initialize Groq client
// Note: Replace with your actual API key or use environment variable
const GROQ_API_KEY = ''

const groq = new Groq({
 apiKey: GROQ_API_KEY,
 dangerouslyAllowBrowser: true, // Required for React Native
});

// System prompt for ChatGPT-like behavior
const SYSTEM_PROMPT = `You are ChatIQ, a helpful, intelligent AI assistant. You provide clear, accurate, and thoughtful responses to user questions. You are:
- Friendly and professional
- Concise but thorough when needed
- Honest about limitations
- Good at breaking down complex topics
- Skilled at providing examples and explanations

Format your responses with proper paragraphs and bullet points when helpful.`;

/**
 * Send a message to Groq AI and get a response
 * @param {Array} messages - Array of message objects with role and content
 * @returns {Promise<string>} - AI response text
 */
export const sendMessage = async (messages) => {
 try {
  const formattedMessages = [
   { role: 'system', content: SYSTEM_PROMPT },
   ...messages.map(msg => ({
    role: msg.role,
    content: msg.content,
   })),
  ];

  const completion = await groq.chat.completions.create({
   messages: formattedMessages,
   model: 'llama-3.3-70b-versatile',
   temperature: 0.7,
   max_tokens: 2048,
   top_p: 0.9,
  });

  return completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';
 } catch (error) {
  console.error('Groq API Error:', error);
  throw new Error('Failed to get AI response. Please check your API key and try again.');
 }
};

/**
 * Stream a message response from Groq AI
 * @param {Array} messages - Array of message objects with role and content
 * @param {Function} onChunk - Callback for each chunk of the response
 * @returns {Promise<string>} - Complete AI response text
 */
export const streamMessage = async (messages, onChunk) => {
 try {
  const formattedMessages = [
   { role: 'system', content: SYSTEM_PROMPT },
   ...messages.map(msg => ({
    role: msg.role,
    content: msg.content,
   })),
  ];

  const stream = await groq.chat.completions.create({
   messages: formattedMessages,
   model: 'llama-3.3-70b-versatile',
   temperature: 0.7,
   max_tokens: 2048,
   top_p: 0.9,
   stream: true,
  });

  let fullResponse = '';

  for await (const chunk of stream) {
   const content = chunk.choices[0]?.delta?.content || '';
   fullResponse += content;
   if (onChunk && content) {
    onChunk(content);
   }
  }

  return fullResponse || 'I apologize, but I could not generate a response.';
 } catch (error) {
  console.error('Groq Streaming Error:', error);
  throw new Error('Failed to stream AI response. Please check your API key and try again.');
 }
};

/**
 * Generate a chat title based on the first message
 * @param {string} firstMessage - The first user message in the chat
 * @returns {Promise<string>} - Generated title
 */
export const generateChatTitle = async (firstMessage) => {
 try {
  const completion = await groq.chat.completions.create({
   messages: [
    {
     role: 'system',
     content: 'Generate a very short title (max 5 words) for a chat that starts with the following message. Return only the title, nothing else.',
    },
    {
     role: 'user',
     content: firstMessage,
    },
   ],
   model: 'llama-3.3-70b-versatile',
   temperature: 0.5,
   max_tokens: 20,
  });

  return completion.choices[0]?.message?.content?.trim() || 'New Chat';
 } catch (error) {
  console.error('Title Generation Error:', error);
  return 'New Chat';
 }
};

export default {
 sendMessage,
 streamMessage,
 generateChatTitle,
};
