// Chat Screen - ChatGPT Clone
// Modern chat interface with premium glassmorphism design and sidebar

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
 View,
 StyleSheet,
 StatusBar,
 ScrollView,
 TouchableOpacity,
 Platform,
 ActivityIndicator,
 Keyboard,
 Animated,
 TextInput as RNTextInput,
 Pressable,
 Dimensions,
} from 'react-native';
import { Text, Surface, Menu, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { colors, spacing, shadows } from '../../theme';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = Math.min(width * 0.82, 320);

const ChatScreen = ({ navigation, route }) => {
 const insets = useSafeAreaInsets();
 const { chatId, initialMessage } = route.params || {};
 const { currentChat, chats, sendMessage, isSending, selectChat, deleteChat, createNewChat } = useChat();
 const { user } = useAuth();
 const [inputText, setInputText] = useState('');
 const [menuVisible, setMenuVisible] = useState(false);
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const scrollViewRef = useRef(null);

 // Animated values for sidebar
 const translateX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
 const overlayOpacity = useRef(new Animated.Value(0)).current;

 // Keyboard animation
 const keyboardOffset = useRef(new Animated.Value(0)).current;

 // Open sidebar
 const openSidebar = useCallback(() => {
  setSidebarOpen(true);
  Animated.parallel([
   Animated.spring(translateX, {
    toValue: 0,
    useNativeDriver: true,
    tension: 65,
    friction: 11,
   }),
   Animated.timing(overlayOpacity, {
    toValue: 1,
    duration: 200,
    useNativeDriver: true,
   }),
  ]).start();
 }, []);

 // Close sidebar
 const closeSidebar = useCallback(() => {
  Animated.parallel([
   Animated.spring(translateX, {
    toValue: -SIDEBAR_WIDTH,
    useNativeDriver: true,
    tension: 65,
    friction: 11,
   }),
   Animated.timing(overlayOpacity, {
    toValue: 0,
    duration: 200,
    useNativeDriver: true,
   }),
  ]).start(() => setSidebarOpen(false));
 }, []);

 useEffect(() => {
  const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
  const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

  const showSubscription = Keyboard.addListener(showEvent, (e) => {
   Animated.timing(keyboardOffset, {
    toValue: -e.endCoordinates.height + insets.bottom,
    duration: Platform.OS === 'ios' ? 250 : 100,
    useNativeDriver: true,
   }).start();
  });

  const hideSubscription = Keyboard.addListener(hideEvent, () => {
   Animated.timing(keyboardOffset, {
    toValue: 0,
    duration: Platform.OS === 'ios' ? 250 : 100,
    useNativeDriver: true,
   }).start();
  });

  return () => {
   showSubscription.remove();
   hideSubscription.remove();
  };
 }, [insets.bottom]);

 // Load chat when screen opens
 useEffect(() => {
  if (chatId) {
   selectChat(chatId);
  }
 }, [chatId, selectChat]);

 // Handle initial message - only send once
 const initialMessageSent = useRef(false);
 useEffect(() => {
  if (initialMessage && currentChat && !initialMessageSent.current) {
   initialMessageSent.current = true;
   setTimeout(() => {
    handleSend(initialMessage);
   }, 100);
  }
 }, [initialMessage, currentChat?.id]);

 // Scroll to bottom when messages change
 useEffect(() => {
  if (scrollViewRef.current) {
   setTimeout(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
   }, 100);
  }
 }, [currentChat?.messages]);

 const handleSend = useCallback(async (text = inputText) => {
  if (!text.trim() || isSending) return;

  setInputText('');
  try {
   await sendMessage(text.trim());
  } catch (error) {
   console.error('Send error:', error);
  }
 }, [inputText, isSending, sendMessage]);

 const handleDelete = useCallback(async () => {
  setMenuVisible(false);
  if (currentChat) {
   await deleteChat(currentChat.id);
   navigation.goBack();
  }
 }, [currentChat, deleteChat, navigation]);

 const handleNewChat = async () => {
  closeSidebar();
  const newChat = await createNewChat();
  selectChat(newChat.id);
 };

 const handleChatSelect = (chat) => {
  closeSidebar();
  selectChat(chat.id);
 };

 const renderMessage = (message, index) => {
  const isUser = message.role === 'user';

  return (
   <View
    key={message.id || index}
    style={[
     styles.messageContainer,
     isUser ? styles.userMessageContainer : styles.aiMessageContainer,
    ]}
   >
    <View
     style={[
      styles.messageBubble,
      isUser ? styles.userBubble : styles.aiBubble,
      message.isError && styles.errorBubble,
     ]}
    >
     <Text style={[
      styles.messageText,
      isUser ? styles.userMessageText : styles.aiMessageText,
     ]}>
      {message.content}
     </Text>
    </View>
   </View>
  );
 };

 return (
  <View style={styles.container}>
   <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

   {/* Header with glassmorphism */}
   <BlurView intensity={80} tint="light" style={[styles.header, { paddingTop: insets.top }]}>
    <TouchableOpacity style={styles.iconButtonWrapper} onPress={openSidebar}>
     <View style={styles.iconButton}>
      <Icon name="menu" size={22} color={colors.textPrimary} />
     </View>
    </TouchableOpacity>

    <View style={styles.headerCenter}>
     <View style={styles.headerLogoWrapper}>
      <Text style={styles.headerLogoText}>ChatGPT</Text>
      <Icon name="chevron-down" size={16} color={colors.textSecondary} />
     </View>
    </View>

    <View style={styles.headerRight}>
     <TouchableOpacity style={styles.iconButtonWrapper} onPress={handleNewChat}>
      <View style={styles.iconButton}>
       <Icon name="pencil-box-outline" size={22} color={colors.textPrimary} />
      </View>
     </TouchableOpacity>
     <Menu
      visible={menuVisible}
      onDismiss={() => setMenuVisible(false)}
      anchor={
       <TouchableOpacity
        style={styles.iconButtonWrapper}
        onPress={() => setMenuVisible(true)}
       >
        <View style={styles.iconButton}>
         <Icon name="dots-vertical" size={22} color={colors.textPrimary} />
        </View>
       </TouchableOpacity>
      }
      contentStyle={styles.menuContent}
     >
      <Menu.Item onPress={handleDelete} title="Delete Chat" leadingIcon="delete-outline" />
      <Menu.Item onPress={() => setMenuVisible(false)} title="Share" leadingIcon="share-outline" />
     </Menu>
    </View>
   </BlurView>

   {/* Messages */}
   <ScrollView
    ref={scrollViewRef}
    style={styles.messagesContainer}
    contentContainerStyle={[styles.messagesContent, { paddingTop: insets.top + 60 }]}
    showsVerticalScrollIndicator={false}
    keyboardShouldPersistTaps="handled"
   >
    {currentChat?.messages?.map(renderMessage)}

    {isSending && (
     <View style={[styles.messageContainer, styles.aiMessageContainer]}>
      <View style={[styles.messageBubble, styles.aiBubble, styles.typingBubble]}>
       <View style={styles.typingIndicator}>
        <ActivityIndicator size="small" color={colors.textSecondary} />
        <Text style={styles.typingText}>Thinking...</Text>
       </View>
      </View>
     </View>
    )}
   </ScrollView>

   {/* Input */}
   <Animated.View
    style={[
     styles.inputContainer,
     { paddingBottom: Platform.OS === 'ios' ? insets.bottom + 12 : 12 },
     { transform: [{ translateY: keyboardOffset }] }
    ]}
   >
    <View style={styles.inputWrapper}>
     <TouchableOpacity style={styles.attachButton}>
      <Icon name="plus" size={24} color={colors.textSecondary} />
     </TouchableOpacity>
     <RNTextInput
      placeholder="Ask ChatGPT"
      placeholderTextColor={colors.textMuted}
      value={inputText}
      onChangeText={setInputText}
      style={styles.textInput}
      multiline
      maxLength={4000}
     />
     <TouchableOpacity style={styles.micButton}>
      <Icon name="microphone-outline" size={22} color={colors.textSecondary} />
     </TouchableOpacity>
     <TouchableOpacity
      style={[styles.sendButton, inputText.trim() && styles.sendButtonActive]}
      onPress={() => handleSend()}
      disabled={!inputText.trim() || isSending}
     >
      <Icon
       name={inputText.trim() ? 'arrow-up' : 'waveform'}
       size={20}
       color={inputText.trim() ? '#FFFFFF' : colors.textMuted}
      />
     </TouchableOpacity>
    </View>
   </Animated.View>

   {/* Sidebar Overlay */}
   <Animated.View
    style={[
     styles.overlay,
     {
      opacity: overlayOpacity,
      pointerEvents: sidebarOpen ? 'auto' : 'none',
     },
    ]}
   >
    <Pressable style={StyleSheet.absoluteFill} onPress={closeSidebar} />
   </Animated.View>

   {/* Sidebar */}
   <Animated.View
    style={[
     styles.sidebar,
     { transform: [{ translateX }] },
    ]}
   >
    <View style={[styles.sidebarContent, { paddingTop: insets.top }]}>
     {/* Sidebar Header */}
     <View style={styles.sidebarHeader}>
      <View style={styles.searchBar}>
       <Icon name="magnify" size={20} color={colors.textMuted} />
       <Text style={styles.searchPlaceholder}>Search</Text>
      </View>
      <TouchableOpacity style={styles.sidebarIconButton} onPress={handleNewChat}>
       <Icon name="pencil-box-outline" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.sidebarIconButton} onPress={closeSidebar}>
       <Icon name="menu" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
     </View>

     {/* Menu Items */}
     <View style={styles.menuItems}>
      <TouchableOpacity style={styles.menuItem} onPress={handleNewChat}>
       <Icon name="pencil-outline" size={22} color={colors.textPrimary} />
       <Text style={styles.menuItemText}>New chat</Text>
      </TouchableOpacity>
     </View>

     {/* Chat History */}
     <ScrollView style={styles.chatHistory} showsVerticalScrollIndicator={false}>
      {chats.length > 0 ? (
       chats.map((chat) => (
        <TouchableOpacity
         key={chat.id}
         style={[
          styles.chatHistoryItem,
          chat.id === currentChat?.id && styles.chatHistoryItemActive
         ]}
         onPress={() => handleChatSelect(chat)}
        >
         <Text style={styles.chatHistoryTitle} numberOfLines={1}>
          {chat.title || 'New Chat'}
         </Text>
        </TouchableOpacity>
       ))
      ) : (
       <Text style={styles.noChatsText}>No recent chats</Text>
      )}
     </ScrollView>

     {/* User Profile */}
     <View style={[styles.sidebarFooter, { paddingBottom: insets.bottom + 16 }]}>
      <TouchableOpacity style={styles.userProfile}>
       <Avatar.Text
        size={32}
        label={getInitials(user?.name)}
        style={styles.userAvatar}
        labelStyle={styles.userAvatarLabel}
       />
       <Text style={styles.userName}>{user?.name || 'User'}</Text>
       <Icon name="chevron-down" size={18} color={colors.textSecondary} />
      </TouchableOpacity>
     </View>
    </View>
   </Animated.View>
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#FFFFFF',
 },
 header: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: spacing.md,
  paddingBottom: spacing.sm,
  zIndex: 100,
  backgroundColor: 'rgba(255, 255, 255, 0.85)',
 },
 iconButtonWrapper: {
  padding: 4,
 },
 iconButton: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: 'rgba(0, 0, 0, 0.05)',
  justifyContent: 'center',
  alignItems: 'center',
  // ...shadows.small,
 },
 headerCenter: {
  flex: 1,
  alignItems: 'center',
 },
 headerLogoWrapper: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'rgba(0, 0, 0, 0.05)',
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 50,
  gap: 4,
 },
 headerLogoText: {
  fontSize: 16,
  fontWeight: '600',
  color: colors.textPrimary,
 },
 headerRight: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 4,
 },
 menuContent: {
  backgroundColor: '#FFFFFF',
  borderRadius: 12,
  ...shadows.medium,
 },
 messagesContainer: {
  flex: 1,
 },
 messagesContent: {
  paddingHorizontal: spacing.lg,
  paddingBottom: 20,
 },
 messageContainer: {
  marginBottom: spacing.lg,
 },
 userMessageContainer: {
  alignItems: 'flex-end',
 },
 aiMessageContainer: {
  alignItems: 'flex-start',
 },
 messageBubble: {
  maxWidth: '85%',
  paddingHorizontal: spacing.lg,
  paddingVertical: spacing.md,
  borderRadius: 20,
 },
 userBubble: {
  backgroundColor: '#2F2F2F',
  borderBottomRightRadius: 6,
 },
 aiBubble: {
  backgroundColor: '#F7F7F8',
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
  color: colors.textPrimary,
 },
 typingBubble: {
  paddingVertical: spacing.md,
 },
 typingIndicator: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacing.sm,
 },
 typingText: {
  fontSize: 14,
  color: colors.textSecondary,
 },
 inputContainer: {
  paddingHorizontal: spacing.lg - 5,
  paddingTop: spacing.md,
  backgroundColor: 'transparent',
 },
 inputWrapper: {
  flexDirection: 'row',
  alignItems: 'flex-end',
  backgroundColor: '#F7F7F8',
  borderRadius: 28,
  paddingLeft: 8,
  paddingRight: 8,
  paddingVertical: 8,
  minHeight: 52,
 },
 attachButton: {
  width: 36,
  height: 36,
  justifyContent: 'center',
  alignItems: 'center',
 },
 textInput: {
  flex: 1,
  fontSize: 16,
  color: colors.textPrimary,
  paddingHorizontal: 8,
  paddingVertical: Platform.OS === 'ios' ? 8 : 4,
  maxHeight: 120,
 },
 micButton: {
  width: 36,
  height: 36,
  justifyContent: 'center',
  alignItems: 'center',
 },
 sendButton: {
  width: 36,
  height: 36,
  borderRadius: 18,
  backgroundColor: '#E5E5E5',
  justifyContent: 'center',
  alignItems: 'center',
 },
 sendButtonActive: {
  backgroundColor: '#000000',
 },
 // Sidebar Overlay
 overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  zIndex: 200,
 },
 // Sidebar
 sidebar: {
  position: 'absolute',
  left: 0,
  top: 0,
  bottom: 0,
  width: SIDEBAR_WIDTH,
  backgroundColor: '#FFFFFF',
  zIndex: 300,
  ...shadows.large,
 },
 sidebarContent: {
  flex: 1,
 },
 sidebarHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: spacing.md,
  paddingVertical: spacing.md,
  gap: spacing.sm,
 },
 searchBar: {
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  paddingHorizontal: 12,
  paddingVertical: 10,
  borderRadius: 12,
  backgroundColor: '#F7F7F8',
 },
 searchPlaceholder: {
  fontSize: 15,
  color: colors.textMuted,
 },
 sidebarIconButton: {
  width: 40,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
 },
 menuItems: {
  paddingHorizontal: spacing.md,
  paddingTop: spacing.sm,
 },
 menuItem: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 14,
  paddingVertical: 14,
  paddingHorizontal: 8,
 },
 menuItemText: {
  fontSize: 16,
  fontWeight: '500',
  color: colors.textPrimary,
 },
 chatHistory: {
  flex: 1,
  marginTop: spacing.md,
  paddingHorizontal: spacing.lg,
 },
 chatHistoryItem: {
  paddingVertical: 12,
  paddingHorizontal: 12,
  borderRadius: 8,
 },
 chatHistoryItemActive: {
  backgroundColor: '#F7F7F8',
 },
 chatHistoryTitle: {
  fontSize: 15,
  color: colors.textPrimary,
 },
 noChatsText: {
  fontSize: 14,
  color: colors.textMuted,
  textAlign: 'center',
  paddingTop: spacing.xl,
 },
 sidebarFooter: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: spacing.md,
  paddingTop: spacing.md,
  borderTopWidth: 1,
  borderTopColor: '#EEEEEE',
 },
 userProfile: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
 },
 userAvatar: {
  backgroundColor: '#10A37F',
 },
 userAvatarLabel: {
  fontSize: 13,
  fontWeight: '600',
  color: '#FFFFFF',
 },
 userName: {
  fontSize: 15,
  fontWeight: '500',
  color: colors.textPrimary,
 },
});

export default ChatScreen;
