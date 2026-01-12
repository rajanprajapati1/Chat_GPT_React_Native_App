// Root Navigator - Switches between Auth and Main based on authentication state

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const RootNavigator = () => {
 const { isAuthenticated, isLoading } = useAuth();

 if (isLoading) {
  return (
   <View style={styles.loadingContainer}>
    <ActivityIndicator size="large" color={colors.primary} />
   </View>
  );
 }

 return (
  <NavigationContainer>
   {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
  </NavigationContainer>
 );
};

const styles = StyleSheet.create({
 loadingContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: colors.background,
 },
});

export default RootNavigator;
