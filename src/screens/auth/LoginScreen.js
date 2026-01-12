// Login Screen - ChatGPT Clone
// Exact ChatGPT Style

import React, { useState } from 'react';
import {
 View,
 StyleSheet,
 StatusBar,
 KeyboardAvoidingView,
 Platform,
 ScrollView,
 TouchableOpacity,
 Image,
} from 'react-native';
import { Text, TextInput, Button, Surface } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/helpers';
import ChatGPTLogo from '../../components/ChatGPTLogo';

const LoginScreen = ({ navigation }) => {
 const insets = useSafeAreaInsets();
 const { login } = useAuth();
 const [step, setStep] = useState('email'); // 'email' | 'password'
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 const handleEmailSubmit = () => {
  if (!email.trim() || !isValidEmail(email)) {
   setError('Please enter a valid email address');
   return;
  }
  setError('');
  setStep('password');
 };

 const handleLogin = async () => {
  if (!password.trim()) {
   setError('Please enter your password');
   return;
  }

  setLoading(true);
  setError('');
  try {
   await login(email, password);
  } catch (err) {
   setError('Invalid credentials');
   setStep('email'); // Go back on error? Or stay? Stay is probably better usually, but for simple auth we might reset. Let's stay on password.
   // actually, if it's a wrong password, stay on password. If user not found, maybe go back.
   // For now, let's just show error and stay.
  } finally {
   setLoading(false);
  }
 };

 const handleBackToEmail = () => {
  setStep('email');
  setPassword('');
  setError('');
 };

 return (
  <View style={[styles.container, { paddingTop: insets.top }]}>
   <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

   <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.keyboardView}
   >
    <ScrollView
     contentContainerStyle={styles.scrollContent}
     showsVerticalScrollIndicator={false}
     keyboardShouldPersistTaps="handled"
    >

     {/* Logo */}
     <View style={styles.logoContainer}>
      <ChatGPTLogo size={64} color="#1A1A1A" />
     </View>

     {/* Title */}
     <Text style={styles.title}>
      {step === 'email' ? 'Log in or sign up' : 'Enter your password'}
     </Text>

     {/* Input Container */}
     <View style={styles.inputContainer}>
      {step === 'email' ? (
       <TextInput
        mode="outlined"
        label="Email"
        value={email}
        onChangeText={(text) => {
         setEmail(text);
         setError('');
        }}
        error={!!error}
        autoFocus={true}
        keyboardType="email-address"
        autoCapitalize="none"
        onSubmitEditing={handleEmailSubmit}
        returnKeyType="next"
        style={styles.input}
        theme={{
         colors: {
          primary: '#10A37F',
          background: '#FFFFFF',
          outline: '#E5E7EB',
         },
         roundness: 8,
        }}
       />
      ) : (
       <View>
        <TouchableOpacity onPress={handleBackToEmail} style={styles.emailBadge}>
         <Text style={styles.emailBadgeText}>{email}</Text>
         <Text style={styles.editLink}>Edit</Text>
        </TouchableOpacity>

        <TextInput
         mode="outlined"
         label="Password"
         value={password}
         onChangeText={(text) => {
          setPassword(text);
          setError('');
         }}
         error={!!error}
         autoFocus={true}
         secureTextEntry
         onSubmitEditing={handleLogin}
         returnKeyType="done"
         style={styles.input}
         theme={{
          colors: {
           primary: '#10A37F',
           background: '#FFFFFF',
           outline: '#E5E7EB',
          },
          roundness: 8,
         }}
        />
       </View>
      )}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
     </View>

     {/* Continue / Login Button */}
     <Button
      mode="contained"
      onPress={step === 'email' ? handleEmailSubmit : handleLogin}
      loading={loading}
      style={styles.continueButton}
      labelStyle={styles.continueBtnLabel}
      buttonColor="#10A37F"
     >
      {step === 'email' ? 'Continue' : 'Log in'}
     </Button>

     {/* Divider & Socials (Only show on Email step) */}
     {step === 'email' && (
      <>
       <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
       </View>

       <TouchableOpacity style={styles.socialButton} onPress={() => { }}>
        <Icon name="google" size={20} color="#1A1A1A" />
        <Text style={styles.socialBtnText}>Continue with Google</Text>
       </TouchableOpacity>

       <TouchableOpacity style={styles.socialButton} onPress={() => { }}>
        <Icon name="apple" size={24} color="#1A1A1A" />
        <Text style={styles.socialBtnText}>Continue with Apple</Text>
       </TouchableOpacity>

       <TouchableOpacity style={styles.socialButton} onPress={() => { }}>
        <Icon name="cellphone" size={22} color="#1A1A1A" />
        <Text style={styles.socialBtnText}>Continue with phone</Text>
       </TouchableOpacity>
      </>
     )}

     {/* Footer Link (Only on Email step usually, but can keep) */}
     {step === 'email' && (
      <View style={styles.footer}>
       <Text style={styles.footerText}>Terms of Use</Text>
       <Text style={styles.footerDivider}>·</Text>
       <Text style={styles.footerText}>Privacy Policy</Text>
      </View>
     )}

    </ScrollView>
   </KeyboardAvoidingView>
  </View>
 );
};

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: '#FFFFFF' },
 keyboardView: { flex: 1 },
 scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 40, alignItems: 'center', justifyContent: 'center' },

 logoContainer: { marginBottom: 30 },
 title: { fontSize: 24, fontWeight: '700', color: '#1A1A1A', marginBottom: 32 },

 inputContainer: { width: '100%', marginBottom: 16 },
 input: { backgroundColor: '#FFFFFF', fontSize: 16 },
 errorText: { color: '#DC2626', fontSize: 13, marginTop: 4, marginLeft: 4 },

 emailBadge: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, padding: 12, backgroundColor: '#F9FAFB', borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB' },
 emailBadgeText: { fontSize: 14, color: '#1A1A1A' },
 editLink: { fontSize: 14, color: '#10A37F', fontWeight: '500' },

 continueButton: { width: '100%', borderRadius: 8, paddingVertical: 6, marginBottom: 24 },
 continueBtnLabel: { fontSize: 16, fontWeight: '600' },

 dividerContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 24 },
 dividerLine: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
 dividerText: { marginHorizontal: 16, color: '#6B7280', fontSize: 12, fontWeight: '500' },

 socialButton: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12, position: 'relative' },
 socialBtnText: { flex: 1, textAlign: 'center', fontSize: 16, color: '#1A1A1A', fontWeight: '500' },

 footer: { flexDirection: 'row', justifyContent: 'center', paddingBottom: 24, gap: 12 },
 footerText: { color: '#6B7280', fontSize: 12 },
 footerDivider: { color: '#6B7280', fontSize: 12 },
});

export default LoginScreen;
