// Sidebar Component
// Left drawer with search, chat history, and user profile

import React, { useState } from 'react';
import {
 View,
 TouchableOpacity,
 TextInput,
 ScrollView,
 StyleSheet,
 Dimensions,
 Animated,
 Pressable,
} from 'react-native';
import { Text, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { shadows } from '../../theme';
import { getInitials } from '../../utils/helpers';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = Math.min(width * 0.85, 340);

const Sidebar = ({
 isOpen,
 translateX,
 overlayOpacity,
 onClose,
 chats,
 currentChatId,
 onChatSelect,
 onNewChat,
 onProfilePress,
 user,
}) => {
 const insets = useSafeAreaInsets();
 const [searchQuery, setSearchQuery] = useState('');

 const filteredChats = searchQuery
  ? chats.filter((c) =>
   (c.title || 'New Chat').toLowerCase().includes(searchQuery.toLowerCase())
  )
  : chats;

 return (
  <>
   {/* Overlay */}
   <Animated.View
    style={[
     styles.overlay,
     { opacity: overlayOpacity, pointerEvents: isOpen ? 'auto' : 'none' },
    ]}
   >
    <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
   </Animated.View>

   {/* Sidebar Panel */}
   <Animated.View style={[styles.sidebar, { transform: [{ translateX }] }]}>
    <View style={[styles.sidebarInner, { paddingTop: insets.top + 12 }]}>
     {/* Search Row */}
     <View style={styles.sidebarSearchRow}>
      <View style={styles.searchInputBox}>
       <Icon name="magnify" size={22} color="#6B7280" />
       <TextInput
        style={styles.searchInput}
        placeholder="Search"
        placeholderTextColor="#9CA3AF"
        value={searchQuery}
        onChangeText={setSearchQuery}
       />
       {searchQuery.length > 0 && (
        <TouchableOpacity onPress={() => setSearchQuery('')}>
         <Icon name="close-circle" size={18} color="#9CA3AF" />
        </TouchableOpacity>
       )}
      </View>
      <TouchableOpacity style={styles.sidebarIconBtn} onPress={onNewChat}>
       <Icon name="square-edit-outline" size={24} color="#1A1A1A" />
      </TouchableOpacity>
     </View>

     {/* Menu Items */}
     <View style={styles.sidebarMenu}>
      <TouchableOpacity style={styles.sidebarMenuItem} onPress={onNewChat}>
       <View style={styles.menuIconContainer}>
        <Icon name="chat-outline" size={24} color="#1A1A1A" />
       </View>
       <Text style={styles.sidebarMenuText}>Droko</Text>
      </TouchableOpacity>
     </View>

     {/* Chat History */}
     <ScrollView style={styles.chatHistoryList} showsVerticalScrollIndicator={false}>
      {filteredChats.length > 0 ? (
       filteredChats.map((chat) => (
        <TouchableOpacity
         key={chat.id}
         style={[
          styles.chatHistoryItem,
          chat.id === currentChatId && styles.chatHistoryItemActive,
         ]}
         onPress={() => onChatSelect(chat)}
        >
         <Text style={styles.chatHistoryText} numberOfLines={1}>
          {chat.title || 'New Chat'}
         </Text>
        </TouchableOpacity>
       ))
      ) : (
       <Text style={styles.noChatText}>
        {searchQuery ? 'No chats found' : 'No recent chats'}
       </Text>
      )}
     </ScrollView>

     {/* User Profile Footer */}
     <View style={[styles.sidebarFooter, { paddingBottom: insets.bottom + 12 }]}>
      <TouchableOpacity style={styles.userRow} onPress={onProfilePress}>
       <Avatar.Text
        size={36}
        label={getInitials(user?.name)}
        style={styles.userAvatarSidebar}
        labelStyle={styles.userAvatarLabel}
       />
       <Text style={styles.userNameSidebar}>{user?.name || 'User'}</Text>
       <Icon name="chevron-right" size={20} color="#6B7280" />
      </TouchableOpacity>
     </View>
    </View>
   </Animated.View>
  </>
 );
};

const styles = StyleSheet.create({
 overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,0,0,0.35)',
  zIndex: 200,
 },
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
 sidebarInner: {
  flex: 1,
  paddingHorizontal: 0,
 },
 sidebarSearchRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 12,
  marginBottom: 20,
  paddingTop: 6,
  paddingHorizontal: 16,
 },
 sidebarIconBtn: {
  width: 44,
  height: 44,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  borderRadius: 22,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.08,
  shadowRadius: 2,
  elevation: 2,
  borderWidth: 1,
  borderColor: '#F3F4F6',
 },
 searchInputBox: {
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  height: 44,
  paddingHorizontal: 14,
  backgroundColor: '#FFFFFF',
  borderRadius: 22,
  borderWidth: 1,
  borderColor: '#E5E7EB',
 },
 searchInput: {
  flex: 1,
  fontSize: 15,
  color: '#1A1A1A',
  padding: 0,
 },
 sidebarMenu: {
  marginBottom: 8,
  paddingBottom: 8,
  paddingHorizontal: 16,
 },
 sidebarMenuItem: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 14,
  paddingVertical: 12,
  paddingHorizontal: 8,
 },
 menuIconContainer: {
  width: 32,
  height: 32,
  borderRadius: 16,
  overflow: 'hidden',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#E5E7EB',
 },
 sidebarMenuText: {
  fontSize: 15,
  fontWeight: '500',
  color: '#1A1A1A',
 },
 chatHistoryList: {
  flex: 1,
 },
 chatHistoryItem: {
  paddingVertical: 12,
  paddingHorizontal: 12,
  marginHorizontal: 8,
  borderRadius: 8,
 },
 chatHistoryItemActive: {
  backgroundColor: '#F3F4F6',
 },
 chatHistoryText: {
  fontSize: 15,
  color: '#1A1A1A',
 },
 noChatText: {
  fontSize: 14,
  color: '#9CA3AF',
  textAlign: 'center',
  paddingTop: 32,
 },
 sidebarFooter: {
  borderTopWidth: 1,
  borderTopColor: '#E5E7EB',
  paddingTop: 12,
  paddingHorizontal: 16,
 },
 userRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
 },
 userAvatarSidebar: {
  backgroundColor: '#10A37F',
 },
 userAvatarLabel: {
  fontSize: 14,
  fontWeight: '600',
  color: '#FFFFFF',
 },
 userNameSidebar: {
  flex: 1,
  fontSize: 16,
  fontWeight: '500',
  color: '#1A1A1A',
 },
});

export default Sidebar;
