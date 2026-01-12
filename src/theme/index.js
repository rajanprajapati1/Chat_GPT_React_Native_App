// Theme configuration for ChatGPT Clone App
// Using React Native Paper with custom Material Design 3 theme

import { MD3LightTheme } from 'react-native-paper';

// Color palette from ChatIQ design reference
export const colors = {
  // Primary colors
  primary: '#1A1A1A',
  primaryDark: '#000000',
  
  // Accent colors (from design)
  accentPink: '#FFB5C5',
  accentPinkLight: '#FFE4E9',
  accentPurple: '#B8A9FF',
  accentPurpleLight: '#E8E4FF',
  accentMint: '#A8E6CF',
  
  // Background colors
  background: '#FFF5F5',
  backgroundGradientStart: '#FFE4E9',
  backgroundGradientEnd: '#FFFFFF',
  
  // Surface colors
  surface: '#FFFFFF',
  surfaceVariant: '#F8F8F8',
  
  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textMuted: '#999999',
  
  // Chat bubble colors
  userBubble: '#1A1A1A',
  userBubbleText: '#FFFFFF',
  aiBubble: '#F5F5F5',
  aiBubbleText: '#1A1A1A',
  
  // Status colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  
  // Border and divider
  border: '#E5E5E5',
  divider: '#EEEEEE',
};

// Custom theme extending Material Design 3
export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    primaryContainer: colors.accentPinkLight,
    secondary: colors.accentPurple,
    secondaryContainer: colors.accentPurpleLight,
    background: colors.background,
    surface: colors.surface,
    surfaceVariant: colors.surfaceVariant,
    onPrimary: '#FFFFFF',
    onSecondary: '#1A1A1A',
    onBackground: colors.textPrimary,
    onSurface: colors.textPrimary,
    outline: colors.border,
  },
  roundness: 16,
  fonts: {
    ...MD3LightTheme.fonts,
    displayLarge: {
      ...MD3LightTheme.fonts.displayLarge,
      fontWeight: '700',
    },
    headlineLarge: {
      ...MD3LightTheme.fonts.headlineLarge,
      fontWeight: '600',
    },
    titleLarge: {
      ...MD3LightTheme.fonts.titleLarge,
      fontWeight: '600',
    },
  },
};

// Typography styles
export const typography = {
  hero: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
    color: colors.textPrimary,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 24,
    color: colors.textPrimary,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: colors.textPrimary,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    color: colors.textMuted,
  },
};

// Spacing constants
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Shadow styles
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
};

export default theme;
