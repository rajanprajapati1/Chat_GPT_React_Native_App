// Chat Context for ChatGPT Clone
// Manages chat state, history, and AI interactions

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as Crypto from 'expo-crypto';
import { getChats, addChat, updateChat, deleteChat as deleteStoredChat } from '../services/storageService';
import { sendMessage as sendAIMessage, generateChatTitle } from '../services/groqService';

const ChatContext = createContext(null);

export const useChat = () => {
 const context = useContext(ChatContext);
 if (!context) {
  throw new Error('useChat must be used within a ChatProvider');
 }
 return context;
};

export const ChatProvider = ({ children }) => {
 const [chats, setChats] = useState([]);
 const [currentChat, setCurrentChat] = useState(null);
 const [isLoading, setIsLoading] = useState(false);
 const [isSending, setIsSending] = useState(false);

 // Load chats on mount
 useEffect(() => {
  loadChats();
 }, []);

 const loadChats = async () => {
  try {
   setIsLoading(true);
   const savedChats = await getChats();
   setChats(savedChats);
  } catch (error) {
   console.error('Error loading chats:', error);
  } finally {
   setIsLoading(false);
  }
 };

 // Create a new chat
 const createNewChat = useCallback(async () => {
  const newChat = {
   id: Crypto.randomUUID(),
   title: 'New Chat',
   messages: [],
   createdAt: new Date().toISOString(),
   updatedAt: new Date().toISOString(),
  };

  const updatedChats = await addChat(newChat);
  setChats(updatedChats);
  setCurrentChat(newChat);
  return newChat;
 }, []);

 // Select an existing chat
 const selectChat = useCallback((chatId) => {
  const chat = chats.find(c => c.id === chatId);
  if (chat) {
   setCurrentChat(chat);
  }
  return chat;
 }, [chats]);

 // Send a message in the current chat
 const sendMessage = useCallback(async (content) => {
  if (!content.trim()) return null;

  setIsSending(true);

  try {
   let activeChat = currentChat;

   if (!activeChat) {
    activeChat = await createNewChat();
   }

   // Create user message
   const userMessage = {
    id: Crypto.randomUUID(),
    role: 'user',
    content: content.trim(),
    timestamp: new Date().toISOString(),
   };

   // Update current chat with user message
   const updatedMessages = [...activeChat.messages, userMessage];
   const updatedChat = {
    ...activeChat,
    messages: updatedMessages,
    updatedAt: new Date().toISOString(),
   };

   setCurrentChat(updatedChat);

   // Update storage
   await updateChat(activeChat.id, updatedChat);

   // Generate title if this is the first message
   let chatTitle = activeChat.title;
   if (activeChat.messages.length === 0) {
    chatTitle = await generateChatTitle(content);
    updatedChat.title = chatTitle;
   }

   // Get AI response
   const aiResponse = await sendAIMessage(updatedMessages.map(m => ({
    role: m.role,
    content: m.content,
   })));

   // Create AI message
   const aiMessage = {
    id: Crypto.randomUUID(),
    role: 'assistant',
    content: aiResponse,
    timestamp: new Date().toISOString(),
   };

   // Update chat with AI response
   const finalMessages = [...updatedMessages, aiMessage];
   const finalChat = {
    ...updatedChat,
    title: chatTitle,
    messages: finalMessages,
    updatedAt: new Date().toISOString(),
   };

   setCurrentChat(finalChat);

   // Update storage
   const finalChats = await updateChat(activeChat.id, finalChat);
   setChats(finalChats);

   return aiMessage;
  } catch (error) {
   console.error('Error sending message:', error);

   // Create error message
   if (currentChat) {
    const errorMessage = {
     id: Crypto.randomUUID(),
     role: 'assistant',
     content: 'Sorry, I encountered an error. Please check your API key and try again.',
     timestamp: new Date().toISOString(),
     isError: true,
    };

    const updatedMessages = [...currentChat.messages, errorMessage];
    const updatedChat = {
     ...currentChat,
     messages: updatedMessages,
     updatedAt: new Date().toISOString(),
    };

    setCurrentChat(updatedChat);
    await updateChat(currentChat.id, updatedChat);
   }

   throw error;
  } finally {
   setIsSending(false);
  }
 }, [currentChat, createNewChat]);

 // Delete a chat
 const deleteChat = useCallback(async (chatId) => {
  try {
   const updatedChats = await deleteStoredChat(chatId);
   setChats(updatedChats);

   if (currentChat?.id === chatId) {
    setCurrentChat(null);
   }

   return updatedChats;
  } catch (error) {
   console.error('Error deleting chat:', error);
   throw error;
  }
 }, [currentChat]);

 // Clear current chat (go back to home)
 const clearCurrentChat = useCallback(() => {
  setCurrentChat(null);
 }, []);

 const value = {
  chats,
  currentChat,
  isLoading,
  isSending,
  loadChats,
  createNewChat,
  selectChat,
  sendMessage,
  deleteChat,
  clearCurrentChat,
 };

 return (
  <ChatContext.Provider value={value}>
   {children}
  </ChatContext.Provider>
 );
};

export default ChatContext;
