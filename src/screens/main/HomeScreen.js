// Home Screen - ChatGPT Clone
// Refactored into scalable components

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
 View,
 StyleSheet,
 Dimensions,
 Animated,
 Platform,
 Keyboard,
 StatusBar,
 FlatList,
 ActivityIndicator,
 PanResponder,
} from 'react-native';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';

// Components
import ChatHeader from '../../components/chat/ChatHeader';
import ChatInput from '../../components/chat/ChatInput';
import ChatMessage from '../../components/chat/ChatMessage';
import QuickActions from '../../components/home/QuickActions';
import Sidebar from '../../components/sidebar/Sidebar';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = Math.min(width * 0.85, 340);
const SWIPE_THRESHOLD = 50;
const EDGE_WIDTH = 35;

const HomeScreen = ({ navigation }) => {
 const insets = useSafeAreaInsets();
 const { user } = useAuth();
 const { chats, currentChat, createNewChat, selectChat, sendMessage, isSending } = useChat();

 const [inputText, setInputText] = useState('');
 const [sidebarOpen, setSidebarOpen] = useState(false);
 const scrollViewRef = useRef(null);

 // Animated values
 const sidebarTranslateX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
 const sidebarOverlay = useRef(new Animated.Value(0)).current;
 const keyboardOffset = useRef(new Animated.Value(0)).current;

 const hasMessages = currentChat?.messages?.length > 0;

 // Keyboard handling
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

 // Scroll to bottom
 useEffect(() => {
  if (scrollViewRef.current && hasMessages) {
   setTimeout(() => {
    scrollViewRef.current?.scrollToEnd?.({ animated: true });
   }, 100);
  }
 }, [currentChat?.messages, hasMessages]);

 // === SIDEBAR FUNCTIONS ===
 const openSidebar = useCallback(() => {
  setSidebarOpen(true);
  Animated.parallel([
   Animated.spring(sidebarTranslateX, { toValue: 0, useNativeDriver: true, tension: 65, friction: 11 }),
   Animated.timing(sidebarOverlay, { toValue: 1, duration: 200, useNativeDriver: true }),
  ]).start();
 }, []);

 const closeSidebar = useCallback(() => {
  Animated.parallel([
   Animated.spring(sidebarTranslateX, { toValue: -SIDEBAR_WIDTH, useNativeDriver: true, tension: 65, friction: 11 }),
   Animated.timing(sidebarOverlay, { toValue: 0, duration: 200, useNativeDriver: true }),
  ]).start(() => setSidebarOpen(false));
 }, []);

 // === PAN RESPONDER (Sidebar only) ===
 const panResponder = useRef(
  PanResponder.create({
   onStartShouldSetPanResponder: (evt) => {
    const { pageX } = evt.nativeEvent;
    return pageX < EDGE_WIDTH || sidebarOpen;
   },
   onMoveShouldSetPanResponder: (evt, gestureState) => {
    const { pageX } = evt.nativeEvent;
    const { dx, dy } = gestureState;
    return (pageX < EDGE_WIDTH || sidebarOpen) && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10;
   },
   onPanResponderMove: (evt, gestureState) => {
    const { dx } = gestureState;
    const startX = evt.nativeEvent.pageX - dx;

    if (startX < EDGE_WIDTH && !sidebarOpen) {
     const newX = Math.max(-SIDEBAR_WIDTH, Math.min(0, -SIDEBAR_WIDTH + dx));
     sidebarTranslateX.setValue(newX);
     sidebarOverlay.setValue((newX + SIDEBAR_WIDTH) / SIDEBAR_WIDTH);
    } else if (sidebarOpen) {
     const newX = Math.max(-SIDEBAR_WIDTH, Math.min(0, dx));
     sidebarTranslateX.setValue(newX);
     sidebarOverlay.setValue((newX + SIDEBAR_WIDTH) / SIDEBAR_WIDTH);
    }
   },
   onPanResponderRelease: (evt, gestureState) => {
    const { dx, vx } = gestureState;
    if (sidebarOpen) {
     dx > -SWIPE_THRESHOLD && vx > -0.5 ? openSidebar() : closeSidebar();
    } else {
     dx > SWIPE_THRESHOLD || vx > 0.5 ? openSidebar() : closeSidebar();
    }
   },
  })
 ).current;

 // === CHAT FUNCTIONS ===
 const handleStartNewChat = async () => {
  closeSidebar();
  await createNewChat();
 };

 const handleChatSelect = (chat) => {
  closeSidebar();
  selectChat(chat.id);
 };

 const handleSendMessage = async (text) => {
  if (!text || isSending) return;
  setInputText('');
  try {
   if (!currentChat) await createNewChat();
   await sendMessage(text);
  } catch (error) {
   console.error('Send error:', error);
  }
 };

 const renderMessage = ({ item: message }) => (
  <ChatMessage message={message} />
 );

 return (
  <View style={styles.container} {...panResponder.panHandlers}>
   <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

   {/* Header */}
   <ChatHeader onMenuPress={openSidebar} onNewChat={handleStartNewChat} />

   {/* Main Content */}
   <View style={styles.mainContent}>
    {hasMessages ? (
     <FlatList
      ref={scrollViewRef}
      data={currentChat?.messages || []}
      renderItem={renderMessage}
      keyExtractor={(item, index) => item.id || `msg-${index}`}
      contentContainerStyle={[styles.messagesContent, { paddingTop: insets.top + 60, paddingBottom: 100 }]}
      showsVerticalScrollIndicator={false}
      onContentSizeChange={() => scrollViewRef.current?.scrollToEnd?.({ animated: true })}
      ListFooterComponent={isSending ? (
       <View style={styles.typingContainer}>
        <View style={styles.typingBubble}>
         <View style={styles.typingIndicator}>
          <ActivityIndicator size="small" color="#6B7280" />
          <Text style={styles.typingText}>Thinking...</Text>
         </View>
        </View>
       </View>
      ) : null}
     />
    ) : (
     <View style={[styles.homeContent, { paddingTop: insets.top + 60, paddingBottom: 100 }]}>
      <QuickActions onActionPress={(label) => setInputText(label)} />
     </View>
    )}
   </View>

   {/* Bottom Input */}
   <ChatInput
    inputText={inputText}
    setInputText={setInputText}
    onSend={handleSendMessage}
    isSending={isSending}
    keyboardOffset={keyboardOffset}
   />

   {/* Sidebar */}
   <Sidebar
    isOpen={sidebarOpen}
    translateX={sidebarTranslateX}
    overlayOpacity={sidebarOverlay}
    onClose={closeSidebar}
    chats={chats}
    currentChatId={currentChat?.id}
    onChatSelect={handleChatSelect}
    onNewChat={handleStartNewChat}
    onProfilePress={() => navigation.navigate('Profile')}
    user={user}
   />
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  backgroundColor: '#FFFFFF',
 },
 mainContent: {
  flex: 1,
 },
 homeContent: {
  flex: 1,
 },
 messagesContent: {
  paddingHorizontal: 0,
  paddingBottom: 20,
  paddingTop: 8,
 },
 typingContainer: {
  marginBottom: 20,
  paddingHorizontal: 16,
  alignItems: 'flex-start',
 },
 typingBubble: {
  maxWidth: '88%',
  paddingHorizontal: 18,
  paddingVertical: 14,
  borderRadius: 22,
  backgroundColor: '#F3F4F6',
  borderBottomLeftRadius: 6,
 },
 typingIndicator: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
 },
 typingText: {
  fontSize: 14,
  color: '#6B7280',
 },
});

export default HomeScreen;
