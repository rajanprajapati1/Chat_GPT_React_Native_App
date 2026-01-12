// ChatMessage Component
// Individual message bubble with actions

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const ChatMessage = ({ message }) => {
 const isUser = message.role === 'user';

 return (
  <View style={[styles.messageContainer, isUser ? styles.userMessageContainer : styles.aiMessageContainer]}>
   <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble, message.isError && styles.errorBubble]}>
    <Text style={[styles.messageText, isUser ? styles.userMessageText : styles.aiMessageText]}>
     {message.content}
    </Text>
   </View>
   {/* AI Message Action Icons */}
   {!isUser && (
    <View style={styles.messageActions}>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="content-copy" size={18} color="#9CA3AF" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="thumb-up-outline" size={18} color="#9CA3AF" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="thumb-down-outline" size={18} color="#9CA3AF" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="volume-high" size={18} color="#9CA3AF" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="refresh" size={18} color="#9CA3AF" />
     </TouchableOpacity>
     <TouchableOpacity style={styles.messageActionBtn}>
      <Icon name="share-variant-outline" size={18} color="#9CA3AF" />
     </TouchableOpacity>
    </View>
   )}
  </View>
 );
};

const styles = StyleSheet.create({
 messageContainer: {
  marginBottom: 20,
  paddingHorizontal: 16,
 },
 userMessageContainer: {
  alignItems: 'flex-end',
 },
 aiMessageContainer: {
  alignItems: 'flex-start',
 },
 messageBubble: {
  maxWidth: '88%',
  paddingHorizontal: 18,
  paddingVertical: 14,
  borderRadius: 22,
 },
 userBubble: {
  backgroundColor: '#2F2F2F',
  borderBottomRightRadius: 6,
 },
 aiBubble: {
  backgroundColor: '#F3F4F6',
  borderBottomLeftRadius: 6,
 },
 errorBubble: {
  backgroundColor: '#FEE2E2',
 },
 messageText: {
  fontSize: 16,
  lineHeight: 24,
 },
 userMessageText: {
  color: '#FFFFFF',
 },
 aiMessageText: {
  color: '#1A1A1A',
 },
 messageActions: {
  flexDirection: 'row',
  marginTop: 10,
  gap: 4,
 },
 messageActionBtn: {
  width: 32,
  height: 32,
  justifyContent: 'center',
  alignItems: 'center',
 },
});

export default ChatMessage;
