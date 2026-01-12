// Helper utilities for ChatGPT Clone

/**
 * Format a timestamp to a readable string
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} Formatted date string
 */
export const formatTimestamp = (timestamp) => {
 const date = new Date(timestamp);
 const now = new Date();
 const diffMs = now - date;
 const diffMins = Math.floor(diffMs / 60000);
 const diffHours = Math.floor(diffMins / 60);
 const diffDays = Math.floor(diffHours / 24);

 if (diffMins < 1) return 'Just now';
 if (diffMins < 60) return `${diffMins}m ago`;
 if (diffHours < 24) return `${diffHours}h ago`;
 if (diffDays < 7) return `${diffDays}d ago`;

 return date.toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
 });
};

/**
 * Truncate text to a maximum length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
 if (!text) return '';
 if (text.length <= maxLength) return text;
 return text.substring(0, maxLength).trim() + '...';
};

/**
 * Generate a greeting based on time of day
 * @param {string} name - User's name
 * @returns {string} Greeting message
 */
export const getGreeting = (name) => {
 const hour = new Date().getHours();
 let greeting = 'Hello';

 if (hour >= 5 && hour < 12) {
  greeting = 'Good morning';
 } else if (hour >= 12 && hour < 17) {
  greeting = 'Good afternoon';
 } else if (hour >= 17 && hour < 21) {
  greeting = 'Good evening';
 } else {
  greeting = 'Good night';
 }

 return name ? `${greeting}, ${name}!` : `${greeting}!`;
};

/**
 * Generate suggestion chips based on common queries
 * @returns {Array} Array of suggestion objects
 */
export const getSuggestionChips = () => [
 { id: '1', text: 'What is a wild animal?', icon: 'paw' },
 { id: '2', text: 'Give an example for UI', icon: 'monitor' },
 { id: '3', text: 'Meaning of white rose', icon: 'flower' },
 { id: '4', text: 'Illustrator', icon: 'palette' },
 { id: '5', text: 'UI/UX', icon: 'cellphone' },
 { id: '6', text: 'Sport', icon: 'basketball' },
 { id: '7', text: 'What is React?', icon: 'react' },
 { id: '8', text: 'Graphics Design', icon: 'brush' },
];

/**
 * Get avatar initials from name
 * @param {string} name - User's name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
 if (!name) return '?';
 const words = name.trim().split(' ');
 if (words.length === 1) {
  return words[0].substring(0, 2).toUpperCase();
 }
 return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

/**
 * Generate a random pastel color
 * @returns {string} Hex color code
 */
export const getRandomPastelColor = () => {
 const colors = [
  '#FFB5C5', // Pink
  '#B8A9FF', // Purple
  '#A8E6CF', // Mint
  '#FFE4B5', // Peach
  '#B5D8FF', // Sky blue
  '#FFD1B5', // Coral
 ];
 return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
 let timeout;
 return (...args) => {
  clearTimeout(timeout);
  timeout = setTimeout(() => func.apply(this, args), wait);
 };
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const isValidEmail = (email) => {
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result with isValid and message
 */
export const validatePassword = (password) => {
 if (!password || password.length < 6) {
  return { isValid: false, message: 'Password must be at least 6 characters' };
 }
 return { isValid: true, message: '' };
};

export default {
 formatTimestamp,
 truncateText,
 getGreeting,
 getSuggestionChips,
 getInitials,
 getRandomPastelColor,
 debounce,
 isValidEmail,
 validatePassword,
};
