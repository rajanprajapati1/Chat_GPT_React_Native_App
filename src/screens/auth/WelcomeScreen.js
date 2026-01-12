// Welcome Screen - ChatGPT Clone
// "Let's go" Style Onboarding

import React from 'react';
import {
 View,
 StyleSheet,
 StatusBar,
 Dimensions,
 TouchableOpacity,
 Platform,
} from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatGPTLogo from '../../components/ChatGPTLogo';

const { width } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
 const insets = useSafeAreaInsets();

 return (
  <View style={styles.container}>
   <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

   {/* Main Content - Centered */}
   <View style={styles.content}>
    <View style={styles.titleRow}>
     <ChatGPTLogo size={100} color="#4ADE80" />
     <Text style={styles.title}>Let's go</Text>
     <View style={styles.dot} />
    </View>
   </View>

   {/* Bottom Sheet / Actions */}
   <View style={[styles.bottomSheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>

    {/* Continue with Google */}
    <TouchableOpacity style={styles.googleButton} onPress={() => { }}>
     <Icon name="google" size={24} color="#1A1A1A" />
     <Text style={styles.googleButtonText}>Continue with Google</Text>
    </TouchableOpacity>

    {/* Sign up */}
    <TouchableOpacity
     style={styles.signupButton}
     onPress={() => navigation.navigate('Signup')}
    >
     <Text style={styles.signupButtonText}>Sign up</Text>
    </TouchableOpacity>

    {/* Log in */}
    <TouchableOpacity
     style={styles.loginButton}
     onPress={() => navigation.navigate('Login')}
    >
     <Text style={styles.loginButtonText}>Log in</Text>
    </TouchableOpacity>

   </View>
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#2A0A47', // Deep Purple
  justifyContent: 'space-between',
 },
 content: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
 },
 titleRow: {
  flexDirection: 'column',
  alignItems: 'center',
 },
 title: {
  fontSize: 42,
  fontWeight: '700',
  color: '#4ADE80', // Green
  letterSpacing: -1,
 },
 dot: {
  width: 12,
  height: 12,
  borderRadius: 6,
  backgroundColor: '#4ADE80', // Green
  marginLeft: 4,
  marginBottom: 8, // Adjust visual alignment
 },
 bottomSheet: {
  backgroundColor: '#000000',
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  paddingHorizontal: 24,
  paddingTop: 32,
  gap: 16,
 },
 googleButton: {
  backgroundColor: '#FFFFFF',
  height: 52,
  borderRadius: 26,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
 },
 googleButtonText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#1A1A1A',
 },
 signupButton: {
  backgroundColor: '#374151', // Dark Gray
  height: 52,
  borderRadius: 26,
  alignItems: 'center',
  justifyContent: 'center',
 },
 signupButtonText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#FFFFFF',
 },
 loginButton: {
  height: 52,
  borderRadius: 26,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 1,
  borderColor: '#374151',
 },
 loginButtonText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#FFFFFF',
 },
});

export default WelcomeScreen;
