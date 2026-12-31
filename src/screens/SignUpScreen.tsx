import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthInput } from '../components/AuthInput';
import { OslerLogo } from '../components/OslerLogo';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors } from '../theme/colors';

interface SignUpScreenProps {
  onNavigateSignIn: () => void;
}

export function SignUpScreen({ onNavigateSignIn }: SignUpScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const hasMismatch =
    (confirmPassword.length > 0 && password !== confirmPassword) ||
    (submitted && password !== confirmPassword);

  const handleSignUp = () => {
    setSubmitted(true);
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Missing Details', 'Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      return;
    }
    Alert.alert('Account Created', `Welcome to Osler, ${email.trim()}!`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <View style={styles.header}>
            <OslerLogo size={46} />
            <Text style={styles.title}>Sign Up For Free</Text>
            <Text style={styles.subtitle}>Sign up in 1 minute for free!</Text>
          </View>

          <View style={styles.form}>
            <AuthInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email..."
              iconName="mail-outline"
              keyboardType="email-address"
            />

            <AuthInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password..."
              iconName="lock-closed-outline"
              isPassword
              hasError={hasMismatch}
            />

            <AuthInput
              label="Password Confirmation"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your password..."
              iconName="lock-closed-outline"
              isPassword
              hasError={hasMismatch}
            />

            {hasMismatch && (
              <View style={styles.errorBanner}>
                <Ionicons
                  name="alert-circle"
                  size={18}
                  color={Colors.error}
                  style={styles.errorIcon}
                />
                <Text style={styles.errorText}>
                  ERROR: Password do not match!
                </Text>
              </View>
            )}

            <PrimaryButton
              title="Sign Up"
              onPress={handleSignUp}
              style={styles.submitButton}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={onNavigateSignIn} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Sign In.</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 20,
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.errorBg,
    borderColor: Colors.error,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  errorIcon: {
    marginRight: 8,
  },
  errorText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.errorText,
    flex: 1,
  },
  submitButton: {
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  footerLink: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.primaryDark,
    textDecorationLine: 'underline',
  },
});
