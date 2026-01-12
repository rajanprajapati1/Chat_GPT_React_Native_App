// Profile/Settings Screen - ChatGPT Clone
// Exact ChatGPT Settings UI

import React, { useState } from 'react';
import {
 View,
 StyleSheet,
 StatusBar,
 ScrollView,
 TouchableOpacity,
 Image,
 Alert,
 Switch,
} from 'react-native';
import { Text, Surface, Avatar, Divider, TouchableRipple } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';

const ProfileScreen = ({ navigation }) => {
 const insets = useSafeAreaInsets();
 const { user, logout } = useAuth();

 const handleLogout = () => {
  Alert.alert(
   'Log out?',
   'You\'ll need to sign back in to keep using ChatGPT.',
   [
    { text: 'Cancel', style: 'cancel' },
    {
     text: 'Log out',
     style: 'destructive',
     onPress: logout,
    },
   ]
  );
 };

 const SettingsGroup = ({ title, children }) => (
  <View style={styles.groupContainer}>
   {title && <Text style={styles.groupTitle}>{title}</Text>}
   <View style={styles.groupSurface}>
    {children}
   </View>
  </View>
 );

 const SettingsItem = ({ icon, title, subtitle, value, onPress, isLast, trailing, textColor }) => (
  <TouchableRipple onPress={onPress}>
   <View style={[styles.itemContainer, !isLast && styles.itemBorder]}>
    <View style={styles.itemIcon}>
     <Icon name={icon} size={24} color={textColor || "#1A1A1A"} />
    </View>
    <View style={styles.itemContent}>
     <Text style={[styles.itemTitle, textColor && { color: textColor }]}>{title}</Text>
     {subtitle && <Text style={styles.itemSubtitle}>{subtitle}</Text>}
    </View>
    {trailing ? trailing : (
     <View style={styles.itemTrailing}>
      {value && <Text style={styles.itemValue}>{value}</Text>}
      {onPress && <Icon name="chevron-right" size={20} color="#9CA3AF" />}
     </View>
    )}
   </View>
  </TouchableRipple>
 );

 return (
  <View style={[styles.container, { paddingTop: insets.top }]}>
   <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

   {/* Header */}
   <View style={styles.header}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
     <Icon name="arrow-left" size={24} color="#1A1A1A" />
    </TouchableOpacity>
    <Text style={styles.headerTitle}>Settings</Text>
    <View style={styles.headerRight} />
   </View>

   <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

    {/* Account Section */}
    <SettingsGroup title="Account">
     <SettingsItem
      icon="email-outline"
      title="Email"
      subtitle={user?.email || 'user@example.com'}
     />
     <SettingsItem
      icon="cellphone"
      title="Phone number"
      subtitle="+1 (555) 123-4567" // Placeholder
     />
    </SettingsGroup>

    <SettingsGroup title="My ChatGPT">
     <SettingsItem
      icon="account-circle-outline" // Using visible icon for 'Personalization'
      title="Personalization"
      onPress={() => { }}
     />
     <SettingsItem
      icon="view-grid-outline"
      title="Apps & Connectors"
      onPress={() => { }}
      isLast
     />
    </SettingsGroup>

    {/* General Section */}
    <SettingsGroup title="App">
     <SettingsItem
      icon="theme-light-dark"
      title="Color Scheme"
      value="System"
      onPress={() => { }}
     />
     <SettingsItem
      icon="translate"
      title="Main Language"
      value="Auto"
      onPress={() => { }}
     />
     <SettingsItem
      icon="information-outline"
      title="Help Center"
      onPress={() => { }}
      isLast
     />
    </SettingsGroup>

    {/* Logout */}
    <View style={styles.logoutContainer}>
     <TouchableRipple onPress={handleLogout} style={styles.logoutButton}>
      <View style={styles.itemContainer}>
       <View style={styles.itemIcon}>
        <Icon name="logout" size={24} color="#EF4444" />
       </View>
       <Text style={[styles.itemTitle, { color: '#EF4444' }]}>Log out</Text>
      </View>
     </TouchableRipple>
    </View>

    <Text style={styles.versionText}>ChatGPT for Android 1.0.0</Text>

   </ScrollView>
  </View>
 );
};

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: '#F3F4F6' },

 header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#F3F4F6' },
 backButton: { padding: 4 },
 headerTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A' },
 headerRight: { width: 32 },

 scrollContent: { paddingHorizontal: 16, paddingBottom: 40 },

 groupContainer: { marginBottom: 24 },
 groupTitle: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginBottom: 8, marginLeft: 16 },
 groupSurface: { backgroundColor: '#FFFFFF', borderRadius: 16, overflow: 'hidden' },

 itemContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16 },
 itemBorder: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
 itemIcon: { width: 32, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
 itemContent: { flex: 1 },
 itemTitle: { fontSize: 16, color: '#1A1A1A', fontWeight: '500' },
 itemSubtitle: { fontSize: 14, color: '#6B7280', marginTop: 2 },
 itemTrailing: { flexDirection: 'row', alignItems: 'center', gap: 8 },
 itemValue: { fontSize: 15, color: '#6B7280' },

 logoutContainer: { marginTop: 8, backgroundColor: '#FFFFFF', borderRadius: 16, overflow: 'hidden' },
 logoutButton: {},

 versionText: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginTop: 32 },
});

export default ProfileScreen;
