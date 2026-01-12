// Main Navigator - Stack navigator for authenticated users

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen, ChatScreen, ProfileScreen } from '../screens';

const Stack = createStackNavigator();

const MainNavigator = () => {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false,
    detachPreviousScreen: false,
   }}
   detachInactiveScreens={false}
  >
   <Stack.Screen name="Home" component={HomeScreen} />
   <Stack.Screen name="Chat" component={ChatScreen} />
   <Stack.Screen name="Profile" component={ProfileScreen} />
  </Stack.Navigator>
 );
};

export default MainNavigator;
