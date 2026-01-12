// QuickActions Component
// Quick action chips for home screen

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

const QUICK_ACTIONS = [
 { icon: 'image-outline', label: 'Create image', color: '#10A37F' },
 { icon: 'text-box-outline', label: 'Summarize text', color: '#F59E0B' },
 { icon: 'lightbulb-outline', label: 'Make a plan', color: '#EAB308' },
 { icon: 'dots-horizontal', label: 'More', color: '#6B7280' },
];

const QuickActions = ({ onActionPress }) => {
 return (
  <View style={styles.container}>
   <Text style={styles.heroText}>What can I help with?</Text>
   <View style={styles.quickActionsContainer}>
    <View style={styles.quickActionsRow}>
     {QUICK_ACTIONS.slice(0, 2).map((action, index) => (
      <TouchableOpacity
       key={index}
       style={styles.quickActionChip}
       onPress={() => onActionPress(action.label)}
       activeOpacity={0.7}
      >
       <Icon name={action.icon} size={20} color={action.color} />
       <Text style={styles.quickActionText}>{action.label}</Text>
      </TouchableOpacity>
     ))}
    </View>
    <View style={styles.quickActionsRow}>
     {QUICK_ACTIONS.slice(2, 4).map((action, index) => (
      <TouchableOpacity
       key={index}
       style={styles.quickActionChip}
       onPress={() => onActionPress(action.label)}
       activeOpacity={0.7}
      >
       <Icon name={action.icon} size={20} color={action.color} />
       <Text style={styles.quickActionText}>{action.label}</Text>
      </TouchableOpacity>
     ))}
    </View>
   </View>
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  paddingHorizontal: 24,
 },
 heroText: {
  fontSize: 26,
  fontWeight: '600',
  color: '#1A1A1A',
  textAlign: 'center',
  marginBottom: 28,
 },
 quickActionsContainer: {
  gap: 12,
 },
 quickActionsRow: {
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 12,
 },
 quickActionChip: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  paddingHorizontal: 16,
  paddingVertical: 12,
  borderRadius: 24,
  borderWidth: 1,
  borderColor: '#E5E7EB',
  backgroundColor: '#FFFFFF',
 },
 quickActionText: {
  fontSize: 14,
  fontWeight: '500',
  color: '#1A1A1A',
 },
});

export default QuickActions;
