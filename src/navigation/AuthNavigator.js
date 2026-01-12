// Auth Navigator - Stack navigator for authentication screens

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { WelcomeScreen, LoginScreen, SignupScreen } from '../screens';

const Stack = createStackNavigator();

const AuthNavigator = () => {
 return (
  <Stack.Navigator
   screenOptions={{
    headerShown: false,
    detachPreviousScreen: false,
   }}
   detachInactiveScreens={false}
  >
   <Stack.Screen name="Welcome" component={WelcomeScreen} />
   <Stack.Screen name="Login" component={LoginScreen} />
   <Stack.Screen name="Signup" component={SignupScreen} />
  </Stack.Navigator>
 );
};

export default AuthNavigator;
