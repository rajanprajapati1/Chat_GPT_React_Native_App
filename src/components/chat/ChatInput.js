// ChatInput Component
// Bottom message input with attachments and send button

import React from 'react';
import {
 View,
 TouchableOpacity,
 TextInput,
 StyleSheet,
 Platform,
 Animated,
 Keyboard,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ChatInput = ({
 inputText,
 setInputText,
 onSend,
 isSending,
 keyboardOffset,
}) => {
 const insets = useSafeAreaInsets();

 const handleSend = () => {
  if (!inputText.trim() || isSending) return;
  Keyboard.dismiss();
  onSend(inputText.trim());
 };

 return (
  <Animated.View
   style={[
    styles.inputContainer,
    { bottom: Platform.OS === 'ios' ? insets.bottom : 8 },
    { transform: [{ translateY: keyboardOffset }] },
   ]}
  >
   <BlurView intensity={20} tint="light" style={styles.inputBlur}>
    <View style={styles.inputWrapper}>
     <TouchableOpacity style={styles.attachButton}>
      <Icon name="plus" size={26} color="#6B7280" />
     </TouchableOpacity>
     <TextInput
      placeholder="Ask ChatGPT"
      placeholderTextColor="#9CA3AF"
      value={inputText}
      onChangeText={setInputText}
      style={styles.textInput}
      multiline
      maxLength={4000}
     />
     <TouchableOpacity style={styles.micButton}>
      <Icon name="microphone-outline" size={24} color="#6B7280" />
     </TouchableOpacity>
     <TouchableOpacity
      style={[styles.sendButton, inputText.trim() && styles.sendButtonActive]}
      onPress={handleSend}
      disabled={!inputText.trim() || isSending}
     >
      <Icon
       name={inputText.trim() ? 'arrow-up' : 'waveform'}
       size={22}
       color={inputText.trim() ? '#FFFFFF' : '#9CA3AF'}
      />
     </TouchableOpacity>
    </View>
   </BlurView>
  </Animated.View>
 );
};

const styles = StyleSheet.create({
 inputContainer: {
  position: 'absolute',
  left: 0,
  right: 0,
  zIndex: 200,
 },
 inputBlur: {
  paddingHorizontal: 12,
  paddingTop: 8,
  paddingBottom: 8,
 },
 inputWrapper: {
  flexDirection: 'row',
  alignItems: 'flex-end',
  backgroundColor: '#FFFFFF',
  borderRadius: 26,
  paddingLeft: 6,
  paddingRight: 6,
  paddingVertical: 6,
  minHeight: 52,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 1.5,
  elevation: 1,
  borderWidth: 1,
  borderColor: '#F3F4F6',
 },
 attachButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
 },
 textInput: {
  flex: 1,
  fontSize: 16,
  color: '#1A1A1A',
  paddingHorizontal: 8,
  paddingVertical: Platform.OS === 'ios' ? 10 : 6,
  maxHeight: 120,
 },
 micButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
 },
 sendButton: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: '#E5E7EB',
  justifyContent: 'center',
  alignItems: 'center',
 },
 sendButtonActive: {
  backgroundColor: '#1A1A1A',
 },
});

export default ChatInput;
