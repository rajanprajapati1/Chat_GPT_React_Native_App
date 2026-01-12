// ChatHeader Component
// Top navigation bar with menu, title, and actions

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ChatHeader = ({ onMenuPress, onNewChat }) => {
 const insets = useSafeAreaInsets();

 return (
  <BlurView intensity={20} tint="light" style={[styles.header, { paddingTop: insets.top + 8 }]}>
   <TouchableOpacity style={styles.headerIconBtn} onPress={onMenuPress}>
    <Icon name="menu" size={26} color="#1A1A1A" />
   </TouchableOpacity>

   <TouchableOpacity style={styles.headerTitle}>
    <Text style={styles.headerTitleText}>Droko</Text>
    <Icon name="chevron-down" size={18} color="#6B7280" />
   </TouchableOpacity>

   <View style={styles.headerRightIcons}>
    <TouchableOpacity style={styles.headerIconBtn} onPress={onNewChat}>
     <Icon name="square-edit-outline" size={24} color="#1A1A1A" />
    </TouchableOpacity>
    <TouchableOpacity style={styles.headerIconBtn}>
     <Icon name="dots-vertical" size={24} color="#1A1A1A" />
    </TouchableOpacity>
   </View>
  </BlurView>
 );
};

const styles = StyleSheet.create({
 header: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 12,
  paddingBottom: 10,
  backgroundColor: 'rgba(255,255,255,0.01)',
 },
 headerIconBtn: {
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
 },
 headerTitle: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 4,
  backgroundColor: '#FFFFFF',
  paddingHorizontal: 16,
  paddingVertical: 10,
  borderRadius: 50,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.08,
  shadowRadius: 2,
  elevation: 2,
 },
 headerTitleText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#1A1A1A',
 },
 headerRightIcons: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
 },
});

export default ChatHeader;
