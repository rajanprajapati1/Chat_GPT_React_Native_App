// Signup Screen - ChatGPT Clone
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
} from 'react-native';
import { Text, TextInput, Button, Checkbox } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/helpers';

const SignupScreen = ({ navigation }) => {
 const insets = useSafeAreaInsets();
 const { signup } = useAuth();
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 const handleSignup = async () => {
  if (!email.trim() || !isValidEmail(email)) {
   setError('Please enter a valid email address');
   return;
  }
  if (password.length < 8) {
   setError('Password must be at least 8 characters');
   return;
  }

  setLoading(true);
  setError('');
  try {
   await signup('User', email, password); // Default name
  } catch (err) {
   setError('Something went wrong');
  } finally {
   setLoading(false);
  }
 };

 return (
  <View style={[styles.container, { paddingTop: insets.top }]}>
   <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

   {/* Back Button */}
   <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
    <Icon name="arrow-left" size={24} color="#1A1A1A" />
   </TouchableOpacity>

   <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.keyboardView}
   >
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

     {/* Title */}
     <Text style={styles.title}>Create your account</Text>

     {/* Input */}
     <View style={styles.inputContainer}>
      <TextInput
       mode="outlined"
       label="Email address"
       value={email}
       onChangeText={(text) => {
        setEmail(text);
        setError('');
       }}
       error={!!error && error.includes('email')}
       autoFocus={false}
       style={styles.input}
       theme={{ colors: { primary: '#10A37F', background: '#FFFFFF', outline: '#E5E7EB' }, roundness: 8 }}
      />
     </View>

     <View style={styles.inputContainer}>
      <TextInput
       mode="outlined"
       label="Password"
       value={password}
       onChangeText={(text) => {
        setPassword(text);
        setError('');
       }}
       secureTextEntry
       error={!!error && error.includes('Password')}
       style={styles.input}
       theme={{ colors: { primary: '#10A37F', background: '#FFFFFF', outline: '#E5E7EB' }, roundness: 8 }}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
     </View>

     {/* Continue Button */}
     <Button
      mode="contained"
      onPress={handleSignup}
      loading={loading}
      style={styles.continueButton}
      labelStyle={styles.continueBtnLabel}
      buttonColor="#10A37F"
     >
      Continue
     </Button>



     {/* Divider */}
     <View style={styles.dividerContainer}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>OR</Text>
      <View style={styles.dividerLine} />
     </View>

     {/* Social Buttons */}
     <TouchableOpacity style={styles.socialButton} onPress={() => { }}>
      <Icon name="google" size={20} color="#1A1A1A" />
      <Text style={styles.socialBtnText}>Continue with Google</Text>
     </TouchableOpacity>

     <TouchableOpacity style={styles.socialButton} onPress={() => { }}>
      <Icon name="apple" size={24} color="#1A1A1A" />
      <Text style={styles.socialBtnText}>Continue with Apple</Text>
     </TouchableOpacity>

     <View style={styles.footer}>
      <Text style={styles.footerText}>Already have an account? </Text>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
       <Text style={styles.footerLink}>Log in</Text>
      </TouchableOpacity>
     </View>

    </ScrollView>
   </KeyboardAvoidingView>
  </View>
 );
};

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: '#FFFFFF' },
 keyboardView: { flex: 1 },
 scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 40 },

 backButton: { marginLeft: 16, marginBottom: 16 },

 title: { fontSize: 30, fontWeight: '700', color: '#1A1A1A', marginBottom: 32, marginTop: 16 },

 inputContainer: { width: '100%', marginBottom: 16 },
 input: { backgroundColor: '#FFFFFF', fontSize: 16 },
 errorText: { color: '#DC2626', fontSize: 13, marginTop: 4, marginLeft: 4 },

 continueButton: { width: '100%', borderRadius: 8, paddingVertical: 6, marginBottom: 24, marginTop: 8 },
 continueBtnLabel: { fontSize: 16, fontWeight: '600' },

 footer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 32 },
 footerText: { color: '#1A1A1A', fontSize: 14 },
 footerLink: { color: '#10A37F', fontSize: 14, fontWeight: '600' },

 dividerContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 24 },
 dividerLine: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
 dividerText: { marginHorizontal: 16, color: '#6B7280', fontSize: 12, fontWeight: '500' },

 socialButton: { flexDirection: 'row', alignItems: 'center', width: '100%', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12, position: 'relative' },
 socialBtnText: { flex: 1, textAlign: 'center', fontSize: 16, color: '#1A1A1A', fontWeight: '500' },
});

export default SignupScreen;
