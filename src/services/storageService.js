// Storage Service for ChatGPT Clone
// Handles local data persistence using AsyncStorage

import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
 USER: '@chatgpt_user',
 CHATS: '@chatgpt_chats',
 SETTINGS: '@chatgpt_settings',
 AUTH_TOKEN: '@chatgpt_auth_token',
};

// ============== User Authentication ==============

/**
 * Save user data to storage
 * @param {Object} user - User object with id, name, email, avatar
 */
export const saveUser = async (user) => {
 try {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
 } catch (error) {
  console.error('Error saving user:', error);
  throw error;
 }
};

/**
 * Get current user from storage
 * @returns {Promise<Object|null>} - User object or null
 */
export const getUser = async () => {
 try {
  const user = await AsyncStorage.getItem(KEYS.USER);
  return user ? JSON.parse(user) : null;
 } catch (error) {
  console.error('Error getting user:', error);
  return null;
 }
};

/**
 * Remove user data (logout)
 */
export const removeUser = async () => {
 try {
  await AsyncStorage.removeItem(KEYS.USER);
  await AsyncStorage.removeItem(KEYS.AUTH_TOKEN);
 } catch (error) {
  console.error('Error removing user:', error);
  throw error;
 }
};

// ============== Chat History ==============

/**
 * Save all chats to storage
 * @param {Array} chats - Array of chat objects
 */
export const saveChats = async (chats) => {
 try {
  await AsyncStorage.setItem(KEYS.CHATS, JSON.stringify(chats));
 } catch (error) {
  console.error('Error saving chats:', error);
  throw error;
 }
};

/**
 * Get all chats from storage
 * @returns {Promise<Array>} - Array of chat objects
 */
export const getChats = async () => {
 try {
  const chats = await AsyncStorage.getItem(KEYS.CHATS);
  return chats ? JSON.parse(chats) : [];
 } catch (error) {
  console.error('Error getting chats:', error);
  return [];
 }
};

/**
 * Add a new chat
 * @param {Object} chat - Chat object with id, title, messages, createdAt
 */
export const addChat = async (chat) => {
 try {
  const chats = await getChats();
  chats.unshift(chat); // Add to beginning
  await saveChats(chats);
  return chats;
 } catch (error) {
  console.error('Error adding chat:', error);
  throw error;
 }
};

/**
 * Update an existing chat
 * @param {string} chatId - Chat ID to update
 * @param {Object} updates - Fields to update
 */
export const updateChat = async (chatId, updates) => {
 try {
  const chats = await getChats();
  const index = chats.findIndex(c => c.id === chatId);
  if (index !== -1) {
   chats[index] = { ...chats[index], ...updates };
   await saveChats(chats);
  }
  return chats;
 } catch (error) {
  console.error('Error updating chat:', error);
  throw error;
 }
};

/**
 * Delete a chat
 * @param {string} chatId - Chat ID to delete
 */
export const deleteChat = async (chatId) => {
 try {
  const chats = await getChats();
  const filtered = chats.filter(c => c.id !== chatId);
  await saveChats(filtered);
  return filtered;
 } catch (error) {
  console.error('Error deleting chat:', error);
  throw error;
 }
};

/**
 * Get a single chat by ID
 * @param {string} chatId - Chat ID
 * @returns {Promise<Object|null>} - Chat object or null
 */
export const getChatById = async (chatId) => {
 try {
  const chats = await getChats();
  return chats.find(c => c.id === chatId) || null;
 } catch (error) {
  console.error('Error getting chat:', error);
  return null;
 }
};

// ============== Settings ==============

/**
 * Save app settings
 * @param {Object} settings - Settings object
 */
export const saveSettings = async (settings) => {
 try {
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
 } catch (error) {
  console.error('Error saving settings:', error);
  throw error;
 }
};

/**
 * Get app settings
 * @returns {Promise<Object>} - Settings object with defaults
 */
export const getSettings = async () => {
 try {
  const settings = await AsyncStorage.getItem(KEYS.SETTINGS);
  const defaults = {
   theme: 'light',
   notifications: true,
   hapticFeedback: true,
  };
  return settings ? { ...defaults, ...JSON.parse(settings) } : defaults;
 } catch (error) {
  console.error('Error getting settings:', error);
  return { theme: 'light', notifications: true, hapticFeedback: true };
 }
};

// ============== Utility Functions ==============

/**
 * Clear all app data
 */
export const clearAllData = async () => {
 try {
  await AsyncStorage.multiRemove([
   KEYS.USER,
   KEYS.CHATS,
   KEYS.SETTINGS,
   KEYS.AUTH_TOKEN,
  ]);
 } catch (error) {
  console.error('Error clearing data:', error);
  throw error;
 }
};

export default {
 saveUser,
 getUser,
 removeUser,
 saveChats,
 getChats,
 addChat,
 updateChat,
 deleteChat,
 getChatById,
 saveSettings,
 getSettings,
 clearAllData,
};
